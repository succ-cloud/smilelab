"use client";

import { clinic, nav } from "@/lib/content";
import { PinIcon } from "./icons";
import { useLocale } from "./language";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useLocale();
  const labels: Record<(typeof nav)[number]["id"], string> = {
    home: t.nav.home,
    about: t.nav.about,
    services: t.nav.services,
    reviews: t.nav.reviews,
    contact: t.nav.contact,
  };
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-8 border-t border-white/10 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo compact />
          <p className="mt-3 font-script text-2xl leading-none text-flare sm:text-3xl">{t.tagline}</p>
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-paper/70">
            <PinIcon className="mt-0.5 size-4 shrink-0 text-flare" />
            <span>
              <span className="block font-medium text-paper">{t.town}</span>
              {t.address}
            </span>
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/75" aria-label={t.footerNav}>
          {nav.map((item) => (
            <a key={item.id} href={item.href} className="transition hover:text-paper">
              {labels[item.id]}
            </a>
          ))}
          <a href="/login" className="transition hover:text-paper">
            {t.desk.signIn}
          </a>
        </nav>
      </div>
      <p className="px-5 pb-8 text-center text-xs text-paper/40">
        © {new Date().getFullYear()} {clinic.name}. {t.footerRights}
      </p>
    </footer>
  );
}
