"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, offerPages } from "@/lib/content";
import { CloseIcon, MenuIcon, PinIcon } from "./icons";
import { useLocale } from "./language";
import { Logo } from "./Logo";

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();
  const pageOffer = offerPages.find((item) => pathname === `/services/${item.slug}`);
  const bookHref = pageOffer ? `/book?service=${pageOffer.service}` : "/book";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const labels: Record<(typeof nav)[number]["id"], string> = {
    home: t.nav.home,
    about: t.nav.about,
    services: t.nav.services,
    reviews: t.nav.reviews,
    contact: t.nav.contact,
  };

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-ink/95 shadow-[0_8px_30px_rgba(0,0,0,0.28)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-4 md:h-[5.5rem] md:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label={t.navPrimary}>
          {nav.map((item) => {
            const isActive = pathname === "/" && active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative text-sm font-medium transition ${isActive ? "text-paper" : "text-paper/75 hover:text-paper"}`}
                aria-current={isActive ? "true" : undefined}
              >
                {labels[item.id]}
                {isActive ? <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-flare" /> : null}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3 md:gap-5">
          <p className="hidden items-center gap-2 text-sm font-medium text-paper/85 xl:flex">
            <PinIcon className="size-4 text-flare" />
            {t.town}
          </p>
          <div className="flex rounded-full border border-white/20 p-0.5 text-[11px] font-semibold tracking-wide" role="group" aria-label={t.language}>
            {(["en", "fr"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
                className={`rounded-full px-2 py-1 uppercase ${locale === code ? "bg-crimson text-paper" : "text-paper/70"}`}
              >
                {code}
              </button>
            ))}
          </div>
          <a
            href={bookHref}
            className="inline-flex h-10 items-center rounded-full bg-crimson px-4 text-sm font-semibold text-paper transition hover:brightness-110 sm:h-11 sm:px-5"
          >
            <span className="sm:hidden">{t.book}</span>
            <span className="hidden sm:inline">{t.bookAppointment}</span>
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-paper lg:hidden"
            aria-expanded={open}
            aria-label={open ? t.menuClose : t.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-white/10 bg-ink px-5 py-3 lg:hidden" aria-label={t.navMobile}>
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="block border-b border-white/10 py-3.5 text-lg font-medium text-paper"
              onClick={() => setOpen(false)}
            >
              {labels[item.id]}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
