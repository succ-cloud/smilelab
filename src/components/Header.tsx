"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { nav, offerPages, type OfferSlug } from "@/lib/content";
import { CloseIcon, MenuIcon, PinIcon } from "./icons";
import { useLocale } from "./language";
import { Logo } from "./Logo";

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();
  const pageOffer = offerPages.find((item) => pathname === `/services/${item.slug}`);
  const bookHref = pageOffer ? `/book?service=${pageOffer.service}` : "/book";
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const closeServicesTimer = useRef<number | null>(null);
  const [servicesPos, setServicesPos] = useState({ top: 0, left: 0 });
  const [wideNav, setWideNav] = useState(false);
  const [active, setActive] = useState("home");
  const serviceName = (slug: OfferSlug) => {
    const item = t.offers.items[slug];
    return `${item.title} ${item.accent}`;
  };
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
    const media = window.matchMedia("(min-width: 1024px)");
    const apply = () => setWideNav(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  function placeServicesMenu() {
    const rect = servicesButtonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setServicesPos({ top: rect.bottom, left: rect.left + rect.width / 2 });
  }

  function showServices() {
    if (closeServicesTimer.current) window.clearTimeout(closeServicesTimer.current);
    placeServicesMenu();
    setServicesOpen(true);
  }

  function hideServicesSoon() {
    if (closeServicesTimer.current) window.clearTimeout(closeServicesTimer.current);
    closeServicesTimer.current = window.setTimeout(() => setServicesOpen(false), 220);
  }

  useEffect(() => {
    if (!servicesOpen) return;
    const place = () => placeServicesMenu();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!open && !servicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-services-toggle], [data-services-menu]")) return;
      if (servicesRef.current?.contains(target)) return;
      setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open, servicesOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-[60] w-full max-w-full overflow-x-clip bg-ink/95 shadow-[0_8px_30px_rgba(0,0,0,0.28)] backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center gap-2 px-3 sm:gap-3 sm:px-4 md:h-[5.5rem] md:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label={t.navPrimary}>
          {nav.map((item) => {
            const isActive = item.id === "services" ? pathname.startsWith("/services") : pathname === "/" && active === item.id;
            if (item.id === "services") {
              return (
                <div
                  key={item.id}
                  ref={servicesRef}
                  className="relative"
                  onMouseEnter={showServices}
                  onMouseLeave={hideServicesSoon}
                >
                  <button
                    ref={servicesButtonRef}
                    type="button"
                    data-services-toggle="true"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={showServices}
                    className={`relative text-sm font-medium transition ${isActive || servicesOpen ? "text-paper" : "text-paper/75 hover:text-paper"}`}
                  >
                    {labels.services}
                    {isActive ? <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-flare" /> : null}
                  </button>
                  {servicesOpen && wideNav
                    ? createPortal(
                        <div
                          data-services-menu="true"
                          className="fixed z-[100] w-60 -translate-x-1/2 pt-3"
                          style={{ top: servicesPos.top, left: servicesPos.left }}
                          onMouseEnter={showServices}
                          onMouseLeave={hideServicesSoon}
                        >
                          <div className="rounded-2xl bg-paper p-2 text-ink shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
                            {offerPages.map((offer) => (
                              <a
                                key={offer.slug}
                                href={`/services/${offer.slug}`}
                                className="block rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-crimson hover:text-paper"
                                onClick={() => setServicesOpen(false)}
                              >
                                {serviceName(offer.slug)}
                              </a>
                            ))}
                            <a
                              href="/#services"
                              className="mt-1 block rounded-xl border-t border-ink/10 px-3 py-2.5 text-sm font-semibold text-crimson transition hover:bg-crimson hover:text-paper"
                              onClick={() => setServicesOpen(false)}
                            >
                              {t.nav.allServices}
                            </a>
                          </div>
                        </div>,
                        document.body,
                      )
                    : null}
                </div>
              );
            }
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

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3 md:gap-5">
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
            className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full bg-crimson px-3 text-sm font-semibold text-paper transition hover:brightness-110 sm:h-11 sm:px-5"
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
          {nav.map((item) =>
            item.id === "services" ? (
              <div key={item.id} className="border-b border-white/10 py-3.5">
                <button
                  type="button"
                  data-services-toggle="true"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((value) => !value)}
                  className="text-lg font-medium text-paper"
                >
                  {labels.services}
                </button>
                {servicesOpen ? (
                  <div data-services-menu="true" className="mt-2 grid gap-1 pl-3">
                    {offerPages.map((offer) => (
                      <a
                        key={offer.slug}
                        href={`/services/${offer.slug}`}
                        className="py-1.5 text-base text-paper/80"
                        onClick={() => {
                          setServicesOpen(false);
                          setOpen(false);
                        }}
                      >
                        {serviceName(offer.slug)}
                      </a>
                    ))}
                    <a href="/#services" className="py-1.5 text-base font-semibold text-flare" onClick={() => setOpen(false)}>
                      {t.nav.allServices}
                    </a>
                  </div>
                ) : null}
              </div>
            ) : (
              <a
                key={item.id}
                href={item.href}
                className="block border-b border-white/10 py-3.5 text-lg font-medium text-paper"
                onClick={() => setOpen(false)}
              >
                {labels[item.id]}
              </a>
            ),
          )}
        </nav>
      ) : null}
    </header>
  );
}
