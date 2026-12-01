import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ReferenceLink } from "@/components/site/reference-link";
import { TermShareActions } from "@/components/site/term-share-actions";
import {
  fetchAdjacentTerms,
  fetchAllTermSummaries,
  fetchRelatedTermsByCategory,
  fetchTermById,
  type TermSummary,
} from "@/lib/terms-server";
import {
  SITE_BASE_URL,
  breadcrumbJsonLd,
  definedTermJsonLd,
  faqPageJsonLd,
  parseFaqPairs,
} from "@/lib/seo";

/** Supabase の追加・更新を再デプロイなしで反映（最大1時間） */
export const revalidate = 3600;

/** ビルド時に未生成の id でもオンデマンドでページ生成する */
export const dynamicParams = true;

type TermPageProps = {
  params: Promise<{ id: string }>;
};

function parseTermId(raw: string): number | null {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

function categoryHref(category: string): string {
  return `/?category=${encodeURIComponent(category)}`;
}

function termCanonicalPath(id: number): string {
  return `/terms/${id}`;
}

function formatArticleBody(body: string, formatBullets = false): string {
  let text = body.replace(/\\n/g, "\n");
  if (formatBullets) {
    text = text.replace(/([^\n])・/g, "$1\n・");
  }
  return text;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function linkifyTermTitles(
  text: string,
  terms: TermSummary[],
  excludeId: number,
): ReactNode[] {
  const candidates = terms
    .filter((item) => item.id !== excludeId && item.title.trim().length > 0)
    .slice()
    .sort((a, b) => b.title.length - a.title.length || a.id - b.id);

  if (candidates.length === 0) return [text];

  const titleToId = new Map<string, number>();
  for (const item of candidates) {
    if (!titleToId.has(item.title)) {
      titleToId.set(item.title, item.id);
    }
  }

  const pattern = [...titleToId.keys()].map(escapeRegExp).join("|");
  if (!pattern) return [text];

  const parts = text.split(new RegExp(`(${pattern})`, "g"));

  return parts.map((part, index) => {
    const matchedId = titleToId.get(part);
    if (matchedId == null) {
      return part;
    }

    return (
      <Link
        key={`${matchedId}-${index}`}
        href={`/terms/${matchedId}`}
        className="font-medium text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 dark:text-blue-400 dark:decoration-blue-700"
      >
        {part}
      </Link>
    );
  });
}

function ArticleSection({
  title,
  body,
  formatBullets = false,
  children,
}: {
  title: string;
  body?: string;
  formatBullets?: boolean;
  children?: ReactNode;
}) {
  const content = children ?? (body != null ? formatArticleBody(body, formatBullets) : null);

  return (
    <section className="border-t border-slate-100 pt-8 first:border-t-0 first:pt-0 dark:border-slate-700">
      <h2 className="mb-3 text-sm font-bold tracking-wide text-blue-500 uppercase">{title}</h2>
      <div className="whitespace-pre-wrap text-base leading-8 text-slate-700 dark:text-slate-200">
        {content}
      </div>
    </section>
  );
}

function SummaryHighlight({ summary }: { summary: string }) {
  return (
    <section className="rounded-[10px] border border-blue-200 bg-blue-50/80 p-5 dark:border-blue-500/30 dark:bg-blue-950/30">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded bg-blue-500 px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-white uppercase">
          5秒でわかる
        </span>
        <h2 className="text-sm font-bold tracking-wide text-blue-600 uppercase dark:text-blue-300">要約</h2>
      </div>
      <p className="text-lg leading-8 font-medium text-slate-800 dark:text-slate-100">
        {formatArticleBody(summary)}
      </p>
    </section>
  );
}

function UseCasesList({ body }: { body: string }) {
  const lines = formatArticleBody(body, true)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const bulletLines = lines.filter((line) => line.startsWith("・"));
  const otherLines = lines.filter((line) => !line.startsWith("・"));

  return (
    <section className="border-t border-slate-100 pt-8 dark:border-slate-700">
      <h2 className="mb-3 text-sm font-bold tracking-wide text-blue-500 uppercase">ビジネス活用シーン</h2>
      {otherLines.length > 0 ? (
        <div className="mb-4 whitespace-pre-wrap text-base leading-8 text-slate-700 dark:text-slate-200">
          {otherLines.join("\n")}
        </div>
      ) : null}
      {bulletLines.length > 0 ? (
        <ul className="space-y-3">
          {bulletLines.map((line, index) => (
            <li key={`${line}-${index}`} className="flex items-start gap-3 text-base leading-7 text-slate-700 dark:text-slate-200">
              <span
                aria-hidden="true"
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500"
              />
              <span>{line.replace(/^・\s*/, "")}</span>
            </li>
          ))}
        </ul>
      ) : otherLines.length === 0 ? (
        <div className="whitespace-pre-wrap text-base leading-8 text-slate-700 dark:text-slate-200">
          {formatArticleBody(body, true)}
        </div>
      ) : null}
    </section>
  );
}

export async function generateMetadata({ params }: TermPageProps): Promise<Metadata> {
  const id = parseTermId((await params).id);
  if (id == null) {
    return { title: "用語が見つかりません | 5秒でわかるビジネスAI用語集" };
  }

  try {
    const term = await fetchTermById(id);
    if (!term) {
      return { title: "用語が見つかりません | 5秒でわかるビジネスAI用語集" };
    }

    const title = `${term.title}とは？活用シーン・違いを解説 | 5秒でわかるビジネスAI用語集`;
    const url = `${SITE_BASE_URL}${termCanonicalPath(term.id)}`;

    return {
      title,
      description: term.summary,
      alternates: {
        canonical: url,
      },
      openGraph: {
        title,
        description: term.summary,
        url,
        siteName: "5秒でわかるビジネスAI用語集",
        type: "article",
      },
    };
  } catch {
    return { title: "5秒でわかるビジネスAI用語集" };
  }
}

export default async function TermDetailPage({ params }: TermPageProps) {
  const id = parseTermId((await params).id);
  if (id == null) notFound();

  let term;
  let adjacent: Awaited<ReturnType<typeof fetchAdjacentTerms>>;
  let termSummaries: TermSummary[] = [];
  let related: Awaited<ReturnType<typeof fetchRelatedTermsByCategory>> = [];

  try {
    [term, adjacent, termSummaries] = await Promise.all([
      fetchTermById(id),
      fetchAdjacentTerms(id),
      fetchAllTermSummaries(),
    ]);
    if (term) {
      related = await fetchRelatedTermsByCategory(term.category, term.id, 6);
    }
  } catch {
    notFound();
  }

  if (!term) notFound();

  const categoryLink = categoryHref(term.category);
  const termPath = termCanonicalPath(term.id);
  const faqPairs = term.faq ? parseFaqPairs(term.faq) : [];
  const breadcrumbLd = breadcrumbJsonLd([
    { name: "ホーム", path: "/" },
    { name: term.category, path: categoryLink },
    { name: term.title, path: termPath },
  ]);
  const faqLd = faqPairs.length > 0 ? faqPageJsonLd(faqPairs) : null;
  const definedTermLd = definedTermJsonLd(term);
  const comparisonContent = term.comparison
    ? linkifyTermTitles(formatArticleBody(term.comparison), termSummaries, term.id)
    : null;

  return (
    <div className="flex min-h-full flex-1 flex-col bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermLd) }}
      />

      <header className="bg-slate-900 py-8 text-center text-white shadow-md">
        <div className="mx-auto max-w-3xl px-4">
          <p className="mb-2 text-xs tracking-wide text-slate-300">
            <Link href="/" className="transition-colors hover:text-white">
              5秒でわかるビジネスAI用語集（Butterfly Effect App）
            </Link>
          </p>
          <p className="mb-3">
            <Link
              href={categoryLink}
              className="rounded bg-blue-500/20 px-2.5 py-1 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-500/30"
            >
              {term.category}
            </Link>
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{term.title}</h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <nav aria-label="パンくずリスト" className="mb-4 text-sm text-slate-500 dark:text-slate-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-blue-500">
                ホーム
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              &gt;
            </li>
            <li>
              <Link href={categoryLink} className="transition-colors hover:text-blue-500">
                {term.category}
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              &gt;
            </li>
            <li className="font-medium text-slate-700 dark:text-slate-200" aria-current="page">
              {term.title}
            </li>
          </ol>
        </nav>

        <article className="space-y-8 rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-8">
          <SummaryHighlight summary={term.summary} />

          <ArticleSection
            title="詳細解説"
            body={term.details || "詳細解説はまだ登録されていません。"}
          />

          {term.use_cases ? <UseCasesList body={term.use_cases} /> : null}

          {comparisonContent ? (
            <ArticleSection title="関連用語との違い">{comparisonContent}</ArticleSection>
          ) : null}

          {term.reference_url ? (
            <section className="border-t border-slate-100 pt-8 dark:border-slate-700">
              <h2 className="mb-3 text-sm font-bold tracking-wide text-blue-500 uppercase">
                参考・公式情報
              </h2>
              <ReferenceLink url={term.reference_url} title={term.reference_title} />
            </section>
          ) : null}

          {term.faq ? (
            <section className="border-t border-slate-100 pt-8 first:border-t-0 first:pt-0 dark:border-slate-700">
              <h2 className="mb-3 text-sm font-bold tracking-wide text-blue-500 uppercase">
                よくある質問
              </h2>
              <FaqAccordion faqText={term.faq} />
            </section>
          ) : null}

          <TermShareActions termId={term.id} title={term.title} summary={term.summary} />
        </article>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            ← トップページ（用語一覧）へ戻る
          </Link>
        </div>

        <nav aria-label="前後の用語" className="mt-8 grid gap-3 sm:grid-cols-2">
          {adjacent.prev ? (
            <Link
              href={`/terms/${adjacent.prev.id}`}
              className="rounded-[10px] border border-slate-200 bg-white p-4 transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
            >
              <span className="mb-1 block text-xs text-slate-400">← 前の用語</span>
              <span className="block font-bold text-slate-900 dark:text-blue-400">{adjacent.prev.title}</span>
              <span className="mt-1 block text-xs text-slate-500">{adjacent.prev.category}</span>
            </Link>
          ) : (
            <div className="rounded-[10px] border border-dashed border-slate-200 p-4 text-sm text-slate-400 dark:border-slate-700">
              前の用語はありません
            </div>
          )}

          {adjacent.next ? (
            <Link
              href={`/terms/${adjacent.next.id}`}
              className="rounded-[10px] border border-slate-200 bg-white p-4 text-right transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-800 sm:text-left"
            >
              <span className="mb-1 block text-xs text-slate-400">次の用語 →</span>
              <span className="block font-bold text-slate-900 dark:text-blue-400">{adjacent.next.title}</span>
              <span className="mt-1 block text-xs text-slate-500">{adjacent.next.category}</span>
            </Link>
          ) : (
            <div className="rounded-[10px] border border-dashed border-slate-200 p-4 text-right text-sm text-slate-400 dark:border-slate-700 sm:text-left">
              次の用語はありません
            </div>
          )}
        </nav>

        {related.length > 0 ? (
          <section aria-labelledby="related-terms-heading" className="mt-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2
                id="related-terms-heading"
                className="text-sm font-bold tracking-wide text-blue-500 uppercase"
              >
                同じカテゴリの他の用語
              </h2>
              <Link
                href={categoryLink}
                className="text-sm font-medium text-blue-500 transition-colors hover:text-blue-600 dark:text-blue-400"
              >
                一覧を見る →
              </Link>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/terms/${item.id}`}
                    className="block rounded-[10px] border border-slate-200 bg-white p-4 transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <span className="block font-bold text-slate-900 dark:text-blue-400">{item.title}</span>
                    <span className="mt-1 block text-xs text-slate-500">{item.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </div>
  );
}
