import Link from "next/link";

type GuideShellProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  showGuidesIndexLink?: boolean;
};

export function GuideShell({
  title,
  description,
  children,
  showGuidesIndexLink = true,
}: GuideShellProps) {
  return (
    <div className="flex min-h-full flex-1 flex-col scroll-smooth bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-50">
      <header className="bg-slate-900 py-8 text-center text-white shadow-md">
        <div className="mx-auto max-w-3xl px-4">
          <p className="mb-2 text-xs tracking-wide text-slate-300">
            5秒でわかるビジネスAI用語集（Butterfly Effect App）
          </p>
          <p className="mb-3">
            <Link
              href="/guides"
              className="rounded bg-blue-500/20 px-2.5 py-1 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-500/30"
            >
              学習ガイド
            </Link>
          </p>
          <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
          {description ? <p className="mt-2 text-sm text-slate-300">{description}</p> : null}
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <article className="rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-8">
          {children}
        </article>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {showGuidesIndexLink ? (
            <Link
              href="/guides"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              ← 学習ガイド一覧へ
            </Link>
          ) : null}
          <Link
            href="/"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            トップページ（用語一覧）へ
          </Link>
        </div>
      </main>
    </div>
  );
}

type TermRefLinkProps = {
  id: number;
  children: React.ReactNode;
};

export function TermRefLink({ id, children }: TermRefLinkProps) {
  return (
    <Link
      href={`/terms/${id}`}
      className="font-medium text-blue-600 underline underline-offset-2 transition-colors hover:text-blue-500 dark:text-blue-400"
    >
      {children}
    </Link>
  );
}

type RelatedTerm = {
  id: number;
  title: string;
};

export function RelatedTermsBox({ terms }: { terms: RelatedTerm[] }) {
  return (
    <aside className="mt-10 rounded-[10px] border border-blue-200/70 bg-blue-50/70 p-5 dark:border-blue-500/30 dark:bg-blue-950/30">
      <h2 className="mb-3 text-sm font-bold tracking-wide text-blue-600 uppercase dark:text-blue-300">
        関連する用語ページ
      </h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {terms.map((term) => (
          <li key={term.id}>
            <Link
              href={`/terms/${term.id}`}
              className="block rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {term.title}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
