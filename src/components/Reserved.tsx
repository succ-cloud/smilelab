"use client";

import { EdgeBloom } from "./EdgeBloom";
import { ArrowRightIcon } from "./icons";
import { useLocale } from "./language";

const WHATSAPP_NUMBER = "237653759110";

export function Reserved({ href = "/book" }: { href?: string }) {
  const { t } = useLocale();
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.reserved.whatsappText)}`;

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
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">{t.reserved.body}</p>
        <p className="contact-beep mx-auto mt-6 max-w-xl rounded-2xl bg-crimson px-5 py-4 text-base font-semibold leading-relaxed text-paper sm:text-lg">
          {t.reserved.point}
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="contact-beep mt-5 inline-flex flex-col items-center justify-center rounded-full border-2 border-crimson bg-white px-6 py-3 text-sm font-semibold text-crimson transition hover:bg-crimson hover:text-paper"
        >
          {t.reserved.whatsapp}
          <span className="mt-0.5 text-base tracking-wide">{t.schedule.phone}</span>
        </a>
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
