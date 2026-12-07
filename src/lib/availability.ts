import { spawn } from "child_process";
import { bookedStarts, saveAppointment } from "@/lib/db";

const EVENT_TYPE = "fad20496-048d-455a-8dd9-9b8df6082bd7";
const ZONE = "Africa/Douala";
const VISIT_MINUTES = 30;

export type OpenDay = { date: string; spots: string[] };

type RangeDay = {
  date?: string;
  spots?: { status?: string; start_time?: string; invitees_remaining?: number }[];
};

let chain: Promise<unknown> = Promise.resolve();

function exclusive<T>(job: () => Promise<T>): Promise<T> {
  const run = chain.then(job, job);
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function dayKey(offset: number) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(Date.now() + offset * 24 * 60 * 60 * 1000));
}

function overlaps(a: string, b: string) {
  const startA = Date.parse(a);
  const startB = Date.parse(b);
  const length = VISIT_MINUTES * 60 * 1000;
  return startA < startB + length && startB < startA + length;
}

function fetchText(url: string) {
  return new Promise<string>((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [
        "--use-system-ca",
        "--input-type=module",
        "-e",
        "import dns from 'node:dns'; dns.setDefaultResultOrder('ipv4first'); const response = await fetch(process.env.SLOT_URL, { headers: { Accept: 'application/json', 'User-Agent': 'Mozilla/5.0' } }); if (!response.ok) process.exit(1); process.stdout.write(await response.text());",
      ],
      { env: { ...process.env, SLOT_URL: url }, windowsHide: true },
    );
    let out = "";
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error("calendar"));
    }, 15000);
    child.stdout.on("data", (chunk: Buffer) => {
      out += chunk.toString();
    });
    child.on("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(out);
      else reject(new Error("calendar"));
    });
  });
}

async function calendarJson(url: string) {
  return JSON.parse(await fetchText(url)) as { days?: RangeDay[] };
}

let cachedSpots: { at: number; spots: { date: string; start: string }[] } | null = null;
let spotsInflight: Promise<{ date: string; start: string }[]> | null = null;

async function calendlySpots() {
  if (cachedSpots && Date.now() - cachedSpots.at < 15000) return cachedSpots.spots;
  if (spotsInflight) return spotsInflight;
  spotsInflight = loadCalendlySpots().finally(() => {
    spotsInflight = null;
  });
  return spotsInflight;
}

async function loadCalendlySpots() {
  const params = new URLSearchParams({
    timezone: ZONE,
    range_start: dayKey(0),
    range_end: dayKey(21),
  });
  const body = await calendarJson(`https://calendly.com/api/booking/event_types/${EVENT_TYPE}/calendar/range?${params}`);
  const spots: { date: string; start: string }[] = [];
  for (const day of body.days ?? []) {
    if (!day.date) continue;
    for (const spot of day.spots ?? []) {
      if (spot.status === "available" && (spot.invitees_remaining ?? 0) > 0 && spot.start_time && Date.parse(spot.start_time) > Date.now()) {
        spots.push({ date: day.date, start: spot.start_time });
      }
    }
  }
  if (spots.length > 0) cachedSpots = { at: Date.now(), spots };
  return spots;
}

let openCache: { at: number; value: { days: OpenDay[]; rangeStart: string; rangeEnd: string } } | null = null;
let openInflight: Promise<{ days: OpenDay[]; rangeStart: string; rangeEnd: string }> | null = null;

export function listOpenDays(): Promise<{ days: OpenDay[]; rangeStart: string; rangeEnd: string }> {
  if (openCache && Date.now() - openCache.at < 12000) return Promise.resolve(openCache.value);
  if (openInflight) return openInflight;
  openInflight = loadOpenDays()
    .then((value) => {
      const open = { days: value.days, rangeStart: value.rangeStart, rangeEnd: value.rangeEnd };
      if (value.checked) openCache = { at: Date.now(), value: open };
      return open;
    })
    .finally(() => {
      openInflight = null;
    });
  return openInflight;
}

async function loadOpenDays(): Promise<{ days: OpenDay[]; rangeStart: string; rangeEnd: string; checked: boolean }> {
  const spots = await calendlySpots();
  let reserved: string[] = [];
  let checked = true;
  try {
    reserved = await bookedStarts();
  } catch (error) {
    checked = false;
    const message = error instanceof Error ? error.message : "failed";
    console.error("slots database", message.replace(/mongodb(\+srv)?:\/\/[^@\s]+@/g, "mongodb$1://***@"));
  }
  const days = new Map<string, string[]>();
  const rangeStart = dayKey(0);
  let rangeEnd = dayKey(20);
  for (const spot of spots) {
    if (spot.date > rangeEnd) rangeEnd = spot.date;
    if (spot.date < rangeStart) continue;
    if (reserved.some((start) => overlaps(start, spot.start))) continue;
    const list = days.get(spot.date) ?? [];
    list.push(spot.start);
    days.set(spot.date, list);
  }
  return { days: Array.from(days, ([date, open]) => ({ date, spots: open })), rangeStart, rangeEnd, checked };
}

export function reserveSlot(booking: { name: string; phone: string; service: string; serviceName: string; start: string }) {
  return exclusive(async () => {
    const spots = await calendlySpots();
    const match = spots.find((spot) => spot.start === booking.start);
    if (!match) return "invalid" as const;
    const reserved = await bookedStarts();
    if (reserved.some((taken) => overlaps(taken, booking.start))) return "taken" as const;
    const saved = await saveAppointment(booking);
    openCache = null;
    if (saved === "taken") return "taken" as const;
    return "reserved" as const;
  });
}
