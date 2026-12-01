import Link from "next/link";
import type { PracticeGuideArticle } from "@/lib/guides";
import { linkifyTermTitles } from "@/lib/term-linkify";
import type { TermSummary } from "@/lib/terms-server";
import { GuideShell } from "@/components/site/guide-shell";

type PracticeGuideArticleViewProps = {
  article: PracticeGuideArticle;
  terms: TermSummary[];
};

export function PracticeGuideArticleView({ article, terms }: PracticeGuideArticleViewProps) {
  return (
    <GuideShell title={article.title} description={article.description}>
      <div className="space-y-8 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <nav
          aria-label="この記事の目次"
          className="rounded-[10px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-900/50"
        >
          <p className="mb-2 text-xs font-bold tracking-wide text-blue-500 uppercase">目次</p>
          <ol className="space-y-2">
            {article.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-500 dark:text-slate-200 dark:hover:text-blue-400"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <section>
          <p className="leading-8">{linkifyTermTitles(article.intro, terms)}</p>
        </section>

        <div className="space-y-4">
          {article.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-[10px] border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-900/40"
            >
              <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
                {linkifyTermTitles(section.heading, terms)}
              </h2>
              <p className="leading-8 text-slate-700 dark:text-slate-200">
                {linkifyTermTitles(section.body, terms)}
              </p>
            </section>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/guides"
            className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-500 dark:text-blue-400"
          >
            ← 学習ガイド一覧の目次へ戻る
          </Link>
        </div>
      </div>
    </GuideShell>
  );
}
