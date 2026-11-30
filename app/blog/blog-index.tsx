"use client";

import { useMemo, useState } from "react";

import { BlogCard } from "@/components/blog-card";
import {
  CATEGORIES,
  type Article,
  type ArticleCategory,
} from "@/lib/blog";

type Filter = "All" | ArticleCategory;

const FILTERS: Filter[] = ["All", ...CATEGORIES];

export function BlogIndex({ articles }: { articles: Article[] }) {
  const [active, setActive] = useState<Filter>("All");

  const countFor = (filter: Filter) =>
    filter === "All"
      ? articles.length
      : articles.filter((article) => article.category === filter).length;

  const visibleArticles = useMemo(
    () =>
      active === "All"
        ? articles
        : articles.filter((article) => article.category === active),
    [active, articles]
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filter articles by category"
        className="mb-8 flex flex-wrap gap-3"
      >
        {FILTERS.map((filter) => {
          const isActive = active === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter)}
              className={`inline-flex items-center gap-2 rounded-full border-[3px] px-4 py-2 text-sm font-extrabold transition-all ${
                isActive
                  ? "border-navy bg-navy text-gold shadow-[0_4px_0_rgba(11,37,69,0.45)]"
                  : "border-border bg-card text-foreground hover:border-navy hover:text-[#1d6fb8] dark:hover:text-gold"
              }`}
            >
              {filter}
              <span
                aria-hidden="true"
                className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
                  isActive ? "bg-gold text-navy" : "bg-muted text-muted-foreground"
                }`}
              >
                {countFor(filter)}
              </span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visibleArticles.length} articles in {active}.
      </p>

      {visibleArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <BlogCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p className="cr-card text-center font-bold text-muted-foreground">
          No articles in this category yet.
        </p>
      )}
    </div>
  );
}
