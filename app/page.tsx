import Image from "next/image";
import Link from "next/link";

import { BlogCard } from "@/components/blog-card";
import { SubscribeForm } from "@/components/subscribe-form";
import { getAllArticles } from "@/lib/blog";
import { STRATEGIES } from "@/lib/strategies";

const PILLARS = [
  {
    title: "Decision",
    text: "Identify the weak point, attack with purpose and know when to wait, so every card you play has a reason.",
    color: "var(--cr-blue)",
    icon: "🎯",
  },
  {
    title: "Resource management",
    text: "Create positive trades, build an elixir advantage and protect your win condition and your tower lead.",
    color: "var(--cr-gold)",
    icon: "⚡",
  },
  {
    title: "Adaptation",
    text: "Track your opponent's cycle, recognize their patterns and adjust under pressure, from the first move to the endgame.",
    color: "var(--cr-red)",
    icon: "🛡️",
  },
];

const STATS = [
  { value: "100", label: "numbered strategies" },
  { value: "50", label: "quick rules" },
  { value: "3", label: "pillars: decision, resources, adaptation" },
];

const FAQ = [
  {
    question: "Is this Clash Royale guide free?",
    answer: "Yes. The PDF is free to download right from this page.",
  },
  {
    question: "Is the book good for beginners?",
    answer:
      "Yes. It starts with how the game works and the three pillars of victory, then builds up to advanced ideas like tempo, bait and counter pushes.",
  },
  {
    question: "What format is the book?",
    answer: "A PDF you can read on your phone, tablet or computer.",
  },
  {
    question: "Can I browse strategies without downloading?",
    answer:
      "Yes. The strategy library and the blog are free to read. The PDF just collects everything in one place.",
  },
  {
    question: "Is this an official Supercell product?",
    answer:
      "No. It is an unofficial fan guide and is not affiliated with or endorsed by Supercell.",
  },
];

export default function Home() {
  const principles = STRATEGIES.filter((item) => item.category === "Principles").slice(0, 6);
  const articles = getAllArticles().slice(0, 3);

  return (
    <main>
      {/* HERO */}
      <section className="cr-hero">
        <div className="cr-container flex flex-wrap items-center justify-center gap-x-14 gap-y-10">
          <div className="min-w-0 max-w-[620px] flex-1 basis-[440px]">
            <span className="cr-eyebrow">A complete visual guide</span>
            <h1 className="cr-heading mt-5 text-white [text-shadow:0_4px_0_var(--cr-navy)]">
              Win more Clash Royale battles.
            </h1>
            <p className="cr-intro mb-7 text-lg text-navy">
              100 Clash Royale strategies plus 50 quick rules every player should
              know. Learn to read the arena, trade elixir smartly and finish games
              on your terms.
            </p>
            <SubscribeForm
              id="hero-email"
              buttonLabel="Send me the book"
              className="mb-3.5"
            />
            <p className="m-0 text-[15px] font-bold text-navy">
              Free download plus new strategy tips by email. Unsubscribe any time.
            </p>
          </div>

          <div className="flex min-w-0 flex-none basis-[min(300px,100%)] justify-center">
            <Image
              src="/images/book-cover.jpg"
              width={380}
              height={570}
              priority
              alt="Cover of the book 100 Clash Royale Strategies: A Complete Visual Guide to Win More Battles"
              className="h-auto w-full max-w-full rotate-2 rounded-2xl border-[5px] border-navy shadow-[0_14px_0_rgba(11,37,69,0.35)] sm:max-w-[380px]"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="cr-stats" aria-label="Book at a glance">
        <div className="cr-container grid grid-cols-1 gap-5 text-center sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section className="cr-section" id="inside">
        <div className="cr-container">
          <h2 className="cr-heading">What you will learn</h2>
          <p className="cr-intro">
            The whole book is built on the three pillars of victory. Every
            strategy trains one of them.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="cr-card"
                style={{ boxShadow: `0 8px 0 ${pillar.color}` }}
              >
                <span className="text-3xl" aria-hidden="true">
                  {pillar.icon}
                </span>
                <h3 className="mt-3.5 font-display text-[28px] leading-tight">
                  {pillar.title}
                </h3>
                <p className="mb-0 mt-2 font-semibold">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE STRATEGIES */}
      <section className="cr-section cr-panel" id="sample">
        <div className="cr-container">
          <h2 className="cr-heading">A taste of the 100 strategies</h2>
          <p className="cr-intro mb-10 text-cream">
            Short, numbered and easy to apply in your very next match.
          </p>
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((strategy) => (
              <Link
                key={strategy.number}
                href={`/strategies#strategy-${strategy.number}`}
                className="cr-tile cr-link block transition-transform hover:-translate-y-1"
              >
                <small>Strategy {String(strategy.number).padStart(2, "0")}</small>
                <div className="mt-2 font-display text-2xl leading-tight">
                  {strategy.name}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/strategies" className="cr-btn cr-btn-gold cr-link">
              Explore all strategies
            </Link>
            <Link href="/blog" className="cr-btn cr-btn-outline cr-link">
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      {/* BLOG TEASER */}
      <section className="cr-section bg-muted/40" aria-labelledby="blog-teaser-heading">
        <div className="cr-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1d6fb8] dark:text-gold">
                From the blog
              </span>
              <h2 id="blog-teaser-heading" className="cr-subheading mt-2">
                Keep learning between matches
              </h2>
            </div>
            <Link
              href="/blog"
              className="cr-link text-sm font-extrabold text-[#1d6fb8] dark:text-gold"
            >
              All articles <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cr-section" id="faq">
        <div className="cr-container max-w-[860px]">
          <h2 className="cr-heading">Frequently asked questions</h2>
          <p className="cr-intro">Quick answers before you download.</p>
          {FAQ.map((item) => (
            <details key={item.question} className="cr-faq">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cr-cta" id="subscribe">
        <div className="cr-cta-box">
          <h2 className="cr-heading mb-3">Get the guide and level up</h2>
          <p className="cr-intro mx-auto mb-7">
            Enter your email to download the book and get new strategy tips
            straight to your inbox.
          </p>
          <SubscribeForm id="cta-email" buttonLabel="Subscribe and download" className="justify-center" />
        </div>
      </section>
    </main>
  );
}
