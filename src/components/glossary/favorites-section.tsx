"use client";

import { useId, useState } from "react";
import { TermList } from "@/components/glossary/term-list";
import type { GlossaryTerm } from "@/types/glossary";

type FavoritesSectionProps = {
  items: GlossaryTerm[];
  favoriteIds: number[];
  readIds: number[];
  isAdmin: boolean;
  isLoggedIn: boolean;
  onToggleFavorite: (id: number) => void;
  onToggleRead: (id: number) => void;
  onMarkRead: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

export function FavoritesSection(props: FavoritesSectionProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();
  const count = props.items.length;

  if (count === 0) {
    return null;
  }

  return (
    <section className="mb-4 overflow-hidden rounded-[10px] border border-amber-500/25 bg-amber-500/5">
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-amber-500/10"
      >
        <span className="min-w-0 flex-1 text-sm font-bold text-amber-600 dark:text-amber-400">
          ⭐ マイ用語帳（{count}件保存中）
        </span>
        <span
          aria-hidden="true"
          className={`shrink-0 text-xs text-amber-500/80 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-amber-500/20 px-3 pt-3 pb-3">
            <TermList
              items={props.items}
              favoriteIds={props.favoriteIds}
              readIds={props.readIds}
              isAdmin={props.isAdmin}
              isLoggedIn={props.isLoggedIn}
              keyPrefix="fav"
              onToggleFavorite={props.onToggleFavorite}
              onToggleRead={props.onToggleRead}
              onMarkRead={props.onMarkRead}
              onEdit={props.onEdit}
              onDelete={props.onDelete}
              empty={null}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
