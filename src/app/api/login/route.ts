import { NextResponse } from "next/server";
import { findStaff, rememberLoginLink } from "@/lib/db";
import { passwordMatches } from "@/lib/password";
import { sessionCookie } from "@/lib/session";

const attempts = new Map<string, { count: number; reset: number }>();

function limited(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.reset < now) {
    attempts.set(ip, { count: 1, reset: now + 15 * 60 * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > 8;
}

export async function POST(request: Request) {
  if (limited(request)) return NextResponse.json({ ok: false }, { status: 429 });
  const body = (await request.json().catch(() => null)) as { username?: unknown; password?: unknown } | null;
  const username = typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (username.length < 2 || password.length < 8) return NextResponse.json({ ok: false }, { status: 401 });
  try {
    await rememberLoginLink().catch(() => undefined);
    const staff = await findStaff(username);
    if (!staff || !(await passwordMatches(password, staff.salt, staff.hash))) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }
    const cookie = sessionCookie(staff.username);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(cookie.name, cookie.value, cookie.options);
    return response;
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
