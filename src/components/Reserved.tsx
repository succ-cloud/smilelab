"use client";

import { EdgeBloom } from "./EdgeBloom";
import { ArrowRightIcon } from "./icons";
import { useLocale } from "./language";

export function Reserved({ href = "/book" }: { href?: string }) {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden bg-paper py-20 text-ink sm:py-28">
      <EdgeBloom
        src="/images/bloom/crimson_blossom_branch.png"
        side="right"
        top="58%"
        shift="34%"
        className="w-52 sm:w-72"
      />
      <div className="relative z-10 mx-auto max-w-[720px] px-5 text-center sm:px-8">
        <p className="font-script text-4xl leading-none text-crimson sm:text-5xl">{t.reserved.script}</p>
        <h2 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
          {t.reserved.title}{" "}
          <span className="font-script text-[1.15em] font-normal text-crimson">{t.reserved.accent}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
          {t.reserved.body} {t.reserved.pointLead}{" "}
          <span className="contact-beep font-semibold text-crimson">{t.reserved.pointHighlight}</span>.
        </p>
        <a
          href={href}
          className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110"
        >
          {t.bookAppointment}
          <ArrowRightIcon />
        </a>
      </div>
    </section>
  );
}
