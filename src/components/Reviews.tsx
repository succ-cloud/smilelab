"use client";

import { useState } from "react";
import { reviews, storyFilms } from "@/lib/content";
import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon, StarIcon } from "./icons";
import { useLocale } from "./language";
import { EdgeBloom } from "./EdgeBloom";
import { TikTokFilm } from "./TikTokFilm";

function ReviewCard({ review, quote, stars }: { review: (typeof reviews)[number]; quote: string; stars: string }) {
  return (
    <article className="flex h-full flex-col rounded-[28px] bg-white p-7 shadow-[0_12px_40px_rgba(11,11,11,0.05)] ring-1 ring-black/[0.04]">
      <QuoteIcon className="h-8 w-10 text-crimson" />
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/70">{quote}</p>
      <div className="mt-6 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-crimson text-sm font-semibold text-paper">
          {review.initials}
        </span>
        <div>
          <p className="font-semibold text-ink">{review.name}</p>
          <p className="mt-1 flex gap-0.5 text-crimson" aria-label={stars}>
            {Array.from({ length: 5 }).map((_, index) => (
              <StarIcon key={index} />
            ))}
          </p>
        </div>
      </div>
    </article>
  );
}

export function Reviews() {
  const { t } = useLocale();
  const [index, setIndex] = useState(0);
  const visible = [0, 1, 2].map((offset) => (index + offset) % reviews.length);
  const current = index;

  return (
    <section id="reviews" className="relative overflow-hidden bg-paper py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 overflow-hidden">
        <EdgeBloom src="/images/bloom/crimson_blossom_branch.png" side="left" top="76%" shift="-46%" className="w-44 sm:w-60" />
      </div>
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.reviews.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl">
              {t.reviews.title}{" "}
              <span className="font-script text-[1.28em] font-normal leading-none text-crimson">{t.reviews.titleAccent}</span>
              {t.reviews.titleEnd ? ` ${t.reviews.titleEnd}` : ""}
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={t.reviews.previous}
              onClick={() => setIndex((value) => (value - 1 + reviews.length) % reviews.length)}
              className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-crimson hover:text-crimson"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              aria-label={t.reviews.next}
              onClick={() => setIndex((value) => (value + 1) % reviews.length)}
              className="grid size-11 place-items-center rounded-full bg-crimson text-paper transition hover:brightness-110"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        <div className="mt-10 md:hidden">
          <ReviewCard review={reviews[current]} quote={t.reviews.quotes[current]} stars={t.reviews.stars} />
        </div>
        <div className="mt-12 hidden gap-5 md:grid md:grid-cols-3">
          {visible.map((item) => (
            <ReviewCard key={reviews[item].name} review={reviews[item]} quote={t.reviews.quotes[item]} stars={t.reviews.stars} />
          ))}
        </div>

        <div className="mt-16 border-t border-ink/10 pt-14">
          <div className="mx-auto max-w-lg text-center">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.reviews.filmsEyebrow}</p>
            <h3 className="mt-3 text-3xl font-semibold leading-[1.2] tracking-tight sm:text-4xl">
              {t.reviews.filmsTitle}{" "}
              <span className="font-script text-[1.35em] font-normal leading-none text-crimson">{t.reviews.filmsAccent}</span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/60 sm:text-base">
              {t.reviews.filmsIntro}
            </p>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-10 sm:flex-row sm:items-start">
            {storyFilms.map((film) => (
              <TikTokFilm key={film.src} {...film} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
