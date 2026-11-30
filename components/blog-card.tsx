import Link from "next/link";

import {
  formatDate,
  type Article,
  type CoverTone,
} from "@/lib/blog";

const COVER_GRADIENTS: Record<CoverTone, string> = {
  navy: "linear-gradient(135deg, #2b5390 0%, #16365f 48%, #0b2545 100%)",
  blue: "linear-gradient(135deg, #38a8ff 0%, #2f9bff 45%, #8cd0ff 100%)",
  sky: "linear-gradient(135deg, #8cd0ff 0%, #bfe6ff 55%, #fff8e7 100%)",
  gold: "linear-gradient(135deg, #ffc83d 0%, #ffdd85 55%, #fff3c4 100%)",
  red: "linear-gradient(135deg, #f0432a 0%, #ff7a5e 50%, #ffc83d 100%)",
};

type CoverArtProps = {
  article: Article;
  className?: string;
};

export function CoverArt({ article, className = "" }: CoverArtProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative isolate aspect-[16/9] w-full overflow-hidden border-b-[3px] border-navy ${className}`}
      style={{ background: COVER_GRADIENTS[article.tone] }}
    >
      <div className="absolute -right-10 -top-14 size-44 rounded-full border-[14px] border-white/25" />
      <div className="absolute -bottom-16 -left-8 size-44 rounded-full bg-white/20" />
      <div className="absolute right-[22%] top-6 size-16 rotate-12 rounded-2xl border-4 border-white/35" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-[clamp(4rem,9vw,7.5rem)] leading-none drop-shadow-[0_6px_0_rgba(11,37,69,0.3)]">
          {article.glyph}
        </span>
      </div>
      <span className="absolute left-3 top-3 rounded-full border-2 border-navy bg-cream px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-navy">
        Top Arena
      </span>
    </div>
  );
}

type BlogCardProps = {
  article: Article;
  featured?: boolean;
};

export function BlogCard({ article, featured = false }: BlogCardProps) {
  return (
    <article
      className={`cr-card group flex h-full flex-col overflow-hidden p-0 transition-transform duration-200 hover:-translate-y-1 ${featured ? "md:flex-row" : ""}`}
    >
      <Link
        href={`/blog/${article.slug}`}
        aria-label={`Read article: ${article.title}`}
        className={`flex h-full flex-1 flex-col ${featured ? "md:flex-row" : ""}`}
      >
        <CoverArt
          article={article}
          className={
            featured
              ? "md:aspect-auto md:w-[46%] md:shrink-0 md:border-b-0 md:border-r-[3px]"
              : ""
          }
        />

        <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-gold">
              {article.category}
            </span>
            {featured && (
              <span className="rounded-full border-2 border-navy bg-gold px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-navy">
                Featured
              </span>
            )}
          </div>

          <h3
            className={`font-display leading-tight text-foreground ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}
          >
            {article.title}
          </h3>

          <p className="line-clamp-3 text-[15px] font-semibold text-muted-foreground">
            {article.excerpt}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-2 text-xs font-bold text-muted-foreground">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <span className="cr-link inline-flex items-center gap-2 self-start pt-1 text-sm font-extrabold text-[#1d6fb8] group-hover:text-red dark:text-gold dark:group-hover:text-gold">
            Read article
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
