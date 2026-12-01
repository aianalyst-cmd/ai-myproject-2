import type { Metadata } from "next";
import { GuideShell, RelatedTermsBox, TermRefLink } from "@/components/site/guide-shell";

export const metadata: Metadata = {
  title: "社内で守るべきAIセキュリティの基本ルール | 学習ガイド",
  description:
    "シャドーAIや情報漏洩、著作権・規制対応まで、ビジネス現場で安全に生成AIを使うための基本ルールを解説します。",
};

const RELATED_TERMS = [
  { id: 17, title: "シャドーAI" },
  { id: 56, title: "データプライバシー" },
  { id: 53, title: "プロンプトインジェクション" },
  { id: 54, title: "脱獄（ジェイルブレイク）" },
  { id: 55, title: "著作権侵害" },
  { id: 79, title: "責任あるAI" },
] as const;

export default function SecurityRulesGuidePage() {
  return (
    <GuideShell
      title="社内で守るべきAIセキュリティの基本ルール"
      description="便利さの裏にあるリスクを先に理解し、安心して使い続けられる運用をつくります"
    >
      <div className="space-y-8 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <section>
          <p>
            生成AIは生産性を大きく上げる一方で、情報管理を誤ると企業リスクにもなります。特に注意したいのが、会社の許可なく個人アカウントで業務利用する
            <TermRefLink id={17}>シャドーAI</TermRefLink>
            です。禁止だけでは現場は止まりません。むしろ「使いたいが公式ルートがない」状態が、見えない利用を増やします。本ガイドでは、ビジネスパーソンが今日から実践できるセキュリティの基本ルールを、具体例つきで整理します。安全と活用は対立ではなく、セットで設計するものです。まずはリスクを言葉にし、チームで同じ基準を持つことから始めましょう。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            ルール1：入れてはいけない情報を明確にする
          </h2>
          <p className="mb-3">
            最初に決めるべきは「入力禁止リスト」です。
            <TermRefLink id={56}>データプライバシー</TermRefLink>
            の観点では、次の情報は原則として外部の生成AIに渡さない運用が安全です。曖昧なまま「常識で判断して」と任せるより、禁止例を具体的に示す方が現場は動きやすいです。
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>個人情報（氏名、連絡先、顧客属性の生データなど）</li>
            <li>未公開の財務情報、契約条件、未発表の新商品情報</li>
            <li>認証情報、ソースコードの機密部分、社内限定の戦略資料</li>
            <li>取引先から秘密保持契約で預かった資料の原文</li>
          </ul>
          <p className="mt-3">
            具体例として、顧客メールを要約したい場合は、会社名・担当者名を仮名に置き換えてから投げる、という前処理だけでもリスクは下がります。「便利だからそのまま貼る」習慣を、チームで見直しましょう。迷ったら入力せず、情報システム部門や上長に確認するルールを先に共有しておくと安心です。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            ルール2：攻撃と誤用の入口を理解する
          </h2>
          <p className="mb-3">
            セキュリティは漏洩対策だけではありません。外部から巧妙な指示を埋め込まれる
            <TermRefLink id={53}>プロンプトインジェクション</TermRefLink>
            や、制限を回避しようとする
            <TermRefLink id={54}>脱獄（ジェイルブレイク）</TermRefLink>
            も実務で意識すべき概念です。社外文書をそのままAIに読ませる場面では、「その文書が何をさせようとしているか」まで疑う視点が必要です。
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>社外文書やWebページをAIに読ませる前に、出典と意図を確認する。</li>
            <li>社内ボットには「社外秘を外部送信しない」「権限外の操作をしない」制約を入れる。</li>
            <li>不審な指示や過度な権限要求があれば、ツール側のログと人の確認を併用する。</li>
            <li>重要な操作はAIに単独実行させず、承認ステップを挟む。</li>
          </ul>
          <p className="mt-3">
            また、
            <TermRefLink id={7}>ハルシネーション</TermRefLink>
            による誤情報をそのまま顧客へ返すことも、広義の品質・信用リスクです。重要な回答ほど、根拠確認のステップを業務フローに組み込んでください。便利さより、説明できるプロセスを優先する姿勢が、長期的な信頼につながります。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            ルール3：著作権・規制・責任ある利用をセットで運用する
          </h2>
          <p className="mb-3">
            生成物の利用では
            <TermRefLink id={55}>著作権侵害</TermRefLink>
            のリスクも無視できません。他社の文章や画像を模した出力を、権利確認なしで商用利用しないことが基本です。加えて、
            <TermRefLink id={81}>コンプライアンス（AI規制法）</TermRefLink>
            や
            <TermRefLink id={79}>責任あるAI</TermRefLink>
            、
            <TermRefLink id={52}>アライメント</TermRefLink>
            といった考え方を、現場ルールへ翻訳して共有しましょう。「使える／使えない」だけでなく、「誰が最終責任を持つか」を明記することが重要です。
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>利用可能な公式ツールと、禁止ツールを一覧化する。</li>
            <li>生成物の最終責任者（人）を業務ごとに決める。</li>
            <li>インシデント時の報告ルートを、利用開始前に周知する。</li>
            <li>四半期ごとにルールを見直し、現場の声で更新する。</li>
          </ul>
          <p className="mt-3">
            安全な利用環境を先に用意し、そのうえで活用事例を広げる。この順番を守ることで、AI活用は「危ない流行」ではなく、組織の継続的な競争力になります。迷ったときは、便利さより再現可能な安全運用を優先してください。ルールは現場を縛るためではなく、安心して挑戦できる土台をつくるためのものです。まずは部署内で禁止事項と推奨ツールを1枚にまとめ、全員が同じ基準で判断できる状態から始めましょう。
          </p>
        </section>

        <RelatedTermsBox terms={[...RELATED_TERMS]} />
      </div>
    </GuideShell>
  );
}
