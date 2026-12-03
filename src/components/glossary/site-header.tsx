"use client";

import Link from "next/link";
import type { AuthProfile } from "@/hooks/use-auth";
import { formatLastUpdatedJa } from "@/lib/site-date";

type SiteHeaderProps = {
  theme: "dark" | "light";
  user: AuthProfile | null;
  isAdmin: boolean;
  onToggleTheme: () => void;
  onSignInWithGoogle: () => void;
  onSignOut: () => void;
  onOpenAdmin?: () => void;
};

export function SiteHeader({
  theme,
  user,
  isAdmin,
  onToggleTheme,
  onSignInWithGoogle,
  onSignOut,
  onOpenAdmin,
}: SiteHeaderProps) {
  const isLight = theme === "light";

  return (
    <header className="relative mb-4 bg-slate-900 py-5 text-center text-white shadow-md sm:py-6">
      <div className="mx-auto max-w-3xl px-4">
        {/* モバイルは通常フローで縦に確保、sm以上は右上 absolute（従来どおり） */}
        <div className="mb-3 flex flex-wrap items-center justify-end gap-1.5 sm:absolute sm:top-3 sm:right-3 sm:mb-0 sm:gap-2">
          {isAdmin && onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="rounded-full border border-emerald-300/40 bg-emerald-500/20 px-2.5 py-1 text-[0.65rem] font-bold text-emerald-100 hover:bg-emerald-500/30 sm:px-3 sm:py-1.5 sm:text-xs"
            >
              管理者モード（用語マネージャー）
            </button>
          )}
          {user ? (
            <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 py-0.5 pr-1.5 pl-1 sm:gap-2 sm:py-1 sm:pr-2">
              {user.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatarUrl}
                  alt={user.displayName ?? user.email ?? "ユーザー"}
                  className="h-6 w-6 rounded-full object-cover sm:h-7 sm:w-7"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[0.65rem] font-bold sm:h-7 sm:w-7 sm:text-xs">
                  {(user.email ?? "?").slice(0, 1).toUpperCase()}
                </span>
              )}
              <span className="hidden max-w-[10rem] truncate text-xs sm:inline">
                {user.displayName ?? user.email}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="rounded-full bg-white/10 px-2 py-0.5 text-[0.65rem] font-bold hover:bg-white/20 sm:px-2.5 sm:py-1 sm:text-[0.7rem]"
              >
                ログアウト
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignInWithGoogle}
              className="rounded-full border border-white/20 bg-white px-2.5 py-1 text-[0.65rem] font-bold text-slate-900 hover:bg-slate-100 sm:px-3 sm:py-1.5 sm:text-xs"
            >
              Googleでログイン
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isLight ? "ダークモードに切り替え" : "ライトモードに切り替え"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-base sm:h-9 sm:w-9 sm:text-lg"
          >
            {isLight ? "☀️" : "🌙"}
          </button>
        </div>

        <h1 className="mb-1 text-xl font-bold tracking-tight sm:pt-1 sm:text-[1.65rem]">
          5秒でわかるビジネスAI用語集
        </h1>
        <p className="text-sm text-white/90">実務に直結するAIを最短で理解する</p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[0.7rem] leading-5 text-slate-300">
          <span className="rounded-full border border-blue-300/35 bg-blue-500/15 px-2.5 py-0.5 font-medium text-blue-100">
            公式ドキュメント・公的ガイドライン準拠
          </span>
          <span className="text-white/75">最終更新日：{formatLastUpdatedJa()}</span>
          <span className="hidden text-white/30 sm:inline" aria-hidden="true">
            |
          </span>
          <Link href="/about" className="font-medium underline-offset-2 hover:text-white hover:underline">
           編集方針・運営者情報 
          </Link>
          <span className="hidden text-white/30 sm:inline" aria-hidden="true">
            |
          </span>
          <Link
            href="/guides"
            className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 font-bold text-white transition-colors hover:border-blue-300/50 hover:bg-blue-500/20"
          >
            学習ガイド
          </Link>
        </div>
      </div>
    </header>
  );
}
