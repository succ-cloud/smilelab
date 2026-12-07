import { NextResponse } from "next/server";
import { listOpenDays, reserveSlot } from "@/lib/availability";
import { services } from "@/lib/content";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    return NextResponse.json(await listOpenDays());
  } catch (error) {
    const message = error instanceof Error ? error.message : "failed";
    console.error("slots", message.replace(/mongodb(\+srv)?:\/\/[^@\s]+@/g, "mongodb$1://***@"));
    return NextResponse.json({ days: [] }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    start?: unknown;
    name?: unknown;
    phone?: unknown;
    service?: unknown;
  } | null;
  const start = typeof body?.start === "string" ? body.start : "";
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const service = typeof body?.service === "string" ? body.service.trim() : "";
  const chosen = services.find((item) => item.slug === service);
  if (name.length < 2 || phone.replace(/\D/g, "").length < 8 || !chosen) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  try {
    const result = await reserveSlot({ name, phone, service, serviceName: chosen.name, start });
    if (result === "taken") return NextResponse.json({ ok: false, error: "taken" }, { status: 409 });
    if (result === "invalid") return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "failed";
    const safe = message.replace(/mongodb(\+srv)?:\/\/[^@\s]+@/gi, "mongodb$1://***@").slice(0, 180);
    console.error("reserve", safe);
    const reason = /MONGODB_URI/.test(safe)
      ? "config"
      : /Cannot find module/.test(safe)
        ? "bundle"
        : /whitelist|timed out|ECONN|ENOTFOUND|TLS|ssl|getaddrinfo/i.test(safe)
          ? "network"
          : "database";
    return NextResponse.json({ ok: false, error: "unavailable", reason, detail: safe }, { status: 503 });
  }
}
