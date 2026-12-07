"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "./language";

type Row = {
  name: string;
  phone: string;
  serviceName: string;
  start: string;
  createdAt: string;
};

function formatWhen(value: string, locale: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Douala",
  }).format(date);
}

export function AppointmentList() {
  const { locale, t } = useLocale();
  const router = useRouter();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancel = false;
    async function load() {
      const response = await fetch("/api/appointments", { cache: "no-store" });
      if (response.status === 401) {
        router.replace("/login");
        return;
      }
      if (!response.ok) {
        if (!cancel) setError(true);
        return;
      }
      const body = (await response.json()) as { appointments?: Row[] };
      if (!cancel) setRows(Array.isArray(body.appointments) ? body.appointments : []);
    }
    load().catch(() => {
      if (!cancel) setError(true);
    });
    return () => {
      cancel = true;
    };
  }, [router]);

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson">{t.desk.appointmentsEyebrow}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{t.desk.appointmentsTitle}</h1>
        </div>
        <button
          type="button"
          onClick={() => void logout()}
          className="inline-flex h-11 items-center justify-center rounded-full border border-ink/15 px-5 text-sm font-semibold text-ink transition hover:border-crimson hover:text-crimson"
        >
          {t.desk.logout}
        </button>
      </div>
      {error ? <p className="mt-6 text-sm font-medium text-crimson">{t.desk.loadError}</p> : null}
      {rows && rows.length === 0 ? <p className="mt-6 text-sm text-ink/70">{t.desk.empty}</p> : null}
      {rows && rows.length > 0 ? (
        <ul className="mt-6 grid gap-3">
          {rows.map((row) => (
            <li key={`${row.start}-${row.phone}`} className="rounded-[28px] bg-white p-5 shadow-[0_24px_70px_rgba(11,11,11,0.08)]">
              <p className="text-lg font-semibold text-ink">{row.name}</p>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-ink/50">{t.desk.phone}</dt>
                  <dd className="font-medium">{row.phone}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">{t.desk.service}</dt>
                  <dd className="font-medium">{row.serviceName}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">{t.desk.time}</dt>
                  <dd className="font-medium">{formatWhen(row.start, locale)}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">{t.desk.booked}</dt>
                  <dd className="font-medium">{formatWhen(row.createdAt, locale)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
