import type { Metadata } from "next";
import Link from "next/link";
import { StaticPageShell } from "@/components/site/static-page-shell";
import { formatLastUpdatedJa } from "@/lib/site-date";

export const metadata: Metadata = {
  title: "運営者情報・免責事項 | 5秒でわかるビジネスAI用語集",
  description:
    "5秒でわかるビジネスAI用語集（Butterfly Effect App）の運営目的、編集方針、著作権、免責事項についてご案内します。",
};

export default function AboutPage() {
  return (
    <StaticPageShell
      title="運営者情報・免責事項"
      description="サイトの目的とご利用にあたっての注意事項"
    >
      <div className="space-y-6 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">サイト名</h2>
          <p>5秒でわかるビジネスAI用語集（Butterfly Effect App）</p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">運営目的</h2>
          <p>
            当サイトは、ビジネスパーソンが実務で必要となるAI関連用語を、短時間で正確に理解できるよう解説することを目的としています。専門用語のハードルを下げ、学習・業務・意思決定の効率化に役立つWebメディアを目指しています。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">開発背景</h2>
          <p>
            当サイトは、プログラミングを学ぶ大学生が個人開発として運営する学習メディアです。開発者自身がAIを学ぶ過程で、「専門用語が難しすぎて、実際にどう使うのかイメージできない」と感じた経験を出発点にしています。専門家を装うのではなく、学習者目線の分かりやすさを大切にしながら、用語の本質を短時間で掴める解説を目指しています。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">
            情報の正確性と検証ルール（編集方針）
          </h2>
          <p>
          当サイトでは、各AI企業の公式ドキュメント（OpenAI、Anthropic、Google、Meta等）や公的機関（経済産業省・総務省・IPAなど）の一次情報を参照することを基本方針とし、プログラミングを学ぶ開発者自身の学習・実務視点から、ビジネスパーソンが短時間で本質を掴める言葉へ整理して解説しています。また、AI技術や関連サービスは日々急速にアップデートされるため、公開後も定期的な内容の見直し・事実確認を行い、最新動向に合わせた継続的な修正・改善に取り組んでいます。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">運営者</h2>
          <p>
            運営：Butterfly Effect App
            <br />
            お問い合わせ：当サイトの
            <Link href="/contact" className="text-blue-500 underline underline-offset-2">
              お問い合わせフォーム
            </Link>
            よりご連絡ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">開発者リンク</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              X（旧Twitter）：
              <a
                href="https://x.com/b_effect_app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline underline-offset-2"
              >
                https://x.com/b_effect_app
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">著作権について</h2>
          <p>
            当サイトに掲載されている文章・構成・デザイン・ロゴ等のコンテンツに関する著作権は、特記なき限り当サイトまたは正当な権利者に帰属します。私的利用の範囲を超える複製、転載、改変、商用利用等は、事前の許可なく行うことはできません。引用する場合は、出典として当サイト名および該当ページのURLを明示してください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">免責事項</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              当サイトの情報は一般的な解説・学習支援を目的としており、特定の製品・サービス・投資・法的助言等を推奨するものではありません。
            </li>
            <li>
              AI技術や関連サービスは急速に変化するため、掲載内容の正確性・最新性・完全性を保証するものではありません。重要な判断を行う際は、公式ドキュメント等の一次情報をご確認ください。
            </li>
            <li>
              当サイトの利用、または掲載情報に基づいて生じた損害・不利益について、当サイトおよび運営者は一切の責任を負いません。
            </li>
            <li>
              当サイトから外部サイトへリンクしている場合、リンク先の内容・安全性・プライバシー方針について当サイトは責任を負いません。
            </li>
            <li>
              予告なくコンテンツの追加・修正・削除、またはサービスの停止・終了を行うことがあります。
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-slate-900 dark:text-blue-400">修正リクエストについて</h2>
          <p>
            誤字脱字や、公式情報の更新に伴う修正のご指摘は歓迎しています。該当箇所が分かる範囲で、
            <Link href="/contact" className="text-blue-500 underline underline-offset-2">
              お問い合わせフォーム
            </Link>
            よりご連絡ください。内容を確認のうえ、必要に応じて反映します。
          </p>
        </section>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          最終更新日：{formatLastUpdatedJa()}
        </p>
      </div>
    </StaticPageShell>
  );
}
