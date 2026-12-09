"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/content";
import type { ServiceSlug } from "@/lib/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { useLocale } from "./language";

const WHATSAPP_NUMBER = "237653759110";
const BOOKING_EMAILS = ["njohjampreciousanwi@gmail.com", "bongnwisuccess8@gmail.com"];
const ZONE = "Africa/Douala";

type OpenDay = { date: string; spots: string[] };
type MonthCursor = { year: number; month: number };

function parseMonth(date: string): MonthCursor {
  const [year, month] = date.split("-").map(Number);
  return { year, month };
}

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function daysInMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function shiftMonth(cursor: MonthCursor, delta: number): MonthCursor {
  const next = new Date(Date.UTC(cursor.year, cursor.month - 1 + delta, 1));
  return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1 };
}

function monthTouches(cursor: MonthCursor, start: string, end: string) {
  const first = dateKey(cursor.year, cursor.month, 1);
  const last = dateKey(cursor.year, cursor.month, daysInMonth(cursor.year, cursor.month));
  return last >= start && first <= end;
}

function weekdayOffset(year: number, month: number) {
  const name = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: ZONE }).format(new Date(Date.UTC(year, month - 1, 1, 12)));
  return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(name);
}

function weekdayLabels(locale: string) {
  const monday = new Date(Date.UTC(2026, 0, 5, 12));
  return Array.from({ length: 7 }, (_, index) =>
    new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", { weekday: "short", timeZone: "UTC" }).format(new Date(monday.getTime() + index * 86400000)),
  );
}

function todayKey() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

function formatTime(start: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: ZONE,
  }).format(new Date(start));
}

function formatLong(date: string, locale: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: ZONE,
  }).format(new Date(Date.UTC(year, month - 1, day, 12)));
}

function monthTitle(cursor: MonthCursor, locale: string) {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(cursor.year, cursor.month - 1, 1)));
}

function formatStamp(start: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: ZONE,
  }).format(new Date(start));
}

export function Schedule() {
  const { locale, t } = useLocale();
  const formRef = useRef<HTMLFormElement>(null);
  const takenRef = useRef(new Set<string>());
  const loadedRef = useRef(false);
  const [scheduled, setScheduled] = useState(false);
  const [contacted, setContacted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [warn, setWarn] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [lockedService, setLockedService] = useState("");
  const [days, setDays] = useState<OpenDay[]>([]);
  const [day, setDay] = useState("");
  const [rangeStart, setRangeStart] = useState("");
  const [rangeEnd, setRangeEnd] = useState("");
  const [view, setView] = useState<MonthCursor | null>(null);
  const [loadingTimes, setLoadingTimes] = useState(true);
  const [timesError, setTimesError] = useState(false);
  const [notice, setNotice] = useState("");
  const [reserving, setReserving] = useState<string | null>(null);
  const [reservedLabel, setReservedLabel] = useState("");
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(reservedLabel ? `${t.schedule.whatsappText} ${reservedLabel}` : t.schedule.whatsappText)}`;
  const doctorLink = `https://wa.me/${WHATSAPP_NUMBER}`;
  const contactText = `${t.schedule.contactName}\n${t.schedule.phone}\n${doctorLink}`;

  useEffect(() => {
    const chosen = new URLSearchParams(window.location.search).get("service") ?? "";
    if (services.some((item) => item.slug === chosen)) {
      setService(chosen);
      setLockedService(chosen);
    }
  }, []);

  useEffect(() => {
    let cancel = false;
    let running = false;
    async function load() {
      if (running) return;
      running = true;
      try {
        const response = await fetch("/api/slots", { cache: "no-store" });
        if (!response.ok) throw new Error("slots");
        const body = (await response.json()) as { days?: OpenDay[]; rangeStart?: string; rangeEnd?: string };
        if (cancel) return;
        const next = (Array.isArray(body.days) ? body.days : [])
          .map((item) => ({ ...item, spots: item.spots.filter((spot) => !takenRef.current.has(spot)) }))
          .filter((item) => item.spots.length > 0);
        const start = typeof body.rangeStart === "string" ? body.rangeStart : (next[0]?.date ?? "");
        const end = typeof body.rangeEnd === "string" ? body.rangeEnd : (next.at(-1)?.date ?? "");
        loadedRef.current = true;
        setDays(next);
        setRangeStart(start);
        setRangeEnd(end);
        setDay((current) => (next.some((item) => item.date === current) ? current : (next[0]?.date ?? "")));
        setView((current) => current ?? (next[0] ? parseMonth(next[0].date) : start ? parseMonth(start) : current));
        setTimesError(false);
      } catch {
        if (!cancel && !loadedRef.current) setTimesError(true);
      } finally {
        running = false;
        if (!cancel) setLoadingTimes(false);
      }
    }
    void load();
    const timer = window.setInterval(() => void load(), 20000);
    return () => {
      cancel = true;
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!scheduled || contacted) return;
    const onLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [scheduled, contacted]);

  useEffect(() => {
    if (!scheduled || contacted) return;
    const marker = { smileBooking: 1 };
    window.history.pushState(marker, "");
    const onPop = () => {
      window.history.pushState(marker, "");
      setPending(null);
      setWarn(true);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [scheduled, contacted]);

  useEffect(() => {
    if (!scheduled || contacted) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.dataset.allowLeave === "true") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.hostname === "wa.me") return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      event.preventDefault();
      event.stopPropagation();
      setPending(url.href);
      setWarn(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [scheduled, contacted]);

  async function copyContact() {
    try {
      await navigator.clipboard.writeText(contactText);
    } catch {
      const area = document.createElement("textarea");
      area.value = contactText;
      area.setAttribute("readonly", "");
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setContacted(true);
    setWarn(false);
    if (pending) window.location.assign(pending);
  }

  function dropSpot(start: string) {
    takenRef.current.add(start);
    setDays((current) => {
      const next = current
        .map((item) => ({ ...item, spots: item.spots.filter((spot) => spot !== start) }))
        .filter((item) => item.spots.length > 0);
      setDay((currentDay) => (next.some((item) => item.date === currentDay) ? currentDay : (next[0]?.date ?? "")));
      return next;
    });
  }

  async function reserve(start: string) {
    const form = formRef.current;
    if (!form?.reportValidity()) return;
    const data = new FormData(form);
    const nextName = String(data.get("name") ?? "").trim();
    const nextPhone = String(data.get("phone") ?? "").trim();
    const nextService = String(data.get("service") ?? "").trim();
    if (!/^\d{9}$/.test(nextPhone)) {
      setNotice(t.booking.phoneError);
      return;
    }
    if (nextName.length < 2 || !nextService) return;
    const chosen = services.find((item) => item.slug === nextService);
    if (!chosen) {
      setNotice(t.schedule.reserveError);
      return;
    }
    setNotice("");
    setReserving(start);
    try {
      const response = await fetch("/api/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start, name: nextName, phone: nextPhone, service: nextService }),
      });
      if (response.status === 409) {
        setNotice(t.schedule.taken);
        dropSpot(start);
        return;
      }
      if (!response.ok) {
        setNotice(t.schedule.reserveError);
        return;
      }
      const label = formatStamp(start);
      setReservedLabel(label);
      dropSpot(start);
      setScheduled(true);
      void Promise.all(
        BOOKING_EMAILS.map((email) =>
          fetch(`https://formsubmit.co/ajax/${email}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name: nextName,
              phone: nextPhone,
              service: chosen.name,
              time: label,
              _subject: `The Smile Lab booking — ${nextName}`,
              _template: "table",
              _captcha: "false",
            }),
          }),
        ),
      ).catch(() => undefined);
    } catch {
      setNotice(t.schedule.reserveError);
    } finally {
      setReserving(null);
    }
  }

  function closeContact() {
    setContacted(true);
    setWarn(false);
  }

  function startChat() {
    window.open(whatsapp, "_blank", "noopener,noreferrer");
    setContacted(true);
    setWarn(false);
    if (pending) window.location.assign(pending);
  }

  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden bg-paper px-4 pb-16 pt-28 text-ink sm:px-6 sm:pb-24 sm:pt-32">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(139,13,26,0.09),transparent_70%)]" />
          <div className="relative z-10 mx-auto max-w-[1040px]">
            <div className="rise mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.schedule.eyebrow}</p>
              <h1 className="mt-2 text-4xl font-semibold leading-none tracking-tight sm:text-5xl">
                {t.schedule.title}{" "}
                <span className="font-script text-[1.15em] font-normal text-crimson">{t.schedule.accent}</span>
              </h1>
              <div className="book-rule mx-auto mt-5 h-px w-14 origin-center bg-crimson" />
              <p className="mx-auto mt-3 max-w-2xl font-script text-3xl leading-tight text-crimson sm:text-4xl">{t.schedule.script}</p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">{t.schedule.body}</p>
              <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-ink sm:text-base">{t.schedule.doctorAfter}</p>
            </div>
            <div className="rise rise-delay mt-10 overflow-hidden rounded-[32px] border border-ink/[0.06] bg-white shadow-[0_28px_80px_rgba(11,11,11,0.07)]">
              <form
                ref={formRef}
                onSubmit={(event) => event.preventDefault()}
                className="border-b border-ink/[0.06] px-5 py-6 sm:px-8 sm:py-8"
              >
                <div className="grid gap-5 sm:grid-cols-3">
                  <label className="block text-sm">
                    <span className="mb-1.5 block font-medium text-ink/70">{t.booking.fullName}</span>
                    <input
                      name="name"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="h-12 w-full rounded-2xl border border-ink/10 bg-paper px-4 text-ink outline-none transition duration-200 focus:border-crimson focus:bg-white focus:shadow-[0_0_0_4px_rgba(139,13,26,0.08)]"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="mb-1.5 block font-medium text-ink/70">{t.booking.phoneNumber}</span>
                    <input
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      pattern="\d{9}"
                      title={t.booking.phoneError}
                      placeholder="675106576"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 9))}
                      className="h-12 w-full rounded-2xl border border-ink/10 bg-paper px-4 text-ink outline-none transition duration-200 placeholder:text-ink/30 focus:border-crimson focus:bg-white focus:shadow-[0_0_0_4px_rgba(139,13,26,0.08)]"
                    />
                    <span className="mt-1.5 block text-xs text-ink/55">{t.booking.phoneHint}</span>
                  </label>
                  <label className="block text-sm">
                    <span className="mb-1.5 block font-medium text-ink/70">{t.booking.service}</span>
                    {lockedService ? (
                      <>
                        <input type="hidden" name="service" value={lockedService} />
                        <p className="flex h-12 items-center rounded-2xl border border-ink/10 bg-paper px-4 font-medium text-ink">
                          {t.serviceCopy[lockedService as ServiceSlug].name}
                        </p>
                      </>
                    ) : (
                      <select
                        name="service"
                        required
                        value={service}
                        onChange={(event) => setService(event.target.value)}
                        className="h-12 w-full rounded-2xl border border-ink/10 bg-paper px-4 text-ink outline-none transition duration-200 focus:border-crimson focus:bg-white focus:shadow-[0_0_0_4px_rgba(139,13,26,0.08)]"
                      >
                        <option value="">{t.booking.selectService}</option>
                        {services.map((item) => (
                          <option key={item.slug} value={item.slug}>
                            {t.serviceCopy[item.slug as ServiceSlug].name}
                          </option>
                        ))}
                      </select>
                    )}
                  </label>
                </div>
              </form>
              <div className="px-5 py-6 sm:px-8 sm:py-8">
                <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson">{t.schedule.timesEyebrow}</p>
                {loadingTimes ? (
                  <div className="mt-5">
                    <div className="h-px overflow-hidden bg-ink/10">
                      <div className="book-load h-full w-1/3 bg-crimson" />
                    </div>
                    <p className="mt-3 text-sm text-ink/70">{t.schedule.loadingTimes}</p>
                  </div>
                ) : null}
                {!loadingTimes && timesError ? <p className="mt-4 text-sm font-medium text-crimson">{t.schedule.loadError}</p> : null}
                {!loadingTimes && !timesError && days.length === 0 ? <p className="mt-4 text-sm text-ink/70">{t.schedule.noDays}</p> : null}
                {!loadingTimes && !timesError && days.length > 0 && view ? (
                  <div className="mt-6 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-0">
                    <div className="lg:pr-8">
                      <p className="text-sm font-semibold text-ink">{t.schedule.pickDate}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <button
                          type="button"
                          aria-label={t.schedule.prevMonth}
                          disabled={!monthTouches(shiftMonth(view, -1), rangeStart, rangeEnd)}
                          onClick={() => setView((current) => (current ? shiftMonth(current, -1) : current))}
                          className="grid size-9 place-items-center rounded-full border border-ink/10 text-ink transition duration-200 hover:border-crimson hover:text-crimson disabled:opacity-30"
                        >
                          <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
                            <path d="M14.5 6 8.5 12l6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <p className="text-sm font-semibold capitalize text-ink">{monthTitle(view, locale)}</p>
                        <button
                          type="button"
                          aria-label={t.schedule.nextMonth}
                          disabled={!monthTouches(shiftMonth(view, 1), rangeStart, rangeEnd)}
                          onClick={() => setView((current) => (current ? shiftMonth(current, 1) : current))}
                          className="grid size-9 place-items-center rounded-full border border-ink/10 text-ink transition duration-200 hover:border-crimson hover:text-crimson disabled:opacity-30"
                        >
                          <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
                            <path d="m9.5 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/40">
                        {weekdayLabels(locale).map((label) => (
                          <span key={label}>{label}</span>
                        ))}
                      </div>
                      <div key={`${view.year}-${view.month}`} className="mt-1 grid grid-cols-7 gap-1">
                        {Array.from({ length: weekdayOffset(view.year, view.month) }, (_, index) => (
                          <span key={`pad-${index}`} />
                        ))}
                        {Array.from({ length: daysInMonth(view.year, view.month) }, (_, index) => {
                          const key = dateKey(view.year, view.month, index + 1);
                          const open = days.some((item) => item.date === key);
                          const selected = key === day;
                          const today = key === todayKey();
                          return (
                            <button
                              key={key}
                              type="button"
                              disabled={!open}
                              aria-pressed={selected}
                              aria-label={formatLong(key, locale)}
                              onClick={() => setDay(key)}
                              className={`mx-auto grid size-10 place-items-center rounded-full text-sm transition duration-200 ${selected ? "scale-105 bg-crimson font-semibold text-paper shadow-[0_8px_18px_rgba(139,13,26,0.28)]" : open ? `font-semibold text-ink hover:bg-crimson/10 ${today ? "ring-1 ring-crimson/40" : ""}` : "text-ink/25"}`}
                            >
                              {index + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="border-t border-ink/[0.06] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                      <p className="text-sm font-semibold text-ink">{day ? formatLong(day, locale) : t.schedule.pickTime}</p>
                      <p className="mt-1 text-xs text-ink/55">{t.schedule.pickTime}</p>
                      <div key={day} className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {(days.find((item) => item.date === day)?.spots ?? []).map((start, index) => (
                          <button
                            key={start}
                            type="button"
                            disabled={reserving !== null}
                            onClick={() => void reserve(start)}
                            style={{ animationDelay: `${Math.min(index, 14) * 42}ms` }}
                            className="book-slot h-12 rounded-2xl border border-ink/10 bg-paper text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-crimson hover:bg-white hover:text-crimson hover:shadow-[0_10px_24px_rgba(11,11,11,0.06)] disabled:translate-y-0 disabled:opacity-60"
                          >
                            {reserving === start ? t.schedule.reserving : formatTime(start, locale)}
                          </button>
                        ))}
                      </div>
                      {(days.find((item) => item.date === day)?.spots.length ?? 0) === 0 ? (
                        <p className="mt-4 text-sm text-ink/70">{t.schedule.noTimes}</p>
                      ) : null}
                    </div>
                  </div>
                ) : null}
                {notice ? <p className="mt-5 text-sm font-medium text-crimson">{notice}</p> : null}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {scheduled && !contacted ? (
        <div className="book-veil fixed inset-0 z-[70] grid place-items-center bg-ink/75 px-5 backdrop-blur-[2px]" role="presentation">
          <div role="dialog" aria-modal="true" aria-labelledby="booked-title" className="book-dialog relative w-full max-w-md rounded-[28px] bg-paper p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8">
            <button
              type="button"
              onClick={closeContact}
              className="absolute right-4 top-4 rounded-full border border-ink/10 px-3 py-1 text-sm font-semibold text-ink/70 transition duration-200 hover:border-crimson hover:text-crimson"
            >
              {t.schedule.close}
            </button>
            <h2 id="booked-title" className="pr-16 font-script text-4xl leading-none text-crimson">{t.schedule.afterTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{t.schedule.afterBody}</p>
            <div className="mt-5 rounded-2xl border-l-2 border-crimson bg-white px-4 py-4 text-sm font-semibold text-ink">
              <p>{t.schedule.contactName}</p>
              <p className="mt-1 text-lg tracking-wide">{t.schedule.phone}</p>
              <a href={doctorLink} target="_blank" rel="noreferrer" data-allow-leave="true" className="mt-2 block break-all font-medium text-crimson">
                {doctorLink}
              </a>
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-crimson">{t.schedule.closeWarn}</p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                data-allow-leave="true"
                onClick={() => setContacted(true)}
                className="inline-flex h-12 items-center justify-center rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110"
              >
                {t.schedule.chat}
              </a>
              <button
                type="button"
                onClick={copyContact}
                className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 px-6 text-sm font-semibold text-ink transition hover:border-crimson hover:text-crimson"
              >
                {copied ? t.schedule.copied : t.schedule.copy}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {warn ? (
        <div className="book-veil fixed inset-0 z-[80] grid place-items-center bg-ink/75 px-5 backdrop-blur-[2px]" role="presentation">
          <div role="dialog" aria-modal="true" aria-labelledby="leave-title" className="book-dialog w-full max-w-md rounded-[28px] bg-paper p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8">
            <h2 id="leave-title" className="text-2xl font-semibold leading-tight">{t.schedule.warnTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{t.schedule.warnBody}</p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={startChat}
                className="inline-flex h-12 items-center justify-center rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110"
              >
                {t.schedule.chat}
              </button>
              <button
                type="button"
                onClick={copyContact}
                className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 px-6 text-sm font-semibold text-ink transition hover:border-crimson hover:text-crimson"
              >
                {t.schedule.copy}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
