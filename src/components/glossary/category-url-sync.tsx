"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { parseCategoryFilter } from "@/lib/glossary";
import type { CategoryFilter } from "@/types/glossary";

type CategoryUrlSyncProps = {
  onSync: (category: CategoryFilter) => void;
};

/** useSearchParams を Suspense 内に隔離し、一覧SSRを阻害しない */
export function CategoryUrlSync({ onSync }: CategoryUrlSyncProps) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const next = parseCategoryFilter(searchParams.get("category"));
    if (next != null) {
      onSync(next);
    }
  }, [onSync, searchParams]);

  return null;
}
