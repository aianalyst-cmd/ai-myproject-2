export type GuideSummary = {
  slug: "ai-roadmap" | "prompt-basics" | "security-rules";
  title: string;
  description: string;
  readingMinutes: number;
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
] as const;

export function guidePath(slug: GuideSummary["slug"]): string {
  return `/guides/${slug}`;
}
