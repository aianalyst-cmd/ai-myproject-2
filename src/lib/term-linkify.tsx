import Link from "next/link";
import type { ReactNode } from "react";
import type { TermSummary } from "@/lib/terms-server";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** 登録タイトルから本文マッチ用の候補文字列を生成（長い順） */
export function titleMatchCandidates(title: string): string[] {
  const candidates = new Set<string>();
  const trimmed = title.trim();
  if (!trimmed) return [];

  candidates.add(trimmed);

  const withoutParens = trimmed.replace(/[（(][^）)]*[）)]/g, "").trim();
  if (withoutParens) candidates.add(withoutParens);

  const acronymMatch = trimmed.match(/^([A-Za-z0-9][A-Za-z0-9+.\-]*)\s*[（(]([^）)]+)[）)]/);
  if (acronymMatch) {
    const acronym = acronymMatch[1];
    const inner = acronymMatch[2].trim();
    candidates.add(acronym);
    candidates.add(`${acronym}：${inner}`);
    const jpPart = inner.includes("：") ? inner.split("：").pop()?.trim() : null;
    if (jpPart) {
      candidates.add(`${acronym}：${jpPart}`);
    }
  }

  return [...candidates]
    .filter((value) => value.length >= 2)
    .sort((a, b) => b.length - a.length || a.localeCompare(b));
}

export function linkifyTermTitles(
  text: string,
  terms: TermSummary[],
  excludeId?: number,
): ReactNode[] {
  const phraseToId = new Map<string, number>();

  const ranked = terms
    .filter((item) => item.id !== excludeId && item.title.trim().length > 0)
    .slice()
    .sort((a, b) => b.title.length - a.title.length || a.id - b.id);

  for (const item of ranked) {
    for (const phrase of titleMatchCandidates(item.title)) {
      if (!phraseToId.has(phrase)) {
        phraseToId.set(phrase, item.id);
      }
    }
  }

  const phrases = [...phraseToId.keys()].sort((a, b) => b.length - a.length || a.localeCompare(b));
  if (phrases.length === 0) return [text];

  const pattern = phrases.map(escapeRegExp).join("|");
  const parts = text.split(new RegExp(`(${pattern})`, "g"));

  return parts.map((part, index) => {
    const matchedId = phraseToId.get(part);
    if (matchedId == null) return part;

    return (
      <Link
        key={`${matchedId}-${index}`}
        href={`/terms/${matchedId}`}
        className="font-medium text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-500 dark:text-blue-400 dark:decoration-blue-700"
      >
        {part}
      </Link>
    );
  });
}
