"use client";

import Link from "next/link";
import type { GlossaryTerm } from "@/types/glossary";

type HomeInsightBarProps = {
  percent: number;
  total: number;
  readCount: number;
  message: string;
  dailyTerm: GlossaryTerm | null;
  onShareProgress: () => void;
  onShareTerm: (id: number) => void;
};

export function HomeInsightBar({
  percent,
  total,
  readCount,
  message,
  dailyTerm,
  onShareProgress,
  onShareTerm,
}: HomeInsightBarProps) {
  return (
    <section className="mb-4 grid gap-3 sm:grid-cols-2">
      <div className="rounded-[10px] border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              学習理解度
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-50">
              {percent}%（{readCount}/{total}語）
            </p>
          </div>
          <button
            type="button"
            onClick={onShareProgress}
            className="shrink-0 rounded-full bg-black px-2.5 py-1 text-[0.65rem] font-bold text-white hover:opacity-80"
          >
            𝕏 シェア
          </button>
        </div>
        <div className="mb-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <div className="h-full bg-emerald-500 transition-[width] duration-500" style={{ width: `${percent}%` }} />
        </div>
        <p className="line-clamp-1 text-xs text-slate-500 dark:text-slate-400">{message}</p>
      </div>

      <div className="rounded-[10px] border border-blue-500/40 bg-sky-50 p-3.5 dark:border-blue-500/40 dark:bg-blue-500/10">
        {dailyTerm ? (
          <>
            <div className="mb-1.5 flex items-start justify-between gap-2">
              <p className="text-xs font-bold text-blue-500">✨ 本日の厳選AI用語</p>
              <button
                type="button"
                onClick={() => onShareTerm(dailyTerm.id)}
                className="shrink-0 rounded-full bg-black/90 px-2.5 py-1 text-[0.65rem] font-bold text-white hover:opacity-80"
              >
                𝕏 シェア
              </button>
            </div>
            <Link
              href={`/terms/${dailyTerm.id}`}
              className="block text-sm font-bold text-slate-900 transition-colors hover:text-blue-600 dark:text-slate-50 dark:hover:text-blue-300"
            >
              {dailyTerm.title}
            </Link>
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
              {dailyTerm.summary}
            </p>
          </>
        ) : (
          <p className="text-sm text-slate-500">本日の厳選用語を準備中です。</p>
        )}
      </div>
    </section>
  );
}
