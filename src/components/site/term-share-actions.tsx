"use client";

import { useState } from "react";
import { shareUrl } from "@/lib/glossary";
import { SITE_BASE_URL } from "@/lib/seo";

type TermShareActionsProps = {
  termId: number;
  title: string;
  summary: string;
};

export function TermShareActions({ termId, title, summary }: TermShareActionsProps) {
  const [copied, setCopied] = useState(false);
  const pageUrl = `${SITE_BASE_URL}/terms/${termId}`;

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("URLのコピーに失敗しました。");
    }
  }

  function shareOnX() {
    const text = `${title}とは？\n${summary}\n\n${pageUrl}`;
    const popup = window.open(shareUrl(text), "_blank", "noopener,noreferrer");
    if (popup) popup.opener = null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-6 dark:border-slate-700">
      <button
        type="button"
        onClick={() => {
          void copyUrl();
        }}
        className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
      >
        {copied ? "コピーしました！" : "URLをコピー"}
      </button>
      <button
        type="button"
        onClick={shareOnX}
        className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
      >
        Xでシェア
      </button>
    </div>
  );
}
