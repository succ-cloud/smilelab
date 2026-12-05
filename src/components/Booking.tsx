"use client";

import { FormEvent, useEffect, useState } from "react";
import { services } from "@/lib/content";
import type { ServiceSlug } from "@/lib/i18n";
import { ArrowRightIcon, CalendarIcon } from "./icons";
import { useLocale } from "./language";
import { useSite } from "./site-context";

type Field = "name" | "phone" | "service" | "date";
type Errors = Partial<Record<Field, string>>;

type RequestDetails = {
  name: string;
  phone: string;
  service: ServiceSlug;
  date: string;
};

function localToday() {
  const now = new Date();
  const shifted = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return shifted.toISOString().slice(0, 10);
}

function formatDate(value: string, locale: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const fieldClass =
  "h-12 w-full rounded-xl border bg-white px-4 text-sm text-ink outline-none transition placeholder:text-ink/40 focus:border-crimson";

export function Booking() {
  const { service, setService } = useSite();
  const { locale, t } = useLocale();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [request, setRequest] = useState<RequestDetails | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(localToday());
  }, []);

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = t.booking.nameError;
    if (phone.replace(/\D/g, "").length < 8) next.phone = t.booking.phoneError;
    if (!service) next.service = t.booking.serviceError;
    if (!date) next.date = t.booking.dateError;
    else if (date < localToday()) next.date = t.booking.datePast;
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setRequest({
      name: name.trim(),
      phone: phone.trim(),
      service: service as ServiceSlug,
      date,
    });
  }

  function reset() {
    setRequest(null);
    setName("");
    setPhone("");
    setDate("");
    setService("");
    setErrors({});
  }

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
          <p className="mt-5 max-w-md text-base leading-relaxed text-paper/70 sm:text-lg">
            {t.booking.body}
          </p>
        </div>

        <div className="rounded-[28px] bg-paper p-5 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8">
          {request ? (
            <div role="status" className="py-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-crimson text-paper">
                <CalendarIcon />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{t.booking.ready}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                {t.booking.readyBody}
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-ink/10 pb-3">
                  <dt className="text-ink/50">{t.booking.name}</dt>
                  <dd className="font-medium">{request.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-ink/10 pb-3">
                  <dt className="text-ink/50">{t.booking.phone}</dt>
                  <dd className="font-medium">{request.phone}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-ink/10 pb-3">
                  <dt className="text-ink/50">{t.booking.service}</dt>
                  <dd className="text-right font-medium">{t.serviceCopy[request.service].name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/50">{t.booking.date}</dt>
                  <dd className="font-medium">{formatDate(request.date, locale)}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={reset}
                className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-crimson text-sm font-semibold text-paper transition hover:brightness-110"
              >
                {t.booking.another}
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-ink text-paper">
                  <CalendarIcon />
                </span>
                <h3 className="text-xl font-semibold">{t.booking.formTitle}</h3>
              </div>

              <form onSubmit={onSubmit} noValidate className="[color-scheme:light]">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="sr-only" htmlFor="full-name">
                      {t.booking.fullName}
                    </label>
                    <input
                      id="full-name"
                      name="name"
                      autoComplete="name"
                      placeholder={t.booking.fullName}
                      value={name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      onChange={(event) => setName(event.target.value)}
                      className={`${fieldClass} ${errors.name ? "border-crimson" : "border-ink/10"}`}
                    />
                    {errors.name ? (
                      <p id="name-error" className="mt-1.5 text-xs text-crimson">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label className="sr-only" htmlFor="phone">
                      {t.booking.phoneNumber}
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={t.booking.phoneNumber}
                      value={phone}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      onChange={(event) => setPhone(event.target.value)}
                      className={`${fieldClass} ${errors.phone ? "border-crimson" : "border-ink/10"}`}
                    />
                    {errors.phone ? (
                      <p id="phone-error" className="mt-1.5 text-xs text-crimson">
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label className="sr-only" htmlFor="service">
                      {t.booking.selectService}
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={service}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? "service-error" : undefined}
                      onChange={(event) => setService(event.target.value)}
                      className={`${fieldClass} appearance-none bg-[length:14px] bg-[position:right_1rem_center] bg-no-repeat pr-10 ${
                        service ? "text-ink" : "text-ink/40"
                      } ${errors.service ? "border-crimson" : "border-ink/10"}`}
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M5 7.5 10 12.5 15 7.5' stroke='%230B0B0B' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E\")",
                      }}
                    >
                      <option value="">{t.booking.selectService}</option>
                      {services.map((item) => (
                        <option key={item.slug} value={item.slug}>
                          {t.serviceCopy[item.slug as ServiceSlug].name}
                        </option>
                      ))}
                    </select>
                    {errors.service ? (
                      <p id="service-error" className="mt-1.5 text-xs text-crimson">
                        {errors.service}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label className="sr-only" htmlFor="date">
                      {t.booking.date}
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={date}
                      min={today || undefined}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? "date-error" : undefined}
                      onChange={(event) => setDate(event.target.value)}
                      className={`${fieldClass} ${errors.date ? "border-crimson" : "border-ink/10"}`}
                    />
                    {errors.date ? (
                      <p id="date-error" className="mt-1.5 text-xs text-crimson">
                        {errors.date}
                      </p>
                    ) : null}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-crimson text-sm font-semibold text-paper transition hover:brightness-110"
                >
                  {t.bookAppointment}
                  <ArrowRightIcon />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
