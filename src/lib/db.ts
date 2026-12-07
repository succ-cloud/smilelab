import { spawn } from "child_process";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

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

let chain: Promise<unknown> = Promise.resolve();

function callMongo<T>(action: string, payload?: unknown): Promise<T> {
  const run = chain.then(() => runMongo<T>(action, payload), () => runMongo<T>(action, payload));
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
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
  } catch {
    const local = await readLocal();
    if (local.some((row) => overlaps(row.start, appointment.start))) return "taken" as const;
    local.push({ ...appointment, createdAt: new Date().toISOString() });
    await writeLocal(local);
    return "saved" as const;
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
