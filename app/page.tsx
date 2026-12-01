import { Suspense } from "react";
import { GlossaryApp } from "@/components/glossary/glossary-app";

/** ルートセグメントの再検証（用語一覧自体はクライアント側で都度取得） */
export const revalidate = 3600;

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-full flex-1 bg-slate-50 dark:bg-slate-900" />}>
      <GlossaryApp />
    </Suspense>
  );
}
