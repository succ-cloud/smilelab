import { NextResponse } from "next/server";
import { listAppointments } from "@/lib/db";
import { readToken } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const token = request.headers.get("cookie")?.match(/(?:^|;\s*)smile_session=([^;]+)/)?.[1];
  const username = readToken(token ? decodeURIComponent(token) : undefined);
  if (!username) return NextResponse.json({ appointments: [] }, { status: 401 });
  try {
    return NextResponse.json({ appointments: await listAppointments() });
  } catch {
    return NextResponse.json({ appointments: [] }, { status: 503 });
  }
}
