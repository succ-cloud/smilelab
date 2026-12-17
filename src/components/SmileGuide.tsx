"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon } from "./icons";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { useLocale } from "./language";
import { guideCopy, type GuideCopy } from "@/lib/guide-copy";
import { messages } from "@/lib/i18n";

type GoalId = GuideCopy["goals"][number]["id"];
type CheckId = GuideCopy["checks"][number]["id"];
type CareId = GuideCopy["care"][number]["id"];

function Choice({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`rounded-2xl border px-4 py-3 text-left text-sm leading-relaxed transition duration-200 ${pressed ? "border-crimson bg-crimson text-paper" : "border-ink/10 bg-paper text-ink hover:border-crimson"}`}
    >
      {children}
    </button>
  );
}

export function SmileGuide() {
  const { locale } = useLocale();
  const copy = guideCopy[locale];
  const [goal, setGoal] = useState<GoalId | "">("");
  const [checks, setChecks] = useState<CheckId[]>([]);
  const [care, setCare] = useState<CareId | "">("");
  const [questions, setQuestions] = useState<string[] | null>(null);
  const [hint, setHint] = useState("");

  useEffect(() => {
    document.documentElement.dataset.keepTitle = "true";
    document.title = copy.metaTitle;
    return () => {
      delete document.documentElement.dataset.keepTitle;
      document.title = messages[locale].metaTitle;
    };
  }, [copy.metaTitle, locale]);

  useEffect(() => {
    setGoal("");
    setChecks([]);
    setCare("");
    setQuestions(null);
    setHint("");
  }, [locale]);

  function toggleCheck(id: CheckId) {
    setQuestions(null);
    setChecks((current) => {
      if (id === "none") return current.includes("none") ? [] : ["none"];
      const withoutNone = current.filter((item) => item !== "none");
      return withoutNone.includes(id) ? withoutNone.filter((item) => item !== id) : [...withoutNone, id];
    });
  }

  function showQuestions() {
    if (!goal || !care) {
      setQuestions(null);
      setHint(copy.quizNeed);
      return;
    }
    const next = [copy.asks[goal]];
    for (const id of checks) {
      if (id !== "none") next.push(copy.asks[id]);
    }
    if (care === "unsure") next.push(copy.asks.care);
    next.push(copy.asks.always);
    setHint("");
    setQuestions(next);
  }

  return (
    <>
      <Header />
      <main className="bg-paper text-ink">
        <section className="bg-ink px-4 pb-16 pt-28 text-paper sm:px-6 sm:pb-20 sm:pt-36">
          <div className="rise mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-flare sm:text-xs">{copy.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{copy.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/80 sm:text-xl">{copy.promise}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/65">{copy.disclaimer}</p>
            <a
              href="/book"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110"
            >
              {copy.book}
              <ArrowRightIcon />
            </a>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto grid max-w-3xl gap-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.28em] text-crimson">{copy.veneersEyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.veneersTitle}</h2>
              <p className="mt-4 text-base leading-relaxed text-ink/75">{copy.veneersLead}</p>
              <ul className="mt-4 grid gap-3">
                {copy.veneersSuit.map((item) => (
                  <li key={item} className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">{copy.veneersFirstTitle}</h3>
              <ul className="mt-4 grid gap-3">
                {copy.veneersFirst.map((item) => (
                  <li key={item} className="border-l-2 border-crimson pl-4 text-sm leading-relaxed text-ink/80">
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/services/composite-veneers" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-crimson">
                {copy.veneersLink}
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-crimson">{copy.whiteEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.whiteTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-ink/75">{copy.whiteLead}</p>
            <h3 className="mt-8 text-xl font-semibold">{copy.whiteWaitTitle}</h3>
            <ul className="mt-4 grid gap-3">
              {copy.whiteWait.map((item) => (
                <li key={item} className="border-l-2 border-crimson pl-4 text-sm leading-relaxed text-ink/80">
                  {item}
                </li>
              ))}
            </ul>
            <a href="/services/teeth-whitening" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-crimson">
              {copy.whiteLink}
              <ArrowRightIcon />
            </a>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-crimson">{copy.compareEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.compareTitle}</h2>
            <div className="mt-6 overflow-x-auto rounded-[28px] border border-ink/10 bg-white">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <caption className="sr-only">{copy.compareCaption}</caption>
                <thead>
                  <tr className="border-b border-ink/10">
                    <th className="px-4 py-4 font-medium text-ink/45" scope="col" />
                    <th className="px-4 py-4 font-semibold" scope="col">
                      <a href="/services/teeth-whitening" className="text-crimson">
                        {copy.columns[0]}
                      </a>
                    </th>
                    <th className="px-4 py-4 font-semibold" scope="col">
                      <a href="/services/composite-veneers" className="text-crimson">
                        {copy.columns[1]}
                      </a>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {copy.rows.map((row) => (
                    <tr key={row.label} className="border-b border-ink/10 last:border-0">
                      <th className="px-4 py-4 font-semibold" scope="row">
                        {row.label}
                      </th>
                      <td className="px-4 py-4 leading-relaxed text-ink/75">{row.whitening}</td>
                      <td className="px-4 py-4 leading-relaxed text-ink/75">{row.veneers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-10 text-xl font-semibold">{copy.researchTitle}</h3>
            <div className="mt-4 grid gap-4">
              {copy.research.map((item) => (
                <p key={item} className="text-sm leading-relaxed text-ink/75">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-crimson">{copy.quizEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.quizTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-ink/75">{copy.quizLead}</p>
            <form
              className="mt-8 grid gap-8"
              onSubmit={(event) => {
                event.preventDefault();
                showQuestions();
              }}
            >
              <fieldset className="grid gap-3">
                <legend className="mb-3 text-base font-semibold">{copy.goalLegend}</legend>
                {copy.goals.map((item) => (
                  <Choice
                    key={item.id}
                    pressed={goal === item.id}
                    onClick={() => {
                      setGoal(item.id);
                      setQuestions(null);
                    }}
                  >
                    {item.label}
                  </Choice>
                ))}
              </fieldset>
              <fieldset className="grid gap-3">
                <legend className="mb-3 text-base font-semibold">{copy.checkLegend}</legend>
                {copy.checks.map((item) => (
                  <Choice key={item.id} pressed={checks.includes(item.id)} onClick={() => toggleCheck(item.id)}>
                    {item.label}
                  </Choice>
                ))}
              </fieldset>
              <fieldset className="grid gap-3">
                <legend className="mb-3 text-base font-semibold">{copy.careLegend}</legend>
                {copy.care.map((item) => (
                  <Choice
                    key={item.id}
                    pressed={care === item.id}
                    onClick={() => {
                      setCare(item.id);
                      setQuestions(null);
                    }}
                  >
                    {item.label}
                  </Choice>
                ))}
              </fieldset>
              <button type="submit" className="inline-flex h-12 items-center justify-center rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110">
                {copy.quizSubmit}
              </button>
            </form>
            {hint ? <p className="mt-4 text-sm font-medium text-crimson">{hint}</p> : null}
            {questions ? (
              <div className="mt-6 rounded-[28px] border border-ink/10 bg-paper p-5" role="status">
                <h3 className="text-xl font-semibold">{copy.resultTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{copy.resultLead}</p>
                <ol className="mt-4 grid list-decimal gap-3 pl-5 text-sm leading-relaxed">
                  {questions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            ) : null}
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-crimson">{copy.adviceEyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.adviceTitle}</h2>
            <ol className="mt-6 grid gap-3">
              {copy.advice.map((item, index) => (
                <li key={item} className="flex gap-4 rounded-2xl bg-white px-4 py-4 text-sm leading-relaxed">
                  <span className="font-semibold text-crimson">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 pb-4 sm:px-6">
          <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 rounded-[28px] border border-ink/10 bg-white px-5 py-8 sm:px-8">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-crimson">{copy.downloadEyebrow}</p>
            <h2 className="text-3xl font-semibold tracking-tight">{copy.downloadTitle}</h2>
            <p className="max-w-xl text-sm leading-relaxed text-ink/70">{copy.downloadBody}</p>
            <a
              href="/veneers-whitening-guide.pdf"
              download
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 px-6 text-sm font-semibold text-ink transition hover:border-crimson hover:text-crimson"
            >
              {copy.download}
            </a>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl rounded-[32px] bg-ink px-6 py-10 text-paper sm:px-10">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{copy.ctaTitle}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/75">{copy.ctaBody}</p>
            <a
              href="/book"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110"
            >
              {copy.book}
              <ArrowRightIcon />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
