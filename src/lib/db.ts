import { spawn } from "child_process";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { MongoClient } from "mongodb";

export type Appointment = {
  name: string;
  phone: string;
  service: string;
  serviceName: string;
  start: string;
  createdAt: Date;
};

export type Staff = {
  username: string;
  salt: string;
  hash: string;
};

const ATLAS_HOSTS = [
  "ac-rc9gmvo-shard-00-00.gkeznj9.mongodb.net:27017",
  "ac-rc9gmvo-shard-00-01.gkeznj9.mongodb.net:27017",
  "ac-rc9gmvo-shard-00-02.gkeznj9.mongodb.net:27017",
];

function hosted() {
  return Boolean(process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.LAMBDA_TASK_ROOT);
}

function atlasUri(uri: string) {
  if (!uri.startsWith("mongodb+srv://")) return uri;
  const rest = uri.slice("mongodb+srv://".length);
  const at = rest.indexOf("@");
  if (at < 0) return uri;
  const host = rest.slice(at + 1).split("/")[0].split("?")[0];
  if (host !== "cluster0.gkeznj9.mongodb.net") return uri;
  return `mongodb://${rest.slice(0, at)}@${ATLAS_HOSTS.join(",")}/smilelab?authSource=admin&replicaSet=atlas-e86azu-shard-0&tls=true`;
}

let clientPromise: Promise<MongoClient> | null = null;

function mongoClient() {
  const uri = process.env["MONGODB_URI"];
  if (!uri) throw new Error("MONGODB_URI is not set");
  if (!clientPromise) {
    const client = new MongoClient(atlasUri(uri), {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
      maxPoolSize: 1,
      family: 4,
    });
    clientPromise = client.connect().catch((error: unknown) => {
      clientPromise = null;
      throw error;
    });
  }
  return clientPromise;
}

async function runInline<T>(action: string, payload?: unknown): Promise<T> {
  const db = (await mongoClient()).db("smilelab");
  if (action === "starts") {
    const cutoff = new Date(Date.now() - VISIT_MS).toISOString();
    const rows = await db.collection("appointments").find({ start: { $gt: cutoff } }, { projection: { start: 1 } }).toArray();
    return rows.map((row) => String(row.start)) as T;
  }
  if (action === "save") {
    const appointments = db.collection("appointments");
    await appointments.createIndex({ start: 1 }, { unique: true }).catch(() => undefined);
    try {
      const body = payload as Omit<Appointment, "createdAt">;
      await appointments.insertOne({ ...body, createdAt: new Date() });
      return "saved" as T;
    } catch (error) {
      if (error && typeof error === "object" && "code" in error && error.code === 11000) return "taken" as T;
      throw error;
    }
  }
  if (action === "list") {
    const rows = await db.collection("appointments").find({}).sort({ start: 1 }).toArray();
    return rows.map((row) => ({
      name: String(row.name ?? ""),
      phone: String(row.phone ?? ""),
      serviceName: String(row.serviceName ?? ""),
      start: String(row.start ?? ""),
      createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : new Date(String(row.createdAt)).toISOString(),
    })) as T;
  }
  if (action === "staff") {
    const staff = await db.collection("staff").findOne({ username: payload }, { projection: { username: 1, salt: 1, hash: 1 } });
    return (staff ? { username: String(staff.username), salt: String(staff.salt), hash: String(staff.hash) } : null) as T;
  }
  if (action === "link") {
    await db.collection("links").updateOne({ name: "login" }, { $set: { name: "login", href: "/login" } }, { upsert: true });
    return true as T;
  }
  throw new Error("database");
}

let chain: Promise<unknown> = Promise.resolve();

function callMongo<T>(action: string, payload?: unknown): Promise<T> {
  const run = chain.then(() => reachMongo<T>(action, payload), () => reachMongo<T>(action, payload));
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function reachMongo<T>(action: string, payload?: unknown) {
  if (hosted()) return runInline<T>(action, payload);
  try {
    return await runMongo<T>(action, payload);
  } catch (error) {
    const missing = error instanceof Error && /ENOENT|no such file/i.test(error.message);
    if (missing) return runInline<T>(action, payload);
    throw error;
  }
}

function runMongo<T>(action: string, payload?: unknown): Promise<T> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["--use-system-ca", path.join(process.cwd(), "src", "lib", "mongo-call.mjs")], {
      env: process.env,
      windowsHide: true,
    });
    let out = "";
    let err = "";
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error("database"));
    }, 20000);
    child.stdout.on("data", (chunk: Buffer) => {
      out += chunk.toString();
    });
    child.stderr.on("data", (chunk: Buffer) => {
      err += chunk.toString();
    });
    child.on("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        reject(new Error(err.trim() || "database"));
        return;
      }
      try {
        resolve(JSON.parse(out) as T);
      } catch {
        reject(new Error("database"));
      }
    });
    child.stdin.end(JSON.stringify({ action, payload: payload ?? null }));
  });
}

const VISIT_MS = 30 * 60 * 1000;
const localFile = path.join(process.cwd(), "data", "appointments.json");

type StoredAppointment = Omit<Appointment, "createdAt"> & { createdAt: string };

function overlaps(a: string, b: string) {
  const startA = Date.parse(a);
  const startB = Date.parse(b);
  return startA < startB + VISIT_MS && startB < startA + VISIT_MS;
}

async function readLocal() {
  try {
    const parsed = JSON.parse(await readFile(localFile, "utf8")) as StoredAppointment[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocal(rows: StoredAppointment[]) {
  await mkdir(path.dirname(localFile), { recursive: true });
  await writeFile(localFile, JSON.stringify(rows));
}

function futureStarts(rows: StoredAppointment[]) {
  const cutoff = Date.now() - VISIT_MS;
  return rows.filter((row) => Date.parse(row.start) > cutoff).map((row) => row.start);
}

async function flushLocal() {
  const local = await readLocal();
  if (!local.length) return;
  const kept: StoredAppointment[] = [];
  for (const row of local) {
    try {
      await callMongo<"saved" | "taken">("save", {
        name: row.name,
        phone: row.phone,
        service: row.service,
        serviceName: row.serviceName,
        start: row.start,
      });
    } catch {
      kept.push(row);
    }
  }
  if (kept.length !== local.length) await writeLocal(kept);
}

export async function bookedStarts() {
  try {
    const remote = await callMongo<string[]>("starts");
    await flushLocal();
    const local = futureStarts(await readLocal());
    return Array.from(new Set([...remote, ...local]));
  } catch {
    return futureStarts(await readLocal());
  }
}

export async function saveAppointment(appointment: Omit<Appointment, "createdAt">) {
  try {
    return await callMongo<"saved" | "taken">("save", appointment);
  } catch (error) {
    if (hosted()) throw error;
    try {
      const local = await readLocal();
      if (local.some((row) => overlaps(row.start, appointment.start))) return "taken" as const;
      local.push({ ...appointment, createdAt: new Date().toISOString() });
      await writeLocal(local);
      return "saved" as const;
    } catch {
      throw error;
    }
  }
}

const staffFile = path.join(process.cwd(), "data", "staff.json");

async function readStaff() {
  try {
    const parsed = JSON.parse(await readFile(staffFile, "utf8")) as Staff[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function findStaff(username: string) {
  try {
    const staff = await callMongo<Staff | null>("staff", username);
    if (staff) return staff;
  } catch {
    // The clinic database did not answer, so the saved desk login is used.
  }
  const local = await readStaff();
  return local.find((item) => item.username === username) ?? null;
}

export function rememberLoginLink() {
  return callMongo<boolean>("link");
}

export async function listAppointments() {
  const local = await readLocal();
  try {
    const remote = await callMongo<{ name: string; phone: string; serviceName: string; start: string; createdAt: string }[]>("list");
    const seen = new Set(remote.map((row) => row.start));
    return [...remote, ...local.filter((row) => !seen.has(row.start))].sort((a, b) => a.start.localeCompare(b.start));
  } catch {
    return local.sort((a, b) => a.start.localeCompare(b.start));
  }
}
