import { Suspense } from "react";
import { GlossaryApp } from "@/components/glossary/glossary-app";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-full flex-1 bg-slate-50 dark:bg-slate-900" />}>
      <GlossaryApp />
    </Suspense>
  );
}
