"use client";

import { offerFilms, offerPages, type OfferSlug } from "@/lib/content";
import { ArrowRightIcon, PinIcon, PlayIcon } from "./icons";
import { useLocale } from "./language";
import { EdgeBloom } from "./EdgeBloom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Reserved } from "./Reserved";
import { TikTokFilm } from "./TikTokFilm";

export function ServiceOffer({ slug }: { slug: OfferSlug }) {
  const { t } = useLocale();
  const offer = offerPages.find((item) => item.slug === slug);
  const copy = t.offers.items[slug];
  const others = offerPages.filter((item) => item.slug !== slug);
  if (!offer) return null;
  const bookHref = `/book?service=${offer.service}`;

  return (
    <>
      <Header />
      <main className="bg-ink text-paper">
        <section>
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.32em] text-paper/60 sm:text-xs">{t.offers.eyebrow}</p>
            <h1 className="mt-4 text-[3.15rem] font-bold leading-[0.92] tracking-tight sm:text-6xl">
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
            <p className="mt-5 text-[11px] font-semibold tracking-[0.28em] text-paper/50">{t.offers.priceLabel}</p>
            <p className="mt-1 flex items-end gap-3">
              <span className="font-script text-5xl leading-none text-flare sm:text-6xl">{copy.price}</span>
              <span className="pb-1 text-sm font-semibold tracking-[0.18em] text-paper/70">{t.offers.currency}</span>
            </p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75 sm:text-lg">{copy.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={bookHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110"
              >
                {t.offers.book}
                <ArrowRightIcon />
              </a>
              <a href="/#services" className="inline-flex h-12 items-center justify-center px-2 text-sm font-semibold text-paper/75 hover:text-paper">
                {t.offers.back}
              </a>
            </div>
            <p className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-paper/70">
              <PinIcon className="mt-0.5 size-4 shrink-0 text-flare" />
              <span>
                <span className="block font-semibold text-paper">{t.town}</span>
                {t.address}
              </span>
            </p>
          </div>

          <div>
            <figure className="overflow-hidden rounded-[28px] bg-[#141414] shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
              <div
                className="flex aspect-video flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_center,rgba(139,13,26,0.45),transparent_62%)]"
                aria-label={t.offers.videoLabel}
              >
                <span className="grid size-20 place-items-center rounded-full bg-crimson text-paper shadow-[0_0_30px_rgba(210,16,44,0.45)]">
                  <PlayIcon className="ml-1 size-8" />
                </span>
                <figcaption className="font-script text-3xl leading-none text-flare sm:text-4xl">{t.offers.videoSoon}</figcaption>
              </div>
            </figure>
            <div className="mt-6 flex justify-center">
              <img src={offer.image} alt="" className="h-28 w-28 object-contain" />
            </div>
          </div>
          </div>
        </section>

        <section className="bg-paper py-16 text-ink sm:py-20">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <div className="mx-auto max-w-lg text-center">
              <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson sm:text-xs">{t.services.filmsEyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.2] tracking-tight sm:text-4xl">
                {t.services.filmsTitle}{" "}
                <span className="font-script text-[1.35em] font-normal leading-none text-crimson">{t.services.filmsAccent}</span>
              </h2>
            </div>
            <div className="mt-10 flex flex-wrap items-start justify-center gap-8">
              {offerFilms[slug].map((film) => (
                <TikTokFilm key={film.src} {...film} bookHref={bookHref} watchHref="/#reviews" />
              ))}
            </div>
          </div>
        </section>

        <Reserved href={bookHref} />

        <section className="relative overflow-hidden border-t border-ink/10 bg-paper text-ink" aria-label={t.offers.others}>
          <EdgeBloom src="/images/bloom/crimson_blossom_branch.png" side="left" top="55%" shift="-36%" className="w-52 sm:w-72" />
          <div className="relative z-10 mx-auto max-w-[1180px] px-5 py-14 sm:px-8 sm:py-16">
            <p className="font-script text-3xl leading-none text-crimson sm:text-4xl">{t.offers.others}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {others.map((item) => {
                const other = t.offers.items[item.slug];
                return (
                  <a
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className="group flex items-center gap-5 rounded-[24px] border border-ink/10 bg-white p-4 transition hover:border-crimson"
                  >
                    <img src={item.image} alt="" className="h-20 w-20 shrink-0 object-contain" />
                    <span className="min-w-0">
                      <span className="block text-xl font-semibold tracking-tight text-ink">
                        {other.title}{" "}
                        <span className="font-script text-[1.2em] font-normal text-crimson">{other.accent}</span>
                      </span>
                      <span className="mt-1 flex items-end gap-2">
                        <span className="font-script text-2xl leading-none text-crimson">{other.price}</span>
                        <span className="pb-0.5 text-[11px] font-semibold tracking-[0.16em] text-ink/50">{t.offers.currency}</span>
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
