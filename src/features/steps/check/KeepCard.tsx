"use client";

import Link from "next/link";
import { useLayoutEffect } from "react";
import { quizText } from "@/content/quiz";

/** On <html> while the card is shown; the print block in globals.css keys on it. */
const PRINT_CLASS = "print-card";

/**
 * The lesson on one card, for the grill. "Print this card" prints only `.keep-card`, black on white, on
 * one page (the print block at the end of globals.css); the buttons sit outside it so they never print.
 */
export function KeepCard({ onStartOver }: { onStartOver: () => void }) {
  const t = quizText.card;
  // Print rules apply only while the card is on screen. An effect, because leaving this step hides it
  // without removing it from the DOM: the cleanup runs on hide, so other pages print normally.
  useLayoutEffect(() => {
    document.documentElement.classList.add(PRINT_CLASS);
    return () => document.documentElement.classList.remove(PRINT_CLASS);
  }, []);
  return (
    <section aria-labelledby="card-title" className="min-w-0">
      <div className="keep-card paper toner-shadow p-5 sm:p-7">
        <p className="text-xs font-extrabold tracking-wide uppercase">{t.kicker}</p>
        <h2 id="card-title" className="font-display mt-1 text-4xl leading-[0.95] text-balance uppercase sm:text-5xl">
          {t.title}
        </h2>
        <p className="mt-2 text-lg leading-snug font-extrabold">{t.sub}</p>
        <div className="keep-card-cuts mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-3 lg:gap-0">
          {t.rows.map((row, i) => (
            <div key={row.cut} className={`border-ink border-t-3 pt-3 lg:px-5 ${i ? "lg:border-l-3" : "lg:pl-0"} ${i === t.rows.length - 1 ? "lg:pr-0" : ""}`}>
              <h3 className="font-display text-2xl uppercase">{row.cut}</h3>
              <dl className="mt-1 grid gap-2">
                {(["pit", "pull", "done"] as const).map((k) => (
                  <div key={k}>
                    <dt className="text-xs font-extrabold tracking-wide uppercase">{t.columns[k]}</dt>
                    <dd className={k === "pull" ? "text-lg leading-snug font-extrabold" : "leading-snug"}>{row[k]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="border-ink mt-5 border-t-3 pt-3 text-sm">{t.safe}</p>
        <p className="mt-5 flex items-end gap-3">
          <span className="font-display text-xl uppercase">{t.next}</span>
          <span className="border-ink flex-1 border-b-3 pb-0.5 text-right text-xs font-bold">{t.nextHint}</span>
        </p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <button type="button" onClick={() => window.print()} className="bg-ink text-flyer font-display min-h-14 px-6 text-2xl tracking-wide uppercase">
          {t.print}
        </button>
        <Link href="/learn/ribs" prefetch className="border-ink inline-flex min-h-14 items-center border-4 px-4 font-extrabold">
          {t.again}
        </Link>
        <button type="button" onClick={onStartOver} className="min-h-12 px-2 font-extrabold underline underline-offset-4">
          {t.startOver}
        </button>
      </div>
    </section>
  );
}
