"use client";

import { ArrowRightIcon, PlayIcon, ShieldIcon, SparkIcon, UsersIcon } from "./icons";
import { useLocale } from "./language";

const featureIcons = [ShieldIcon, SparkIcon, UsersIcon];

export function Hero() {
  const { t } = useLocale();
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-ink text-paper">
      <div className="absolute inset-y-0 right-0 hidden w-[48%] lg:block">
        <img
          src="/images/dentist.png"
          alt=""
          className="h-full w-full object-cover object-[center_16%]"
        />
      </div>

      <svg
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="curve-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M0 0H620C840 90 940 220 980 400C1020 590 900 760 760 900H0Z"
          fill="#0B0B0B"
        />
        <path
          d="M620 0C840 90 940 220 980 400C1020 590 900 760 760 900"
          fill="none"
          stroke="#d2102c"
          strokeWidth="4"
          filter="url(#curve-glow)"
        />
      </svg>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1240px] flex-col justify-center px-5 pb-36 pt-32 sm:px-8 lg:max-w-[1320px] lg:pb-40">
        <div className="max-w-xl">
          <p className="rise flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] text-paper/75 sm:text-xs">
            <span className="h-px w-8 bg-flare" />
            {t.hero.eyebrow}
          </p>

          <h1 className="rise rise-delay mt-5 text-[3.15rem] font-bold leading-[0.92] tracking-tight sm:text-7xl lg:text-[5.4rem]">
            <span className="block">{t.hero.line1}</span>
            <span className="mt-1 block">
              {t.hero.line2}{" "}
              <span className="relative inline-block font-script text-[0.92em] font-normal leading-none text-flare [text-shadow:0_0_22px_rgba(210,16,44,0.45)]">
                {t.hero.script}
                <svg className="absolute -bottom-1 left-0 h-2 w-full" viewBox="0 0 140 8" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 5C34 1 78 8 138 3" stroke="#d2102c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75 sm:text-lg">
            {t.hero.body}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110"
            >
              {t.bookAppointment}
              <ArrowRightIcon />
            </a>
            <a
              href="#about"
              className="inline-flex h-12 items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold text-paper backdrop-blur-sm transition hover:border-white/40"
            >
              <span className="grid size-8 place-items-center rounded-full border border-white/30">
                <PlayIcon className="ml-0.5" />
              </span>
              {t.hero.tour}
            </a>
          </div>

          <div className="relative mt-10 overflow-hidden rounded-[28px] shadow-[0_20px_60px_rgba(0,0,0,0.35)] lg:hidden">
            <img
              src="/images/dentist.png"
              alt={t.hero.photoAlt}
              className="h-[420px] w-full object-cover object-top"
            />
          </div>

          <ul className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-8 sm:gap-6">
            {t.hero.features.map((title, index) => {
              const Icon = featureIcons[index];
              return (
                <li key={title} className="flex flex-col items-center gap-3 text-center">
                  <Icon className="size-7 text-flare" />
                  <span className="text-xs font-medium leading-snug text-paper/80 sm:text-sm">{title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
