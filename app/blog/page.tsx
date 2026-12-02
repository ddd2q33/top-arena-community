import type { Metadata } from "next";
import Link from "next/link";

import { BlogCard } from "@/components/blog-card";
import { getAllArticles, getFeaturedArticle } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

import { BlogIndex } from "./blog-index";

export const metadata: Metadata = {
  title: "Clash Royale Strategy Blog: Tips, Decks & Guides",
  description:
    "Read practical Clash Royale guides on deck building, elixir trades, arena awareness, double elixir, counter pushes and winning from behind.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/blog` } } : {}),
};

export default function BlogPage() {
  const featured = getFeaturedArticle();
  const articles = getAllArticles();

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#38a8ff,#8CD0FF)] py-16 md:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(11,37,69,0.09)_2px,transparent_2px),linear-gradient(90deg,rgba(11,37,69,0.09)_2px,transparent_2px)] bg-[length:42px_42px]"
        />
        <div className="cr-container relative">
          <span className="cr-eyebrow">THE STRATEGY BLOG</span>
          <h1 className="cr-heading mt-5 text-white [text-shadow:0_4px_0_var(--cr-navy)]">
            Sharper plays. Better matches.
          </h1>
          <p className="cr-intro mb-0 text-navy">
            Short, practical guides from the Top Arena community. Learn the
            decisions that matter, then take them into your next battle.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="featured-heading"
        className="bg-muted/40 py-14 md:py-16"
      >
        <div className="cr-container">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1d6fb8] dark:text-gold">
                Editor&rsquo;s pick
              </span>
              <h2 id="featured-heading" className="cr-subheading mt-2">
                Start here
              </h2>
            </div>
            <Link
              href={`/blog/${featured.slug}`}
              className="cr-link text-sm font-extrabold text-[#1d6fb8] dark:text-gold"
            >
              Read the full guide <span aria-hidden="true">→</span>
            </Link>
          </div>
          <BlogCard article={featured} featured />
        </div>
      </section>

      <section aria-labelledby="library-heading" className="py-14 md:py-20">
        <div className="cr-container">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1d6fb8] dark:text-gold">
            The library
          </span>
          <h2 id="library-heading" className="cr-subheading mt-2">
            More ways to win
          </h2>
          <p className="mb-8 max-w-2xl font-semibold text-muted-foreground">
            Browse every guide by topic. Pick one idea, play a few matches, and
            see what changes.
          </p>
          <BlogIndex
            articles={articles.filter((article) => article.slug !== featured.slug)}
          />
        </div>
      </section>
    </main>
  );
}
