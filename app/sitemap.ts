import type { MetadataRoute } from "next";

import { getAllArticles } from "@/lib/blog";
import { STRATEGIES, strategySlug } from "@/lib/strategies";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/strategies`, changeFrequency: "weekly", priority: 0.9 },
    ...STRATEGIES.map((strategy) => ({
      url: `${siteUrl}/strategies/${strategySlug(strategy)}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    { url: `${siteUrl}/learn`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/decks`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/cards`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/matchups`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/quick-rules`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/interactions`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/challenges`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...getAllArticles().map((article) => ({
      url: `${siteUrl}/blog/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
