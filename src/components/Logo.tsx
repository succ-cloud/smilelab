"use client";

import { useLocale } from "./language";

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale();
  return (
    <a href="/" aria-label="The Smile Lab" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <img
        src="/images/logo-brand.png"
        alt=""
        className={compact ? "h-10 w-auto max-w-[9.5rem] shrink-0 object-contain" : "h-9 w-auto max-w-[4.75rem] shrink-0 object-contain min-[420px]:max-w-[6.5rem] sm:max-w-[7.5rem] md:h-14 md:max-w-[9rem] lg:h-[4.25rem] lg:max-w-none"}
      />
      <span className={`${compact ? "flex" : "hidden md:flex"} flex-col leading-none`}>
        <span className="text-[13px] font-semibold tracking-[0.18em] text-paper sm:text-[15px]">
          THE SMILE LAB
        </span>
        <span className="mt-1.5 text-[10px] font-medium tracking-[0.28em] text-paper/60">
          {t.place.toUpperCase()}
        </span>
      </span>
    </a>
  );
}
