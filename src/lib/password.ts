import { randomBytes, scrypt, timingSafeEqual } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

export async function passwordRecord(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = (await scryptAsync(password, salt, 32)) as Buffer;
  return { salt, hash: hash.toString("hex") };
}

export async function passwordMatches(password: string, salt: string, hash: string) {
  const next = (await scryptAsync(password, salt, 32)) as Buffer;
  const stored = Buffer.from(hash, "hex");
  if (next.length !== stored.length) return false;
  return timingSafeEqual(next, stored);
}
