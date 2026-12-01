import { TermsExplorer } from "@/components/TermsExplorer";
import { fetchAllTerms } from "@/lib/terms-server";

/** Supabase の追加・更新を再デプロイなしで反映（最大1時間） */
export const revalidate = 3600;

export default async function Page() {
  const terms = await fetchAllTerms();

  // 初回HTMLには全用語を含め、?category= 絞り込みはクライアントで同期する（SEO/SSR優先）
  return <TermsExplorer initialTerms={terms} initialCategory="all" />;
}
