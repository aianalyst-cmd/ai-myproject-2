import type { MetadataRoute } from "next";
import { fetchTermSitemapEntries } from "@/lib/terms-server";

const BASE_URL = "https://b-effect-app.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  let termEntries: MetadataRoute.Sitemap = [];

  try {
    const terms = await fetchTermSitemapEntries();
    termEntries = terms.map((term) => ({
      url: `${BASE_URL}/terms/${term.id}`,
      lastModified: term.created_at ? new Date(term.created_at) : undefined,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
  } catch (error) {
    console.error("[sitemap] failed to fetch terms:", error);
  }

  return [...staticPages, ...termEntries];
}
