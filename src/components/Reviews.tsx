"use client";

import { useEffect, useRef, useState } from "react";
import { reviews, storyFilms } from "@/lib/content";
import { QuoteIcon, StarIcon } from "./icons";
import { useLocale } from "./language";
import { TikTokFilm } from "./TikTokFilm";

const STORY_TURN = 61000;

function ReviewCard({
  review,
  quote,
  stars,
  featured = false,
}: {
  review: (typeof reviews)[number];
  quote: string;
  stars: string;
  featured?: boolean;
}) {
  return (
    <article className={`relative z-10 bg-white shadow-[0_12px_40px_rgba(11,11,11,0.08)] ${featured ? "rounded-[28px] p-5 sm:p-6" : "rounded-[24px] p-3 sm:rounded-[28px] sm:p-6"}`}>
      <QuoteIcon className="h-6 w-7 text-crimson sm:h-7 sm:w-8" />
      <p className={`mt-2 leading-relaxed text-ink/70 sm:mt-3 ${featured ? "text-sm sm:text-[15px]" : "line-clamp-2 text-xs sm:line-clamp-none sm:text-[15px]"}`}>{quote}</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-crimson text-sm font-semibold text-paper">
          {review.initials}
        </span>
        <div>
          <p className="font-semibold text-ink">{review.name}</p>
          <p className="mt-1 flex gap-0.5 text-crimson" aria-label={stars}>
            {Array.from({ length: 5 }).map((_, star) => (
              <StarIcon key={star} />
            ))}
          </p>
        </div>
      </div>
    </article>
  );
}

function featuredIndex(angle: number) {
  const step = 360 / reviews.length;
  let nearest = 0;
  let best = 360;
  reviews.forEach((_, index) => {
    const raw = index * step + angle;
    const position = ((raw % 360) + 360) % 360;
    const distance = Math.min(position, 360 - position);
    if (distance < best) {
      best = distance;
      nearest = index;
    }
  });
  return nearest;
}

export function Reviews({ showFilms = true }: { showFilms?: boolean }) {
  const { t } = useLocale();
  const spinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const running = spinRef.current?.getAnimations()[0];
      const time = running?.currentTime;
      const elapsed = typeof time === "number" ? time : 0;
      const progress = (elapsed % STORY_TURN) / STORY_TURN;
      const angle = -36 + progress * 360;
      const next = featuredIndex(angle);
      setActive((current) => (current === next ? current : next));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="reviews" className="relative bg-paper py-20 text-ink sm:py-24">
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.reviews.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl">
            {t.reviews.title}{" "}
            <span className="font-script text-[1.28em] font-normal leading-none text-crimson">{t.reviews.titleAccent}</span>
            {t.reviews.titleEnd ? ` ${t.reviews.titleEnd}` : ""}
          </h2>
        </div>

        <div className="story-wheel" aria-label={t.reviews.eyebrow}>
          <div ref={spinRef} className="story-wheel-spin">
            {reviews.map((review, index) =>
              index === active ? null : (
                <div key={review.name} className="story-wheel-slot" style={{ ["--angle" as string]: `${(360 / reviews.length) * index}deg` }}>
                  <div className="story-wheel-level">
                    <div className="story-wheel-face">
                      <div className="story-wheel-card">
                        <ReviewCard review={review} quote={t.reviews.quotes[index]} stars={t.reviews.stars} />
                      </div>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
          <div className="story-wheel-center">
            <div className="story-orbit">
              <ReviewCard featured review={reviews[active]} quote={t.reviews.quotes[active]} stars={t.reviews.stars} />
            </div>
          </div>
        </div>

        {showFilms ? <div className="mt-16 border-t border-ink/10 pt-14">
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
        </div> : null}
      </div>
    </section>
  );
}
