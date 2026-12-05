"use client";

import { useLocale } from "./language";

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale();
  return (
    <a href="#home" className="flex items-center gap-3">
      <img
        src="/images/logo-brand.png"
        alt=""
        className={compact ? "h-12 w-auto object-contain" : "h-14 w-auto object-contain sm:h-[4.25rem]"}
      />
      <span className="flex flex-col leading-none">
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
