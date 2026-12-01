import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/site/guide-shell";
import { GUIDES, guidePath } from "@/lib/guides";

export const metadata: Metadata = {
  title: "学習ガイド | 5秒でわかるビジネスAI用語集",
  description:
    "ビジネスパーソン向けのオリジナルAI学習ガイド一覧。学習ロードマップ、プロンプト基礎、セキュリティルールを実務目線で解説します。",
};

export default function GuidesIndexPage() {
  return (
    <GuideShell
      title="学習ガイド"
      description="用語集だけでは届かない「使い方」と「学び方」を、オリジナル解説でまとめました"
    >
      <div className="space-y-6 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <p>
          当サイトの学習ガイドは、忙しいビジネスパーソンが最短で実務に活かせるよう、用語の意味だけでなく「どの順番で学ぶか」「どう指示するか」「どこに気をつけるか」まで整理した解説です。気になるテーマから読み進め、記事内の用語リンクで理解を深めてください。
        </p>

        <ul className="space-y-4">
          {GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={guidePath(guide.slug)}
                className="block rounded-[10px] border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900/60"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 dark:text-blue-400">{guide.title}</h2>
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
      </div>
    </GuideShell>
  );
}
