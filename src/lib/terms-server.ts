import type { PostgrestError } from "@supabase/supabase-js";
import { createPublicSupabaseClient } from "@/lib/supabase/server";
import type { GlossaryTerm } from "@/types/glossary";

export type TermNeighbor = Pick<GlossaryTerm, "id" | "title" | "category">;

export type TermSitemapEntry = {
  id: number;
  created_at: string | null;
};

export type TermSummary = {
  id: number;
  title: string;
};

function logTermsError(action: string, error: PostgrestError | Error | unknown) {
  if (error && typeof error === "object" && "message" in error) {
    const pg = error as PostgrestError;
    console.error(`[terms] ${action} failed:`, pg.message, {
      code: "code" in pg ? pg.code : undefined,
      details: "details" in pg ? pg.details : undefined,
      hint: "hint" in pg ? pg.hint : undefined,
    });
    return;
  }
  console.error(`[terms] ${action} failed:`, error);
}

function asString(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (value == null) return null;
  return null;
}

function optionalText(value: unknown): string | null {
  const text = asString(value);
  if (text == null) return null;
  return text.trim().length > 0 ? text : null;
}

function normalizeTerm(value: unknown): GlossaryTerm | null {
  if (!value || typeof value !== "object") return null;
  const term = value as Record<string, unknown>;
  const id = typeof term.id === "number" ? term.id : Number(term.id);
  const title = asString(term.title);
  const category = asString(term.category);
  const summary = asString(term.summary);
  const detailsRaw = term.details;
  const details = typeof detailsRaw === "string" ? detailsRaw : detailsRaw == null ? "" : null;

  if (!Number.isFinite(id) || title == null || category == null || summary == null || details == null) {
    return null;
  }

  return {
    id,
    title,
    category,
    summary,
    details,
    use_cases: optionalText(term.use_cases),
    comparison: optionalText(term.comparison),
    faq: optionalText(term.faq),
    reference_title: optionalText(term.reference_title),
    reference_url: optionalText(term.reference_url),
  };
}

/** sitemap 向け：全用語の id と created_at */
export async function fetchTermSitemapEntries(): Promise<TermSitemapEntry[]> {
  const { data, error } = await createPublicSupabaseClient()
    .from("terms")
    .select("id,created_at")
    .order("id", { ascending: true });

  if (error) {
    logTermsError("fetchSitemapEntries", error);
    throw new Error(error.message);
  }

  return (data ?? [])
    .map((row): TermSitemapEntry | null => {
      if (!row || typeof row !== "object") return null;
      const item = row as Record<string, unknown>;
      const id = typeof item.id === "number" ? item.id : Number(item.id);
      if (!Number.isFinite(id)) return null;
      const createdAt = asString(item.created_at);
      return { id, created_at: createdAt };
    })
    .filter((entry): entry is TermSitemapEntry => entry != null);
}

/** Server Components 向け：トップ一覧用の全用語取得 */
export async function fetchAllTerms(): Promise<GlossaryTerm[]> {
  const { data, error } = await createPublicSupabaseClient()
    .from("terms")
    .select("id,title,category,summary,details,use_cases,comparison,faq,reference_title,reference_url")
    .order("id", { ascending: true });

  if (error) {
    logTermsError("fetchAllTerms", error);
    throw new Error(error.message);
  }

  return (data ?? []).map(normalizeTerm).filter((term): term is GlossaryTerm => term != null);
}

/** Server Components 向け：id で1件取得 */
export async function fetchTermById(id: number): Promise<GlossaryTerm | null> {
  if (!Number.isFinite(id)) return null;

  const { data, error } = await createPublicSupabaseClient()
    .from("terms")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    logTermsError("fetchById", error);
    throw new Error(error.message);
  }

  return normalizeTerm(data);
}

/** 本文リンク化向け：全用語の id / title 一覧 */
export async function fetchAllTermSummaries(): Promise<TermSummary[]> {
  const { data, error } = await createPublicSupabaseClient()
    .from("terms")
    .select("id,title")
    .order("id", { ascending: true });

  if (error) {
    logTermsError("fetchAllTermSummaries", error);
    throw new Error(error.message);
  }

  return (data ?? [])
    .map((row): TermSummary | null => {
      if (!row || typeof row !== "object") return null;
      const item = row as Record<string, unknown>;
      const id = typeof item.id === "number" ? item.id : Number(item.id);
      const title = asString(item.title);
      if (!Number.isFinite(id) || title == null || title.trim().length === 0) return null;
      return { id, title };
    })
    .filter((entry): entry is TermSummary => entry != null);
}

/** Server Components 向け：同じカテゴリの他の用語（最大6件） */
export async function fetchRelatedTermsByCategory(
  category: string,
  excludeId: number,
  limit = 5,
): Promise<TermNeighbor[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 6);

  const { data, error } = await createPublicSupabaseClient()
    .from("terms")
    .select("id,title,category")
    .eq("category", category)
    .neq("id", excludeId)
    .order("id", { ascending: true })
    .limit(safeLimit);

  if (error) {
    logTermsError("fetchRelatedByCategory", error);
    throw new Error(error.message);
  }

  return (data ?? [])
    .map((row): TermNeighbor | null => {
      if (!row || typeof row !== "object") return null;
      const item = row as Record<string, unknown>;
      const relatedId = typeof item.id === "number" ? item.id : Number(item.id);
      const title = asString(item.title);
      const relatedCategory = asString(item.category);
      if (!Number.isFinite(relatedId) || title == null || relatedCategory == null) return null;
      return { id: relatedId, title, category: relatedCategory };
    })
    .filter((entry): entry is TermNeighbor => entry != null);
}

/** Server Components 向け：前後の用語（id 昇順） */
export async function fetchAdjacentTerms(
  id: number,
): Promise<{ prev: TermNeighbor | null; next: TermNeighbor | null }> {
  const client = createPublicSupabaseClient();

  const [prevRes, nextRes] = await Promise.all([
    client.from("terms").select("id,title,category").lt("id", id).order("id", { ascending: false }).limit(1),
    client.from("terms").select("id,title,category").gt("id", id).order("id", { ascending: true }).limit(1),
  ]);

  if (prevRes.error) {
    logTermsError("fetchAdjacent.prev", prevRes.error);
    throw new Error(prevRes.error.message);
  }
  if (nextRes.error) {
    logTermsError("fetchAdjacent.next", nextRes.error);
    throw new Error(nextRes.error.message);
  }

  const toNeighbor = (row: unknown): TermNeighbor | null => {
    if (!row || typeof row !== "object") return null;
    const item = row as Record<string, unknown>;
    const neighborId = typeof item.id === "number" ? item.id : Number(item.id);
    const title = asString(item.title);
    const category = asString(item.category);
    if (!Number.isFinite(neighborId) || title == null || category == null) return null;
    return { id: neighborId, title, category };
  };

  return {
    prev: toNeighbor(prevRes.data?.[0] ?? null),
    next: toNeighbor(nextRes.data?.[0] ?? null),
  };
}
