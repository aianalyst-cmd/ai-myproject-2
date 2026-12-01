"use client";

import { useId, useState } from "react";

export type GuideTocItem = {
  id: string;
  title: string;
};

type GuideTocAccordionProps = {
  items: GuideTocItem[];
};

export function GuideTocAccordion({ items }: GuideTocAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();

  function goToSection(sectionId: string) {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsOpen(false);
  }

  return (
    <div className="overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50/80 dark:border-slate-700 dark:bg-slate-900/50">
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((value) => !value)}
        className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
      >
        <span className="min-w-0 flex-1 text-sm font-bold text-slate-800 dark:text-slate-100">
          📑 目次（全{items.length}項目）
        </span>
        <span
          aria-hidden="true"
          className={`shrink-0 text-sm text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label="学習ガイド目次" className="border-t border-slate-200 px-4 pt-3 pb-4 dark:border-slate-700">
            <ol className="space-y-2">
              {items.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.id)}
                    className="w-full rounded-lg px-2 py-1.5 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-blue-500/10 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
                  >
                    {index + 1}. {item.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </div>
  );
}
