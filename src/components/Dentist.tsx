"use client";

import { CheckIcon, HeartIcon, PinIcon, ToothIcon } from "./icons";
import { useLocale } from "./language";

const statIcons = [ToothIcon, HeartIcon, PinIcon];

export function Dentist() {
  const { t } = useLocale();
  return (
    <section id="about" className="bg-ink py-20 text-paper sm:py-28">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.86fr_1.15fr_0.78fr] lg:gap-10">
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="absolute -inset-6 -z-10 rounded-full bg-crimson/30 blur-3xl" />
          <ToothIcon className="absolute -left-5 top-8 size-28 text-flare drop-shadow-[0_0_18px_rgba(210,16,44,0.9)]" />
          <img
            src="/images/clinic-care.png"
            alt={t.about.photoAlt}
            className="relative z-10 aspect-[4/5] w-full rounded-[32px] object-cover object-[62%_center] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
          />
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.32em] text-paper/60 sm:text-xs">{t.about.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{t.about.title}</h2>
          <p className="mt-2 font-script text-3xl leading-none text-flare sm:text-4xl">{t.about.role}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/75">{t.about.body}</p>
          <ul className="mt-6 space-y-3">
            {t.about.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-paper/85 sm:text-base">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-crimson text-paper">
                  <CheckIcon />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-8 lg:pl-4">
          {t.about.stats.map((stat, index) => {
            const Icon = statIcons[index];
            return (
              <div key={stat.label} className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/5 text-flare ring-1 ring-white/10">
                  <Icon />
                </span>
                <div>
                  <dt className="text-2xl font-semibold tracking-tight text-paper">{stat.value}</dt>
                  <dd className="text-sm text-paper/60">{stat.label}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
