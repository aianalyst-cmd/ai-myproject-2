export const SITE_BASE_URL = "https://b-effect-app.com";

export type FaqPair = {
  question: string;
  answer: string;
};

/** `Q. 〜` / `A. 〜` の空行区切りセットを FAQ ペアにパースする */
export function parseFaqPairs(faq: string): FaqPair[] {
  const faqText = faq.replace(/\\n/g, "\n");
  const blocks = faqText
    .trim()
    .split(/\n\s*\n+/)
    .map((block) => block.trim())
    .filter(Boolean);

  const pairs: FaqPair[] = [];

  for (const block of blocks) {
    let question = "";
    let answer = "";
    let mode: "none" | "q" | "a" = "none";

    for (const rawLine of block.split("\n")) {
      const line = rawLine.trimEnd();
      if (/^Q[.．：:]\s*/i.test(line)) {
        mode = "q";
        question = line.replace(/^Q[.．：:]\s*/i, "").trim();
        continue;
      }
      if (/^A[.．：:]\s*/i.test(line)) {
        mode = "a";
        answer = line.replace(/^A[.．：:]\s*/i, "").trim();
        continue;
      }
      if (mode === "q" && line.trim()) {
        question = `${question}\n${line.trim()}`.trim();
      } else if (mode === "a" && line.trim()) {
        answer = `${answer}\n${line.trim()}`.trim();
      }
    }

    if (question && answer) {
      pairs.push({ question, answer });
    }
  }

  return pairs;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_BASE_URL}${item.path}`,
    })),
  };
}

export function faqPageJsonLd(pairs: FaqPair[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pairs.map((pair) => ({
      "@type": "Question",
      name: pair.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: pair.answer,
      },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "5秒でわかるビジネスAI用語集",
    alternateName: "Butterfly Effect App",
    url: SITE_BASE_URL,
    description: "実務に直結するAIを最短で理解するビジネス向けAI用語集",
    inLanguage: "ja",
  };
}

export function definedTermSetJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "5秒でわかるビジネスAI用語集",
    url: SITE_BASE_URL,
    description: "ビジネスパーソン向けに、AI関連用語を短時間で理解できるよう整理した用語集",
  };
}

export function definedTermJsonLd(term: { id: number; title: string; summary: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.title,
    description: term.summary,
    url: `${SITE_BASE_URL}/terms/${term.id}`,
    inDefinedTermSet: SITE_BASE_URL,
  };
}
