import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BlogCard, CoverArt } from "@/components/blog-card";
import {
  formatDate,
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/blog";
import { siteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Article not found" };
  }

  return {
    title: `${article.title} | Clash Royale Guide`,
    description: `Clash Royale guide: ${article.excerpt}`,
    ...(siteUrl
      ? { alternates: { canonical: `${siteUrl}/blog/${article.slug}` } }
      : {}),
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      images: ["/images/book-cover.jpg"],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(slug, 3);

  return (
    <main className="py-12 md:py-16">
      <div className="cr-container">
        <Link
          href="/blog"
          className="cr-link inline-flex items-center gap-2 text-sm font-extrabold text-[#1d6fb8] dark:text-gold"
        >
          <span aria-hidden="true">←</span> All articles
        </Link>

        <article className="mt-8">
          <header className="max-w-3xl">
            <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-gold">
              {article.category}
            </span>
            <h1 className="cr-heading mt-4">{article.title}</h1>
            <p className="text-lg font-bold text-muted-foreground">
              {article.excerpt}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold text-muted-foreground">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
          </header>

          <div className="mt-10 overflow-hidden rounded-[20px] border-[3px] border-navy shadow-[0_8px_0_rgba(11,37,69,0.22)]">
            <CoverArt article={article} />
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_250px]">
            <div className="max-w-3xl space-y-11">
              {article.sections.map((section, index) => {
                const headingId = `section-${index + 1}`;
                return (
                  <section key={section.heading} aria-labelledby={headingId}>
                    <h2 id={headingId} className="cr-subheading scroll-mt-28">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 text-[17px] leading-[1.75]">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-6 space-y-2 rounded-2xl border-[3px] border-navy bg-gold/15 p-5 font-semibold">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span aria-hidden="true" className="text-red dark:text-gold">
                              ◆
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}
            </div>

            <aside
              aria-label="On this page"
              className="h-fit rounded-2xl border-[3px] border-navy bg-card p-5 lg:sticky lg:top-28"
            >
              <h2 className="font-display text-xl">In this guide</h2>
              <nav className="mt-3 flex flex-col gap-1">
                {article.sections.map((section, index) => (
                  <a
                    key={section.heading}
                    href={`#section-${index + 1}`}
                    className="cr-link rounded-lg px-2 py-1.5 text-sm font-bold text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {index + 1}. {section.heading}
                  </a>
                ))}
              </nav>
              <div className="mt-5 border-t-2 border-border pt-4">
                <Link
                  href="/blog"
                  className="cr-link text-sm font-extrabold text-[#1d6fb8] dark:text-gold"
                >
                  More guides <span aria-hidden="true">→</span>
                </Link>
              </div>
            </aside>
          </div>
        </article>

        <section
          aria-labelledby="related-heading"
          className="mt-16 border-t-[3px] border-navy pt-12"
        >
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1d6fb8] dark:text-gold">
            Keep learning
          </span>
          <h2 id="related-heading" className="cr-subheading mt-2">
            Related articles
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <BlogCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
