import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "smile_session";
export const SESSION_MAX_AGE = 60 * 60 * 12;

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value) throw new Error("SESSION_SECRET is not set");
  return value;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

export function sessionToken(username: string) {
  const payload = `${username}|${Date.now() + SESSION_MAX_AGE * 1000}`;
  return `${payload}|${sign(payload)}`;
}

export function readToken(token: string | undefined) {
  if (!token) return null;
  const splitAt = token.lastIndexOf("|");
  if (splitAt <= 0) return null;
  const payload = token.slice(0, splitAt);
  const mac = token.slice(splitAt + 1);
  const expected = sign(payload);
  const left = Buffer.from(mac);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  const divider = payload.lastIndexOf("|");
  if (divider <= 0) return null;
  const username = payload.slice(0, divider);
  const expires = Number(payload.slice(divider + 1));
  if (!username || !Number.isFinite(expires) || expires < Date.now()) return null;
  return username;
}

export async function currentUser() {
  const jar = await cookies();
  return readToken(jar.get(COOKIE)?.value);
}

export function sessionCookie(username: string) {
  return {
    name: COOKIE,
    value: sessionToken(username),
    options: {
      httpOnly: true,
      sameSite: "lax" as const,
      path: "/",
      maxAge: SESSION_MAX_AGE,
      secure: process.env.NODE_ENV === "production",
    },
  };
}
