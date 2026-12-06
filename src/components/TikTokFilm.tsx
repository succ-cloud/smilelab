"use client";

import type { FilmCaption } from "@/lib/content";
import { useLocale } from "./language";

type TikTokFilmProps = {
  src: string;
  caption: FilmCaption;
  bookHref?: string;
  watchHref?: string;
};

export function TikTokFilm({ src, caption, bookHref = "/book", watchHref = "/#reviews" }: TikTokFilmProps) {
  const { t } = useLocale();
  const label = t.films[caption];

  return (
    <figure className="mx-auto w-[min(100%,325px)] shrink-0">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[28px] bg-ink shadow-[0_24px_70px_rgba(11,11,11,0.18)]">
        <iframe
          src={src}
          title={label}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <figcaption className="mt-3 text-center">
        <p className="text-sm font-semibold text-ink">{label}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">
          <a href={bookHref} className="font-semibold text-crimson hover:underline">
            {t.films.book}
          </a>
          {`, ${t.films.bridge} `}
          <a href={watchHref} className="font-semibold text-crimson hover:underline">
            {t.films.watch}
          </a>
          .
        </p>
      </figcaption>
    </figure>
  );
}
