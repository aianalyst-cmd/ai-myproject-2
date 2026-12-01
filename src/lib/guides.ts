export type GuideSummary = {
  slug:
    | "ai-roadmap"
    | "prompt-basics"
    | "security-rules"
    | "productivity-techniques"
    | "ai-risks";
  title: string;
  description: string;
  readingMinutes: number;
};

export type GuideSection = {
  id: string;
  heading: string;
  body: string;
};

export type PracticeGuideArticle = {
  slug: Extract<GuideSummary["slug"], "productivity-techniques" | "ai-risks">;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
};

export const GUIDES: readonly GuideSummary[] = [
  {
    slug: "ai-roadmap",
    title: "ビジネスパーソンのためのAI学習ロードマップ",
    description:
      "基礎用語から実務活用・組織導入まで、どこから学ぶべきかを段階別に整理した入門ガイドです。",
    readingMinutes: 8,
  },
  {
    slug: "prompt-basics",
    title: "仕事で使えるプロンプト基礎",
    description:
      "役割指定・制約・具体例の入れ方など、業務で再現性の高い指示文を書くための実践ポイントを解説します。",
    readingMinutes: 7,
  },
  {
    slug: "security-rules",
    title: "社内で守るべきAIセキュリティの基本ルール",
    description:
      "シャドーAIや情報漏洩、著作権・規制対応まで、安全に生成AIを使うためのチェック観点をまとめます。",
    readingMinutes: 8,
  },
  {
    slug: "productivity-techniques",
    title: "【明日から使える】業務効率を3倍にする生成AI実践テクニック5選",
    description:
      "フューショットやCoT、RAG、テンプレート化など、明日から使える指示のコツを5つに整理しました。",
    readingMinutes: 6,
  },
  {
    slug: "ai-risks",
    title: "【失敗しない】企業が生成AIを導入する前に押さえるべき5つのリスクと対策",
    description:
      "シャドーAIや著作権、プロンプトインジェクションなど、導入前に押さえたいリスクと対策を解説します。",
    readingMinutes: 6,
  },
] as const;

export const PRACTICE_GUIDES: readonly PracticeGuideArticle[] = [
  {
    slug: "productivity-techniques",
    title: "【明日から使える】業務効率を3倍にする生成AI実践テクニック5選",
    description: "指示の出し方を少し変えるだけで、実務で使える回答の質が大きく変わります",
    intro:
      "「ChatGPTやClaudeを触ってみたけれど、思ったような回答が返ってこない…」と悩んでいませんか？生成AIからビジネスでそのまま使える高品質なアウトプットを引き出すには、指示の出し方（プロンプトエンジニアリング）にコツがあります。明日からすぐに実践できる5つの重要テクニックと関連用語を解説します。",
    sections: [
      {
        id: "technique-1",
        heading: "1. お手本を2〜3個見せる（フューショットプロンプティング）",
        body: "ただ「メール文面を作って」と指示するのではなく、過去に自分が書いた理想的なメール例を2〜3個貼り付けてから作成を依頼します。AIが文体や構成のルールを瞬時に学習し、修正の手間が激減します。",
      },
      {
        id: "technique-2",
        heading: "2. 考える順番を指示する（CoT：思考の連鎖）",
        body: "複雑な企画立案やデータ分析を頼むときは、指示の最後に「ステップバイステップで論理的に考えてから結論を出してください」と一言添えます。AIに途中経過を書き出させることで、計算ミスや論理の飛躍（ハルシネーション）を大幅に防げます。",
      },
      {
        id: "technique-3",
        heading: "3. 質問をAI側から逆算させる（ゴールシークプロンプト）",
        body: "前提条件をすべて自分で言語化するのが大変なときは、「〇〇の企画書を作りたいです。最高のアウトプットを出すために必要な情報を私に質問してください」と指示します。AIの質問に答えるだけで質の高い資料が完成します。",
      },
      {
        id: "technique-4",
        heading: "4. 社内資料を根拠に回答させる（RAG：検索拡張生成）",
        body: "一般論ではなく自社のルールや商品知識に基づいて回答させたい場合は、PDFやマニュアルを読み込ませて検索しながら回答させる「RAG（検索拡張生成）」の仕組みを活用します。",
      },
      {
        id: "technique-5",
        heading: "5. 繰り返し使う指示は型にする（プロンプトテンプレート）",
        body: "議事録の要約、日報作成、問い合わせ返信など毎週発生する業務は、役割・前提条件・出力形式を固定した「プロンプトテンプレート」としてチームで共有することで、組織全体の生産性を底上げできます。",
      },
    ],
  },
  {
    slug: "ai-risks",
    title: "【失敗しない】企業が生成AIを導入する前に押さえるべき5つのリスクと対策",
    description: "便利さの裏にある経営リスクを先に押さえ、安全に導入を進めるための実務ガイドです",
    intro:
      "生成AIは業務効率を劇的に高める一方で、ルールを決めずに現場へ導入すると「情報漏洩」や「著作権侵害」といった重大な経営リスクにつながる恐れがあります。ビジネスパーソンと管理職が必ず知っておくべき5つのリスクと対策をまとめました。",
    sections: [
      {
        id: "risk-1",
        heading: "1. 社員の無断利用による情報漏洩（シャドーAI）",
        body: "会社が公式ツールを用意していないと、社員が個人の無料アカウントで機密データや顧客情報を入力してしまう「シャドーAI」が起きやすくなります。まずはデータがAIの学習に利用されない法人向けプラン（Team / EnterpriseやAPI）を会社として整備することが最優先です。",
      },
      {
        id: "risk-2",
        heading: "2. 入力データの再利用リスク（データプライバシー）",
        body: "個人情報の保護や機密保持の観点から、AIに入力する前の個人情報マスキング（伏せ字化）と、学習オフ（オプトアウト）設定の徹底が不可欠です。利用規約でデータの保管期間や取り扱い方針を必ず確認しましょう。",
      },
      {
        id: "risk-3",
        heading: "3. もっともらしい嘘の拡散（ハルシネーション）",
        body: "生成AIは確率的に自然な文章を作る仕組み上、事実と異なる情報や存在しない法律・判例を自信満々に回答することがあります。対外的な提案書やWeb記事に使う際は、必ず人間が一次情報と照合するファクトチェック体制を敷きましょう。",
      },
      {
        id: "risk-4",
        heading: "4. 既存作品との類似リスク（著作権侵害）",
        body: "画像生成AIや文章生成AIで作ったクリエイティブを広告や自社サイトに商用利用する際は、既存の著作物と酷似していないか事前確認が必要です。商用利用の安全性が担保されたモデルの選定や、人の手による編集・加筆を組み合わせるのが安全です。",
      },
      {
        id: "risk-5",
        heading: "5. 悪意ある指示文による乗っ取り（プロンプトインジェクション）",
        body: "外部のWebサイトや受信メールをAIに要約させる際、見えない文字で仕込まれた不正な命令文をAIが実行してしまう「プロンプトインジェクション」などのセキュリティ脅威にも注意が必要です。AIにメール自動送信などの強い権限を与えすぎない設計が重要です。",
      },
    ],
  },
] as const;

export function guidePath(slug: GuideSummary["slug"]): string {
  return `/guides/${slug}`;
}

export function getPracticeGuide(slug: PracticeGuideArticle["slug"]): PracticeGuideArticle {
  const guide = PRACTICE_GUIDES.find((item) => item.slug === slug);
  if (!guide) {
    throw new Error(`Unknown practice guide: ${slug}`);
  }
  return guide;
}

/** 学習ガイド一覧ページ上のアンカーID */
export function guideAnchorId(slug: GuideSummary["slug"]): string {
  if (slug === "productivity-techniques") return "practical-techniques";
  if (slug === "ai-risks") return "security-risks";
  return `guide-${slug}`;
}

export const INDEX_LINK_GUIDES = GUIDES.filter(
  (guide) => guide.slug !== "productivity-techniques" && guide.slug !== "ai-risks",
);
