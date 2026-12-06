"use client";

import { serviceFilms, services } from "@/lib/content";
import type { ServiceSlug } from "@/lib/i18n";
import { ArrowRightIcon } from "./icons";
import { useLocale } from "./language";
import { EdgeBloom } from "./EdgeBloom";
import { TikTokFilm } from "./TikTokFilm";
import { useSite } from "./site-context";

export function Services() {
  const { service, chooseService } = useSite();
  const { t } = useLocale();

  return (
    <section id="services" className="relative z-20 -mt-16 overflow-hidden rounded-t-[2.5rem] bg-paper pb-20 pt-16 shadow-[0_-24px_60px_rgba(0,0,0,0.18)] sm:rounded-t-[3.5rem] sm:pb-24 sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden">
        <EdgeBloom src="/images/bloom/crimson_blossom_branch.png" side="left" top="72%" shift="-42%" className="w-48 sm:w-64" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.services.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl">
              {t.services.title}{" "}
              <span className="font-script text-[1.28em] font-normal leading-none text-crimson">{t.services.titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/60 sm:text-right">
            {t.services.intro}
          </p>
        </div>

        <div className="service-mask relative mt-8 overflow-hidden py-3 motion-reduce:overflow-x-auto">
          <div className="service-marquee flex w-max">
            {[0, 1].map((duplicate) => (
              <ul key={duplicate} className={`flex gap-5 pr-5 ${duplicate === 1 ? "motion-reduce:hidden" : ""}`} aria-hidden={duplicate === 1}>
                {services.map((item, index) => {
                  const selected = service === item.slug;
                  const copy = t.serviceCopy[item.slug as ServiceSlug];
                  const cardClass = `group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-white text-left transition duration-300 hover:border-crimson/50 ${
                    selected ? "border-crimson" : "border-ink/10"
                  }`;
                  const card = (
                    <>
                      <span className="flex h-40 items-center justify-center border-b border-ink/5 bg-[#fbf7f2]">
                        <img
                          src={item.image}
                          alt={duplicate === 1 ? "" : copy.alt}
                          className="h-32 w-32 object-contain transition duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="flex flex-1 flex-col px-5 pb-5 pt-4">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-crimson">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-2 text-lg font-semibold tracking-tight text-ink">{copy.name}</span>
                        <span className="mt-1 text-sm leading-relaxed text-ink/55">{copy.detail}</span>
                        <span className="mt-5 inline-flex items-center gap-2 font-script text-xl leading-none text-crimson">
                          {item.href ? t.services.seeVisit : t.services.bookVisit}
                          <ArrowRightIcon className="size-3.5 transition group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </>
                  );
                  return (
                    <li key={`${item.slug}-${duplicate}`} className="w-[18.5rem] shrink-0">
                      {item.href ? (
                        <a href={item.href} tabIndex={duplicate === 1 ? -1 : undefined} className={cardClass}>
                          {card}
                        </a>
                      ) : (
                      <button
                        type="button"
                        onClick={() => chooseService(item.slug)}
                        aria-pressed={selected}
                        tabIndex={duplicate === 1 ? -1 : undefined}
                        className={cardClass}
                      >
                        {card}
                      </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-ink/10 pt-14">
          <div className="mx-auto max-w-lg text-center">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.services.filmsEyebrow}</p>
            <h3 className="mt-3 text-3xl font-semibold leading-[1.2] tracking-tight sm:text-4xl">
              {t.services.filmsTitle}{" "}
              <span className="font-script text-[1.35em] font-normal leading-none text-crimson">{t.services.filmsAccent}</span>
            </h3>
          </div>
          <div className="mt-10 flex flex-wrap items-start justify-center gap-8">
            {serviceFilms.map((film) => (
              <TikTokFilm key={film.src} {...film} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
