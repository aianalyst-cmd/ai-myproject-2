import type { Metadata } from "next";
import { GuideShell, RelatedTermsBox, TermRefLink } from "@/components/site/guide-shell";

export const metadata: Metadata = {
  title: "ビジネスパーソンのためのAI学習ロードマップ | 学習ガイド",
  description:
    "AIの基礎用語から実務活用・組織導入まで、ビジネスパーソンが効率よく学ぶための段階別ロードマップを解説します。",
};

const RELATED_TERMS = [
  { id: 23, title: "AI(人工知能)" },
  { id: 8, title: "生成AI（ジェネレーティブAI）" },
  { id: 4, title: "LLM (大規模言語モデル)" },
  { id: 5, title: "プロンプトエンジニアリング" },
  { id: 3, title: "RAG (検索拡張生成)" },
  { id: 12, title: "AIエージェント" },
] as const;

export default function AiRoadmapGuidePage() {
  return (
    <GuideShell
      title="ビジネスパーソンのためのAI学習ロードマップ"
      description="基礎理解 → 実務活用 → 組織導入の順で、迷わず学習を進められます"
    >
      <div className="space-y-8 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <section>
          <p>
            AIを学びたい気持ちはあるのに、「専門書が難しすぎる」「ツールが多すぎて何から触ればよいか分からない」という声は少なくありません。本ガイドは、技術者ではなくビジネスパーソン向けに、最短で実務に効く学習順を整理したものです。ゴールは、最新論文を読めることではなく、会議・企画・顧客対応の現場で
            <TermRefLink id={23}>AI(人工知能)</TermRefLink>
            の言葉を正しく使い、適切な判断ができることです。週に30分でも継続できれば十分です。完璧な理解より、現場で説明できる状態を優先しましょう。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            Step1：まず押さえる「地図になる用語」
          </h2>
          <p className="mb-3">
            最初の1〜2週間は、ツール操作より用語の地図づくりに時間を使いましょう。言葉の意味が曖昧なまま操作だけ進めると、うまくいかない原因を切り分けられず、学習が止まりやすくなります。特に次の用語は、後続の学習効率を大きく左右します。
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <TermRefLink id={8}>生成AI（ジェネレーティブAI）</TermRefLink>
              ：文章・画像などを新しく作る技術の総称。企画ドラフトや要約の土台になります。
            </li>
            <li>
              <TermRefLink id={4}>LLM (大規模言語モデル)</TermRefLink>
              ：生成AIの中核。ChatGPTなどの裏側で動く「文章理解・生成エンジン」です。
            </li>
            <li>
              <TermRefLink id={7}>ハルシネーション</TermRefLink>
              ：もっともらしい誤情報を出す現象。事実確認の必要性を理解する入口です。
            </li>
            <li>
              <TermRefLink id={21}>自然言語処理（NLP）</TermRefLink>
              ：人間の言葉を扱う技術領域。翻訳や感情分析の話が出たときの土台になります。
            </li>
          </ul>
          <p className="mt-3">
            具体例として、営業資料の下書きをAIに任せる場合でも、「生成は速いが、数字や競合情報は必ず人が確認する」と決められるだけで、学習と実務がつながります。この段階では、毎日1用語でも構いません。用語ページを開き、要約を声に出して説明できるかを確認してみてください。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            Step2：仕事に直結する「指示」と「社内知識」を学ぶ
          </h2>
          <p className="mb-3">
            基礎用語の次は、成果物の質を上げる技術に進みます。ここで重要なのが
            <TermRefLink id={5}>プロンプトエンジニアリング</TermRefLink>
            と
            <TermRefLink id={3}>RAG (検索拡張生成)</TermRefLink>
            です。前者は指示の設計力、後者は自社固有情報を回答に反映させる考え方です。どちらも「一般論のきれいな文章」から「実務で使える文章」へ引き上げる鍵になります。
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              プロンプト：役割・目的・制約・出力形式を明示すると、回答のばらつきが減ります。
            </li>
            <li>
              RAG：社内マニュアルや過去資料を参照させて回答させる方法。一般知識だけで答えるより、実務適合性が高まります。
            </li>
            <li>
              <TermRefLink id={13}>Copilot（コパイロット）</TermRefLink>
              ：Excelや会議ツールに組み込まれた補助型AI。日常業務での小さな成功体験を作りやすいです。
            </li>
            <li>
              <TermRefLink id={15}>音声認識・自動議事録</TermRefLink>
              ：会議後の共有を短縮する代表例。まずは要約テンプレを決めてから使うと定着しやすいです。
            </li>
          </ul>
          <p className="mt-3">
            例えば「議事録を要約して」ではなく、「参加者名・決定事項・未決事項・次アクションを箇条書きで」と指示するだけで、会議後の共有スピードは大きく変わります。まずは週3回、自分の定型業務に小さな改善を入れてみてください。うまくいった指示文はメモに残し、後からチーム共有できる形にしておくと、個人の工夫が組織資産になります。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            Step3：チーム導入と高度化（エージェント・分析）
          </h2>
          <p className="mb-3">
            個人の生産性向上が見えたら、次はチームや業務プロセスへの展開です。ここでは
            <TermRefLink id={12}>AIエージェント</TermRefLink>
            や
            <TermRefLink id={19}>機械学習（マシンラーニング）</TermRefLink>
            、
            <TermRefLink id={30}>AX（AIトランスフォーメーション）</TermRefLink>
            といった言葉が登場します。いきなり全社展開を目指すより、「1つの業務を半自動化し、効果を測る」方が失敗しにくいです。
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>まずは「人が確認する前提」の半自動化から始める（例：競合調査の下調べ）。</li>
            <li>データ分析は売上予測など、評価指標が明確なテーマから着手する。</li>
            <li>禁止ルールだけでなく、使える公式ツールを同時に用意してシャドー利用を減らす。</li>
            <li>成功事例は手順書化し、担当が変わっても再現できる状態にする。</li>
          </ul>
          <p className="mt-3">
            学習の最終チェックは「説明できるか」です。上司や同僚に、なぜそのAI施策を選んだのかを3分で話せる状態を目指しましょう。用語集で細部を補強しながら、このロードマップを何度でも往復してください。迷ったらStep1に戻り、言葉の定義を揃えることが、いちばん早い前進になります。
          </p>
        </section>

        <RelatedTermsBox terms={[...RELATED_TERMS]} />
      </div>
    </GuideShell>
  );
}
