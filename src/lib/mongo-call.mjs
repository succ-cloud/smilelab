import dns from "node:dns";
import net from "node:net";
import { MongoClient } from "mongodb";

dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
if (typeof net.setDefaultAutoSelectFamily === "function") net.setDefaultAutoSelectFamily(false);

const ATLAS_HOSTS = [
  "ac-rc9gmvo-shard-00-00.gkeznj9.mongodb.net:27017",
  "ac-rc9gmvo-shard-00-01.gkeznj9.mongodb.net:27017",
  "ac-rc9gmvo-shard-00-02.gkeznj9.mongodb.net:27017",
];

function atlasUri(uri) {
  if (!uri.startsWith("mongodb+srv://")) return uri;
  const rest = uri.slice("mongodb+srv://".length);
  const at = rest.indexOf("@");
  if (at < 0) return uri;
  const host = rest.slice(at + 1).split("/")[0].split("?")[0];
  if (host !== "cluster0.gkeznj9.mongodb.net") return uri;
  return `mongodb://${rest.slice(0, at)}@${ATLAS_HOSTS.join(",")}/smilelab?authSource=admin&replicaSet=atlas-e86azu-shard-0&tls=true`;
}

const chunks = [];
for await (const chunk of process.stdin) chunks.push(chunk);
const { action, payload } = JSON.parse(Buffer.concat(chunks).toString() || "{}");
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set");

function describe(error) {
  const message = error instanceof Error ? error.message : "database";
  const cause = error && typeof error === "object" && "cause" in error ? error.cause : undefined;
  const code = cause && typeof cause === "object" && "code" in cause ? String(cause.code) : "";
  return [message, code].filter(Boolean).join(" ").replace(/mongodb(\+srv)?:\/\/[^@\s]+@/g, "mongodb$1://***@");
}

let client = null;
try {
  client = new MongoClient(atlasUri(uri), { serverSelectionTimeoutMS: 2500, connectTimeoutMS: 2500, maxPoolSize: 1, family: 4 });
  await client.connect();
  const db = client.db("smilelab");
  if (action === "starts") {
    const cutoff = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const rows = await db.collection("appointments").find({ start: { $gt: cutoff } }, { projection: { start: 1 } }).toArray();
    process.stdout.write(JSON.stringify(rows.map((row) => row.start)));
  } else if (action === "save") {
    const appointments = db.collection("appointments");
    await appointments.createIndex({ start: 1 }, { unique: true });
    try {
      await appointments.insertOne({ ...payload, createdAt: new Date() });
      process.stdout.write(JSON.stringify("saved"));
    } catch (error) {
      if (error && typeof error === "object" && error.code === 11000) process.stdout.write(JSON.stringify("taken"));
      else throw error;
    }
  } else if (action === "list") {
    const rows = await db.collection("appointments").find({}).sort({ start: 1 }).toArray();
    process.stdout.write(
      JSON.stringify(
        rows.map((row) => ({
          name: row.name,
          phone: row.phone,
          serviceName: row.serviceName,
          start: row.start,
          createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : new Date(row.createdAt).toISOString(),
        })),
      ),
    );
  } else if (action === "staff") {
    const staff = await db.collection("staff").findOne({ username: payload }, { projection: { username: 1, salt: 1, hash: 1 } });
    process.stdout.write(JSON.stringify(staff ? { username: staff.username, salt: staff.salt, hash: staff.hash } : null));
  } else if (action === "link") {
    await db.collection("links").updateOne({ name: "login" }, { $set: { name: "login", href: "/login" } }, { upsert: true });
    process.stdout.write(JSON.stringify(true));
  } else {
    throw new Error("database");
  }
} catch (error) {
  process.stderr.write(describe(error));
  process.exitCode = 1;
} finally {
  await client?.close().catch(() => undefined);
}
