"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { services } from "@/lib/content";
import type { ServiceSlug } from "@/lib/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { EdgeBloom } from "./EdgeBloom";
import { useLocale } from "./language";

const CALENDLY_URL = "https://calendly.com/successbongnwi416/new-meeting?primary_color=8b0d1a";
const WHATSAPP_NUMBER = "237653759110";
const BOOKING_EMAILS = ["njohjampreciousanwi@gmail.com", "bongnwisuccess8@gmail.com"];

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

export function Schedule() {
  const { t } = useLocale();
  const widgetRef = useRef<HTMLDivElement>(null);
  const [scheduled, setScheduled] = useState(false);
  const [contacted, setContacted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [warn, setWarn] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [lockedService, setLockedService] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.schedule.whatsappText)}`;
  const contactText = `${t.schedule.contactName}\n${t.schedule.phone}`;

  useEffect(() => {
    const chosen = new URLSearchParams(window.location.search).get("service") ?? "";
    if (services.some((item) => item.slug === chosen)) {
      setService(chosen);
      setLockedService(chosen);
    }
  }, []);

  useEffect(() => {
    const cssId = "calendly-widget-css";
    if (!document.getElementById(cssId)) {
      const link = document.createElement("link");
      link.id = cssId;
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(link);
    }

    const parent = widgetRef.current;
    if (!parent) return;

    const mount = () => {
      if (!parent || !window.Calendly) return;
      parent.innerHTML = "";
      window.Calendly.initInlineWidget({ url: CALENDLY_URL, parentElement: parent });
    };

    if (window.Calendly) {
      mount();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>("script[data-calendly-widget]");
    if (existing) {
      existing.addEventListener("load", mount);
      return () => existing.removeEventListener("load", mount);
    }

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.dataset.calendlyWidget = "true";
    script.onload = mount;
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== "https://calendly.com") return;
      if (event.data?.event === "calendly.page_height") {
        const raw = event.data.payload?.height;
          const height = typeof raw === "number" ? raw : parseInt(String(raw), 10);
        const frame = widgetRef.current?.querySelector("iframe");
        if (height > 400 && widgetRef.current && frame) {
          const next = `${Math.min(height, 960)}px`;
          widgetRef.current.style.height = next;
          frame.style.height = next;
        }
      }
      if (event.data?.event === "calendly.event_scheduled") setScheduled(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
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

  async function sendDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSendError(false);
    const data = new FormData(event.currentTarget);
    const nextName = String(data.get("name") ?? "").trim();
    const nextPhone = String(data.get("phone") ?? "").trim();
    const nextService = String(data.get("service") ?? "").trim();
    if (nextName.length < 2 || nextPhone.replace(/\D/g, "").length < 8 || !nextService) return;
    const chosen = services.find((item) => item.slug === nextService);
    if (!chosen) {
      setSendError(true);
      return;
    }
    setSending(true);
    try {
      const results = await Promise.all(
        BOOKING_EMAILS.map(async (email) => {
          const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name: nextName,
              phone: nextPhone,
              service: chosen.name,
              _subject: `The Smile Lab booking — ${nextName}`,
              _template: "table",
              _captcha: "false",
            }),
          });
          const body = (await response.json().catch(() => null)) as { success?: string | boolean } | null;
          return response.ok && String(body?.success) !== "false";
        }),
      );
      if (results.some((ok) => !ok)) {
        setSendError(true);
        return;
      }
      setSent(true);
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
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
        <section className="relative bg-paper px-3 pb-10 pt-24 text-ink sm:px-6 sm:pt-28">
          <EdgeBloom src="/images/bloom/crimson_blossom_branch.png" side="right" top="8%" shift="48%" className="w-36 sm:w-48" />
          <div className="relative z-10 mx-auto max-w-[1180px]">
            <div className="mb-4 text-center">
              <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.schedule.eyebrow}</p>
              <h1 className="mt-2 text-4xl font-semibold leading-none tracking-tight sm:text-5xl">
                {t.schedule.title}{" "}
                <span className="font-script text-[1.15em] font-normal text-crimson">{t.schedule.accent}</span>
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">{t.schedule.body}</p>
            </div>
            <form onSubmit={sendDetails} className="mb-6 rounded-[28px] bg-white p-5 shadow-[0_24px_70px_rgba(11,11,11,0.08)] sm:p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink/70">{t.booking.fullName}</span>
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="h-12 w-full rounded-xl border border-ink/10 px-4 text-ink outline-none focus:border-crimson"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink/70">{t.booking.phoneNumber}</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="h-12 w-full rounded-xl border border-ink/10 px-4 text-ink outline-none focus:border-crimson"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink/70">{t.booking.service}</span>
                  {lockedService ? (
                    <>
                      <input type="hidden" name="service" value={lockedService} />
                      <p className="flex h-12 items-center rounded-xl border border-ink/10 bg-paper px-4 font-medium text-ink">
                        {t.serviceCopy[lockedService as ServiceSlug].name}
                      </p>
                    </>
                  ) : (
                    <select
                      name="service"
                      required
                      value={service}
                      onChange={(event) => setService(event.target.value)}
                      className="h-12 w-full rounded-xl border border-ink/10 bg-white px-4 text-ink outline-none focus:border-crimson"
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
              <button
                type="submit"
                disabled={sending}
                className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110 disabled:opacity-60"
              >
                {sending ? t.schedule.sending : t.schedule.send}
              </button>
              {sent ? <p className="mt-3 text-sm font-medium text-crimson">{t.schedule.sent}</p> : null}
              {sendError ? <p className="mt-3 text-sm font-medium text-crimson">{t.schedule.sendError}</p> : null}
            </form>
            <div
              ref={widgetRef}
              className="h-[860px] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_70px_rgba(11,11,11,0.08)] [&_iframe]:h-full [&_iframe]:w-full"
            />
          </div>
        </section>
      </main>
      <Footer />

      {scheduled && !contacted ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 px-5" role="presentation">
          <div role="dialog" aria-modal="true" aria-labelledby="booked-title" className="w-full max-w-md rounded-[28px] bg-paper p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8">
            <h2 id="booked-title" className="font-script text-4xl leading-none text-crimson">{t.schedule.afterTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{t.schedule.afterBody}</p>
            <p className="mt-5 text-sm font-semibold text-ink">
              {t.schedule.contactName}
              <span className="mt-1 block text-lg tracking-wide">{t.schedule.phone}</span>
            </p>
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
        <div className="fixed inset-0 z-[80] grid place-items-center bg-ink/70 px-5" role="presentation">
          <div role="dialog" aria-modal="true" aria-labelledby="leave-title" className="w-full max-w-md rounded-[28px] bg-paper p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-8">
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
