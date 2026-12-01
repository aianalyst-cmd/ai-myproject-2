import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import { SiteFooter } from "@/components/glossary/site-footer";
import { BackToTop } from "@/components/site/back-to-top";
import "./globals.css";

export const metadata: Metadata = {
  title: "5秒でわかるビジネスAI用語集",
  description: "実務に直結するAIの「肝」を最短で理解する",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="ja" className="dark h-full" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="BK7Ef0Z3XVT-M5sfxz6aATtjRGcbDgdBgu8OlkoRenw"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4725513157136666"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-full flex-col leading-relaxed antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{if(localStorage.getItem("ai_glossary_theme")==="light"){document.documentElement.classList.remove("dark")}}catch(e){}`}
        </Script>
        <div className="flex min-h-full flex-1 flex-col">{children}</div>
        <SiteFooter />
        <BackToTop />
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
