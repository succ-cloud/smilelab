"use client";

import { ArrowRightIcon, CalendarIcon, PinIcon } from "./icons";
import { useLocale } from "./language";

export function Booking() {
  const { t } = useLocale();

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-20 text-paper sm:py-28">
      <div className="pointer-events-none absolute -left-16 bottom-0 size-80 rounded-full bg-crimson/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 size-72 rounded-full bg-crimson/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] text-paper/60 sm:text-xs">
            <span className="h-px w-8 bg-flare" />
            {t.booking.eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {t.booking.line1}
            <span className="mt-1 block">
              {t.booking.line2}{" "}
              <span className="font-script text-[1.05em] font-normal text-flare">{t.booking.script}</span>
            </span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-paper/70 sm:text-lg">{t.booking.body}</p>
          <p className="mt-6 flex max-w-md items-start gap-3 text-sm leading-relaxed text-paper/75">
            <PinIcon className="mt-0.5 size-4 shrink-0 text-flare" />
            <span>
              <span className="block font-semibold text-paper">{t.town}</span>
              {t.address}
            </span>
          </p>
        </div>

        <div className="rounded-[28px] bg-paper p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-crimson text-paper">
            <CalendarIcon />
          </span>
          <h3 className="mt-5 font-script text-4xl leading-none text-crimson">{t.schedule.title} {t.schedule.accent}</h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">{t.schedule.body}</p>
          <a
            href="/book"
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110"
          >
            {t.bookAppointment}
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
