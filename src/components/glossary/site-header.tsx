"use client";

import { useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const isLight = theme === "light";

  return (
    <header className="mb-4 bg-slate-900 text-white shadow-md">
      <div className="mx-auto max-w-4xl px-4 py-3.5 md:py-5">
        {/* ================= スマホ版（md未満）：重なりゼロ＋ハンバーガーメニュー ================= */}
        <div className="md:hidden">
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              className="min-w-0 flex-1 text-left"
              onClick={() => setMenuOpen(false)}
            >
              <span className="block truncate text-base font-bold tracking-tight text-white">
                5秒でわかるビジネスAI用語集
              </span>
              <span className="block truncate text-[0.7rem] text-slate-300">
                実務に直結するAIを最短で理解する
              </span>
            </Link>

            <div className="flex shrink-0 items-center gap-1.5">
              {/* テーマ切替はワンタップで使えるよう外に出す */}
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isLight ? "ダークモードに切り替え" : "ライトモードに切り替え"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-base hover:bg-white/20"
              >
                {isLight ? "☀️" : "🌙"}
              </button>

              {/* ハンバーガー開閉ボタン */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="メニューを開閉"
                className="flex h-9 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/20"
              >
                <span>{menuOpen ? "✕" : "☰"}</span>
                <span>{menuOpen ? "閉じる" : "メニュー"}</span>
              </button>
            </div>
          </div>

          {/* スマホ用ドロワーメニュー */}
          {menuOpen && (
            <div className="mt-3 space-y-2.5 border-t border-white/15 pt-3 text-left text-xs">
              <div className="flex flex-wrap items-center gap-2 text-[0.7rem] text-slate-300">
                <span className="rounded-full border border-blue-300/35 bg-blue-500/15 px-2.5 py-0.5 font-medium text-blue-100">
                  一次情報参照・随時アップデート
                </span>
                <span>更新：{formatLastUpdatedJa()}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/guides"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-white/20 bg-white/10 py-2.5 font-bold text-white hover:bg-white/20"
                >
                  📘 学習ガイド
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-white/20 bg-white/10 py-2.5 font-medium text-slate-100 hover:bg-white/20"
                >
                  編集方針・運営者情報
                </Link>
              </div>

              {isAdmin && onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAdmin();
                  }}
                  className="w-full rounded-lg border border-emerald-300/40 bg-emerald-500/20 py-2.5 text-center font-bold text-emerald-100 hover:bg-emerald-500/30"
                >
                  管理者モード（用語マネージャー）
                </button>
              )}

              <div className="pt-0.5">
                {user ? (
                  <div className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      {user.avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={user.avatarUrl}
                          alt={user.displayName ?? user.email ?? "ユーザー"}
                          className="h-6 w-6 shrink-0 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                          {(user.email ?? "?").slice(0, 1).toUpperCase()}
                        </span>
                      )}
                      <span className="truncate text-xs text-slate-200">
                        {user.displayName ?? user.email}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSignOut();
                      }}
                      className="ml-2 shrink-0 rounded-full bg-white/15 px-3 py-1 text-[0.7rem] font-bold hover:bg-white/25"
                    >
                      ログアウト
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onSignInWithGoogle();
                    }}
                    className="w-full rounded-lg bg-white py-2.5 text-center font-bold text-slate-900 hover:bg-slate-100"
                  >
                    Googleでログイン（学習進捗を保存）
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ================= PC版（md以上）：absolute廃止で重なり完全防止 ================= */}
        <div className="hidden md:block">
          {/* 上段ユーティリティバー */}
          <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-2.5 text-xs">
            <div className="flex items-center gap-3 text-slate-300">
              <span className="rounded-full border border-blue-300/35 bg-blue-500/15 px-2.5 py-0.5 text-[0.7rem] font-medium text-blue-100">
                一次情報参照・随時アップデート
              </span>
              <span className="text-white/75">最終更新日：{formatLastUpdatedJa()}</span>
              <span className="text-white/25" aria-hidden="true">
                |
              </span>
              <Link
                href="/about"
                className="font-medium underline-offset-2 hover:text-white hover:underline"
              >
                編集方針・運営者情報
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/guides"
                className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-bold text-white transition-colors hover:border-blue-300/50 hover:bg-blue-500/20"
              >
                学習ガイド
              </Link>

              {isAdmin && onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="rounded-full border border-emerald-300/40 bg-emerald-500/20 px-3 py-1 font-bold text-emerald-100 hover:bg-emerald-500/30"
                >
                  管理者モード
                </button>
              )}

              {user ? (
                <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-0.5 pr-2 pl-1">
                  {user.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.avatarUrl}
                      alt={user.displayName ?? user.email ?? "ユーザー"}
                      className="h-6 w-6 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                      {(user.email ?? "?").slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <span className="max-w-[9rem] truncate text-xs">
                    {user.displayName ?? user.email}
                  </span>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="rounded-full bg-white/10 px-2 py-0.5 text-[0.7rem] font-bold hover:bg-white/20"
                  >
                    ログアウト
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onSignInWithGoogle}
                  className="rounded-full border border-white/20 bg-white px-3 py-1 font-bold text-slate-900 hover:bg-slate-100"
                >
                  Googleでログイン
                </button>
              )}

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isLight ? "ダークモードに切り替え" : "ライトモードに切り替え"}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-base hover:bg-white/20"
              >
                {isLight ? "☀️" : "🌙"}
              </button>
            </div>
          </div>

          {/* 中央タイトルエリア */}
          <div className="text-center">
            <h1 className="mb-1 text-[1.65rem] font-bold tracking-tight">
              <Link href="/" className="hover:opacity-95">
                5秒でわかるビジネスAI用語集
              </Link>
            </h1>
            <p className="text-sm text-white/90">実務に直結するAIを最短で理解する</p>
          </div>
        </div>
      </div>
    </header>
  );
}
