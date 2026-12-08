"use client";

import { useEffect, useId, useRef, useState } from "react";
import { reviews, storyFilms } from "@/lib/content";
import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon, StarIcon } from "./icons";
import { useLocale } from "./language";
import { TikTokFilm } from "./TikTokFilm";

const STORY_TURN = 61000;

const STORY_SPIRAL = Array.from({ length: 73 }, (_, step) => {
  const progress = step / 72;
  const angle = -Math.PI / 2 + progress * Math.PI * 5;
  const radius = 4 + progress * 50;
  const x = 60 + Math.cos(angle) * radius;
  const y = 60 + Math.sin(angle) * radius;
  return `${step === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");

function StorySpiral() {
  const glowId = useId().replace(/:/g, "");
  return (
    <svg className="story-spiral" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d={STORY_SPIRAL} fill="none" stroke="#d2102c" strokeWidth="3" strokeLinecap="round" filter={`url(#${glowId})`} />
    </svg>
  );
}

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
  const [shown, setShown] = useState(0);
  const [incoming, setIncoming] = useState(0);
  const [phase, setPhase] = useState<"out" | "in">("in");
  const [direction, setDirection] = useState<1 | -1>(1);

  function shift(next: number, dir: 1 | -1) {
    if (phase === "out" || next === shown) return;
    setDirection(dir);
    setIncoming(next);
    setPhase("out");
  }

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    if (!media.matches || phase === "out") return;
    const timer = window.setTimeout(() => shift((shown + 1) % reviews.length, 1), 10000);
    return () => window.clearTimeout(timer);
  }, [shown, phase]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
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
    const start = () => {
      cancelAnimationFrame(frame);
      if (media.matches) frame = requestAnimationFrame(tick);
    };
    start();
    media.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", start);
    };
  }, []);

  return (
    <section id="reviews" className="relative bg-paper py-20 text-ink sm:py-24">
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.reviews.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl">
              {t.reviews.title}{" "}
              <span className="font-script text-[1.28em] font-normal leading-none text-crimson">{t.reviews.titleAccent}</span>
              {t.reviews.titleEnd ? ` ${t.reviews.titleEnd}` : ""}
            </h2>
          </div>
          <div className="flex shrink-0 gap-2 md:hidden">
            <button
              type="button"
              aria-label={t.reviews.previous}
              onClick={() => shift((shown - 1 + reviews.length) % reviews.length, -1)}
              className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-crimson hover:text-crimson"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              aria-label={t.reviews.next}
              onClick={() => shift((shown + 1) % reviews.length, 1)}
              className="grid size-11 place-items-center rounded-full bg-crimson text-paper transition hover:brightness-110"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden md:hidden">
          <div
            className={`story-orbit ${phase === "out" ? (direction === 1 ? "story-slide-out" : "story-slide-out-back") : direction === 1 ? "story-slide-in" : "story-slide-in-back"}`}
            onAnimationEnd={(event) => {
              if (event.target !== event.currentTarget || !event.animationName.startsWith("story-leave")) return;
              setShown(incoming);
              setPhase("in");
            }}
          >
            <StorySpiral />
            <ReviewCard featured review={reviews[shown]} quote={t.reviews.quotes[shown]} stars={t.reviews.stars} />
          </div>
        </div>

        <div className="story-wheel hidden md:block" aria-label={t.reviews.eyebrow}>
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
