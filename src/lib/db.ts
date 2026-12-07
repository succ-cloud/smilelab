import { spawn } from "child_process";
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

export function bookedStarts() {
  return callMongo<string[]>("starts");
}

export function saveAppointment(appointment: Omit<Appointment, "createdAt">) {
  return callMongo<"saved" | "taken">("save", appointment);
}

export function findStaff(username: string) {
  return callMongo<Staff | null>("staff", username);
}

export function rememberLoginLink() {
  return callMongo<boolean>("link");
}

export function listAppointments() {
  return callMongo<{ name: string; phone: string; serviceName: string; start: string; createdAt: string }[]>("list");
}
