"use client";

import Link from "next/link";
import { useMemo } from "react";
import { CATEGORIES, type CategoryFilter, type GlossaryTerm } from "@/types/glossary";

const TABS = [{ id: "all", label: "すべて" }, ...CATEGORIES.map((category) => ({ id: category, label: category }))] as const;

const FEATURED_KEYWORDS = ["生成AI", "RAG", "ハルシネーション", "プロンプト", "自律型エージェント"] as const;

type GlossaryFiltersProps = {
  terms: GlossaryTerm[];
  query: string;
  category: CategoryFilter;
  resultCount: number;
  onQueryChange: (value: string) => void;
  onCategoryChange: (category: CategoryFilter) => void;
};

function resolveFeaturedTerm(terms: GlossaryTerm[], keyword: string): GlossaryTerm | null {
  const normalized = keyword.toLowerCase();
  const matches = terms.filter((term) => term.title.toLowerCase().includes(normalized));
  if (matches.length === 0) return null;
  return matches.slice().sort((a, b) => a.title.length - b.title.length || a.id - b.id)[0] ?? null;
}

export function GlossaryFilters({
  terms,
  query,
  category,
  resultCount,
  onQueryChange,
  onCategoryChange,
}: GlossaryFiltersProps) {
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: terms.length };
    for (const name of CATEGORIES) {
      counts[name] = 0;
    }
    for (const term of terms) {
      counts[term.category] = (counts[term.category] ?? 0) + 1;
    }
    return counts;
  }, [terms]);

  const featuredTags = useMemo(
    () =>
      FEATURED_KEYWORDS.map((keyword) => {
        const term = resolveFeaturedTerm(terms, keyword);
        return term ? { keyword, term } : null;
      }).filter((item): item is { keyword: (typeof FEATURED_KEYWORDS)[number]; term: GlossaryTerm } => item != null),
    [terms],
  );

  return (
    <section className="mb-6">
      <div className="relative mb-3">
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="キーワードで検索 (例: RAG, らぐ, ラグ)..."
          className="w-full rounded-lg border-2 border-slate-200 bg-white py-3 pr-11 pl-4 text-base text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
        />
        {query ? (
          <button
            type="button"
            aria-label="検索をクリア"
            onClick={() => onQueryChange("")}
            className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-sm text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-100"
          >
            ×
          </button>
        ) : null}
      </div>

      <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">{resultCount}件表示中</p>

      {featuredTags.length > 0 ? (
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="self-center text-xs font-medium text-slate-400">定番・注目</span>
          {featuredTags.map(({ keyword, term }) => (
            <Link
              key={term.id}
              href={`/terms/${term.id}`}
              className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-600 transition-colors hover:border-blue-500 hover:bg-blue-500/20 dark:text-blue-300"
            >
              {keyword}
            </Link>
          ))}
        </div>
      ) : null}

      <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
        {TABS.map((tab) => {
          const active = category === tab.id;
          const count = categoryCounts[tab.id] ?? 0;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onCategoryChange(tab.id)}
              className={`rounded-full border px-4 py-1.5 text-sm whitespace-nowrap ${
                active
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50"
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>
    </section>
  );
}
