import type { Metadata } from "next";
import { GuideShell, RelatedTermsBox, TermRefLink } from "@/components/site/guide-shell";

export const metadata: Metadata = {
  title: "仕事で使えるプロンプト基礎 | 学習ガイド",
  description:
    "役割指定・制約・具体例の入れ方など、ビジネス現場で再現性の高いプロンプトを書くための基礎と実践例を解説します。",
};

const RELATED_TERMS = [
  { id: 31, title: "プロンプト" },
  { id: 5, title: "プロンプトエンジニアリング" },
  { id: 39, title: "システムプロンプト" },
  { id: 42, title: "ペルソナ" },
  { id: 41, title: "CoT（Chain-of-Thought：思考の連鎖）" },
  { id: 84, title: "プロンプトテンプレート" },
] as const;

export default function PromptBasicsGuidePage() {
  return (
    <GuideShell
      title="仕事で使えるプロンプト基礎"
      description="きれいな文章より、再現できる指示設計がビジネスでは価値になります"
    >
      <div className="space-y-8 text-sm leading-7 text-slate-700 dark:text-slate-200">
        <section>
          <p>
            生成AIの成果は、モデル性能だけでなく指示の質で大きく変わります。
            <TermRefLink id={31}>プロンプト</TermRefLink>
            とは、AIへの指示文そのもの。
            <TermRefLink id={5}>プロンプトエンジニアリング</TermRefLink>
            は、その指示を業務で安定して使える形に整える技術です。「一回うまくいった」だけでは不十分で、同じ品質を何度でも出せることが実務価値になります。本ガイドでは、特別な専門知識がなくても今日から使える、ビジネス向けの基本型を解説します。まずは自分の定型業務を1つ選び、指示文を改善前後で見比べるのがいちばんの近道です。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            基本の型：役割・目的・制約・出力形式
          </h2>
          <p className="mb-3">
            まず覚えるのは、次の4点を必ず書くことです。これが揃うだけで、回答のばらつきはかなり減ります。逆に「いい感じにまとめて」だけでは、AIは一般論を返すしかありません。
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>役割：誰として答えてほしいか（例：営業企画の担当者）</li>
            <li>目的：何を達成したいか（例：新規提案のたたき台を作る）</li>
            <li>制約：やってはいけないこと・守る条件（文字数、トーン、禁止事項）</li>
            <li>出力形式：箇条書き、表、見出し付きなど、受け取りやすい形</li>
          </ul>
          <p className="mt-3">
            具体例：「あなたはBtoB営業の企画担当です。中小製造業向けに、生成AI導入の提案骨子を800字以内で作成してください。専門用語は最小限にし、見出し付きで出力してください。」のように書くと、レビューしやすい成果物が返りやすくなります。最初は長く感じても、型があると修正が速いです。うまくいかないときは、目的か制約のどちらかが足りないことが多いので、そこから見直してください。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            精度を上げる3つのテクニック
          </h2>
          <ul className="mb-3 list-disc space-y-2 pl-5">
            <li>
              <TermRefLink id={42}>ペルソナ</TermRefLink>
              ：読み手や話し手の立場を指定する。「経営層向け」「現場リーダー向け」で語彙と重点が変わります。
            </li>
            <li>
              <TermRefLink id={40}>フューショットプロンプティング</TermRefLink>
              ：良い例を1〜3個見せる。社内の文体や品質基準を伝えたいときに有効です。
            </li>
            <li>
              <TermRefLink id={41}>CoT（Chain-of-Thought：思考の連鎖）</TermRefLink>
              ：段階的に考えさせる。「結論の前に検討観点を整理してから答えて」と指示すると、飛躍が減ります。
            </li>
          </ul>
          <p>
            加えて、
            <TermRefLink id={39}>システムプロンプト</TermRefLink>
            や
            <TermRefLink id={84}>プロンプトテンプレート</TermRefLink>
            をチームで共有すると、属人化を防げます。毎回ゼロから考えるより、定型業務はテンプレ化しましょう。
            <TermRefLink id={85}>ゼロショットプロンプティング</TermRefLink>
            も便利ですが、品質が重要な業務ほど具体例付きの方が安定します。また、
            <TermRefLink id={32}>ゴールシークプロンプト</TermRefLink>
            のように目標から逆算して指示を組む方法も、企画や改善提案で使いやすいです。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-blue-400">
            実務で失敗しにくい使い方
          </h2>
          <p className="mb-3">
            プロンプトは「一発正解」を狙うより、対話で磨く前提が安全です。特に
            <TermRefLink id={43}>コンテキスト</TermRefLink>
            （前提情報）が不足していると、AIはそれらしい一般論で埋めがちです。必要な背景を短く渡すだけで精度は上がります。また
            <TermRefLink id={7}>ハルシネーション</TermRefLink>
            を前提に、数字・固有名詞・法規関連は必ず一次情報で確認してください。
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>長い依頼は分割する（情報整理 → 下書き → 推敲）。</li>
            <li>「わからない場合はわからないと書く」制約を入れる。</li>
            <li>最終成果物は人が責任を持つ運用にする。</li>
            <li>うまくいった指示はテンプレ化し、週次で改善する。</li>
            <li>重要な数字や固有名詞は、出力後に必ず一次情報と照合する。</li>
          </ul>
          <p className="mt-3">
            明日から試すなら、メール返信・議事録要約・提案骨子の3つをテンプレ化するのがおすすめです。小さく始めて、うまくいった指示だけをチーム資産にしていきましょう。プロンプトは才能ではなく、業務設計の一部です。型を持ち、改善を残す習慣が、いちばんの差別化になります。最初の1週間は「完璧な指示」を目指さず、「前回より確認コストが減ったか」だけを指標にすると続けやすいです。用語集の関連ページもあわせて読み、チーム内で言葉の定義を揃えてから共有してください。短い改善の積み重ねが、業務品質を底上げします。
          </p>
        </section>

        <RelatedTermsBox terms={[...RELATED_TERMS]} />
      </div>
    </GuideShell>
  );
}
