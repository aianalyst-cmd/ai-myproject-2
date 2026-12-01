import type { Metadata } from "next";
import Link from "next/link";
import { GuideTocAccordion, type GuideTocItem } from "@/components/GuideTocAccordion";
import { GuideShell } from "@/components/site/guide-shell";
import {
  INDEX_LINK_GUIDES,
  PRACTICE_GUIDES,
  guideAnchorId,
  guidePath,
} from "@/lib/guides";
import { linkifyTermTitles } from "@/lib/term-linkify";
import { fetchAllTermSummaries } from "@/lib/terms-server";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "学習ガイド | 5秒でわかるビジネスAI用語集",
  description:
    "ビジネスパーソン向けのオリジナルAI学習ガイド一覧。学習ロードマップ、プロンプト基礎、セキュリティルール、実践テクニック、導入リスク対策を実務目線で解説します。",
};

export default async function GuidesIndexPage() {
  const terms = await fetchAllTermSummaries();

  const tocItems: GuideTocItem[] = [
    ...INDEX_LINK_GUIDES.map((guide) => ({
      id: guideAnchorId(guide.slug),
      title: guide.title,
    })),
    ...PRACTICE_GUIDES.flatMap((article) => {
      const articleId = guideAnchorId(article.slug);
      return [
        { id: articleId, title: article.title },
        ...article.sections.map((section) => ({
          id: `${articleId}-${section.id}`,
          title: section.heading,
        })),
      ];
    }),
  ];

  return (
    <GuideShell
      title="学習ガイド"
      description="用語集だけでは届かない「使い方」と「学び方」を、オリジナル解説でまとめました"
      showGuidesIndexLink={false}
    >
      <div className="space-y-8 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <p>
          当サイトの学習ガイドは、忙しいビジネスパーソンが最短で実務に活かせるよう、用語の意味だけでなく「どの順番で学ぶか」「どう指示するか」「どこに気をつけるか」まで整理した解説です。気になるテーマから読み進め、記事内の用語リンクで理解を深めてください。
        </p>

        <GuideTocAccordion items={tocItems} />

        <section aria-labelledby="linked-guides-heading" className="space-y-4">
          <h2
            id="linked-guides-heading"
            className="text-sm font-bold tracking-wide text-blue-500 uppercase"
          >
            基本ガイド
          </h2>
          <ul className="space-y-4">
            {INDEX_LINK_GUIDES.map((guide) => (
              <li key={guide.slug} id={guideAnchorId(guide.slug)} className="scroll-mt-20">
                <Link
                  href={guidePath(guide.slug)}
                  className="block rounded-[10px] border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900/60"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-blue-400">{guide.title}</h3>
                    <span className="rounded bg-slate-200 px-2 py-0.5 text-[0.7rem] font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                      約{guide.readingMinutes}分
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{guide.description}</p>
                  <span className="mt-3 inline-block text-sm font-medium text-blue-600 dark:text-blue-400">
                    記事を読む →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {PRACTICE_GUIDES.map((article) => {
          const articleId = guideAnchorId(article.slug);

          return (
            <section
              key={article.slug}
              id={articleId}
              aria-labelledby={`${articleId}-heading`}
              className="scroll-mt-20 space-y-5 border-t border-slate-100 pt-8 dark:border-slate-700"
            >
              <div>
                <p className="mb-2 text-xs font-bold tracking-wide text-blue-500 uppercase">実践ガイド</p>
                <h2
                  id={`${articleId}-heading`}
                  className="text-xl font-bold text-slate-900 dark:text-blue-400"
                >
                  {article.title}
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{article.description}</p>
              </div>

              <p className="leading-8">{linkifyTermTitles(article.intro, terms)}</p>

              <div className="space-y-4">
                {article.sections.map((section) => (
                  <section
                    key={section.id}
                    id={`${articleId}-${section.id}`}
                    className="scroll-mt-20 rounded-[10px] border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-900/40"
                  >
                    <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
                      {linkifyTermTitles(section.heading, terms)}
                    </h3>
                    <p className="leading-8 text-slate-700 dark:text-slate-200">
                      {linkifyTermTitles(section.body, terms)}
                    </p>
                  </section>
                ))}
              </div>

              <p className="text-sm">
                <Link
                  href={guidePath(article.slug)}
                  className="font-medium text-blue-600 transition-colors hover:text-blue-500 dark:text-blue-400"
                >
                  この記事の個別ページを開く →
                </Link>
              </p>
            </section>
          );
        })}
      </div>
    </GuideShell>
  );
}
