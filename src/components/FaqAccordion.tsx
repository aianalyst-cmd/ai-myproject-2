"use client";

import { useMemo, useState } from "react";
import { parseFaqPairs } from "@/lib/seo";

type FaqAccordionProps = {
  faqText: string;
};

export function FaqAccordion({ faqText }: FaqAccordionProps) {
  const pairs = useMemo(() => parseFaqPairs(faqText), [faqText]);
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(() => new Set());

  if (pairs.length === 0) {
    const fallback = faqText.replace(/\\n/g, "\n");
    return (
      <div className="whitespace-pre-wrap text-base leading-8 text-slate-700 dark:text-slate-200">
        {fallback}
      </div>
    );
  }

  function toggle(index: number) {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <ul className="space-y-3">
      {pairs.map((pair, index) => {
        const isOpen = openIndexes.has(index);
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <li
            key={`${pair.question}-${index}`}
            className="overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50/50 dark:border-slate-700 dark:bg-slate-900/40"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(index)}
              className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-slate-100/70 dark:hover:bg-slate-800/50"
            >
              <span className="mt-0.5 shrink-0 rounded bg-blue-500/15 px-2 py-0.5 text-xs font-bold text-blue-600 dark:text-blue-400">
                Q.
              </span>
              <span className="min-w-0 flex-1 text-base font-medium leading-7 text-slate-800 dark:text-slate-100">
                {pair.question}
              </span>
              <span
                aria-hidden="true"
                className={`mt-1 shrink-0 text-sm text-slate-400 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="border-t border-slate-200 px-4 pt-3 pb-4 dark:border-slate-700"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 rounded bg-slate-200/80 px-2 py-0.5 text-xs font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                    A.
                  </span>
                  <div className="min-w-0 flex-1 whitespace-pre-wrap text-base leading-7 text-slate-700 dark:text-slate-200">
                    {pair.answer}
                  </div>
                </div>
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
