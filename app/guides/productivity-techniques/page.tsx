import type { Metadata } from "next";
import { PracticeGuideArticleView } from "@/components/site/practice-guide-article";
import { getPracticeGuide } from "@/lib/guides";
import { fetchAllTermSummaries } from "@/lib/terms-server";

export const revalidate = 3600;

const article = getPracticeGuide("productivity-techniques");

export const metadata: Metadata = {
  title: `${article.title} | 学習ガイド`,
  description: article.description,
};

export default async function ProductivityTechniquesGuidePage() {
  const terms = await fetchAllTermSummaries();
  return <PracticeGuideArticleView article={article} terms={terms} />;
}
