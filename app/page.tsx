import Image from "next/image";
import Link from "next/link";
import { FaAmazon } from "react-icons/fa";
import { FaFilePdf } from "react-icons/fa6";
import { Crosshair, ShieldCheck, Zap } from "lucide-react";

import { HomeStrategyCards } from "@/components/home-strategy-cards";
import { LearningTools } from "@/components/learning-tools";
import { STRATEGIES } from "@/lib/strategies";
import { siteUrl } from "@/lib/site";

export const metadata = {
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}),
};

const PILLARS = [
  {
    title: "Decision",
    text: "Identify the weak point, attack with purpose and know when to wait, so every card you play has a reason.",
    color: "var(--cr-blue)",
    icon: Crosshair,
  },
  {
    title: "Resource management",
    text: "Create positive trades, build an elixir advantage and protect your win condition and your tower lead.",
    color: "var(--cr-gold)",
    icon: Zap,
  },
  {
    title: "Adaptation",
    text: "Track your opponent's cycle, recognize their patterns and adjust under pressure, from the first move to the endgame.",
    color: "var(--cr-red)",
    icon: ShieldCheck,
  },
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
            <p className="mb-7 rounded-2xl border-[3px] border-navy bg-white/75 p-4 text-lg font-extrabold leading-relaxed text-navy shadow-[0_5px_0_rgba(11,37,69,0.25)]">
              100 Clash Royale strategies plus 50 quick rules every player should
              know. Learn to read the arena, trade elixir smartly and finish games
              on your terms.
            </p>
            <div className="mb-5 flex flex-wrap gap-3">
              <a
                href="https://www.amazon.com/-/es/Easy-Draw-Relaxing-ebook/dp/B0GX36BR33/"
                target="_blank"
                rel="noopener noreferrer"
                className="cr-btn cr-btn-gold cr-link inline-flex items-center gap-2 !text-black shadow-[0_5px_0_rgba(11,37,69,0.35)] transition-transform hover:-translate-y-0.5 hover:shadow-[0_7px_0_rgba(11,37,69,0.35)]"
              >
                <FaAmazon className="size-5 shrink-0" aria-hidden="true" />
                Buy on Amazon
              </a>
              <a
                href="/book/100-Clash-Royale-Strategies.pdf"
                download
                className="cr-btn cr-link inline-flex items-center gap-2"
              >
                <FaFilePdf className="size-5 shrink-0" aria-hidden="true" />
                Free PDF download
              </a>
            </div>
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
        <div className="cr-container pb-12">
          <div className="rounded-3xl border-[3px] border-navy bg-cream/95 p-5 shadow-[0_8px_0_rgba(11,37,69,0.3)] sm:p-7">
            <h2 className="cr-subheading mb-2 text-center text-navy">What you will learn</h2>
            <p className="mx-auto mb-5 max-w-2xl text-center font-bold text-navy/75">Three skills that make every Clash Royale decision clearer.</p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-2xl border-[3px] border-navy bg-white p-5"
                style={{ boxShadow: `0 8px 0 ${pillar.color}` }}
              >
                <span className="grid size-11 place-items-center rounded-xl border-2 border-navy bg-gold text-navy" aria-hidden="true">
                  <pillar.icon className="size-6" />
                </span>
                <h3 className="mt-3 font-display text-2xl leading-tight text-navy">
                  {pillar.title}
                </h3>
                <p className="mb-0 mt-2 font-semibold text-navy/80">{pillar.text}</p>
              </article>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* SAMPLE STRATEGIES */}
      <section className="cr-section cr-panel" id="sample">
        <div className="cr-container">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-flex rounded-full border-2 border-gold/70 bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-gold">
              The strategy library
            </span>
            <h2 className="cr-heading mt-4">Make your next move count.</h2>
            <p className="mx-auto mb-0 max-w-2xl text-lg font-semibold leading-relaxed text-cream/90">
              Explore practical Clash Royale tactics, see how each play works, and choose the next skill to practice.
            </p>
          </div>
          <HomeStrategyCards strategies={STRATEGIES} />
          <div className="mt-10 flex flex-col items-center gap-3">
            <Link href="/strategies" className="cr-btn cr-btn-gold cr-link strategy-library-cta min-h-14 px-8 text-lg shadow-[0_7px_0_rgba(255,200,61,0.25)]">
              Explore the strategy library <span aria-hidden="true">→</span>
            </Link>
            <span className="text-sm font-semibold text-cream/75">Find a play. Learn the timing. Take it into your next match.</span>
          </div>
        </div>
      </section>

      {/* LEARNING TOOLS */}
      <section className="cr-section bg-muted/40" aria-labelledby="learning-tools-heading">
        <div className="cr-container">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <span className="learning-tools-eyebrow text-xs font-black uppercase tracking-[0.18em] text-[#1d6fb8]">More ways to improve</span>
              <h2 id="learning-tools-heading" className="cr-heading mt-2">Turn strategy into match skill.</h2>
              <p className="mb-0 text-lg font-semibold leading-relaxed text-foreground/85">Explore decks, prepare for matchups, learn card interactions, and practice the decisions that make every elixir count.</p>
            </div>
            <Link href="/learn" className="cr-btn cr-btn-gold cr-link">Visit the learning hub <span aria-hidden="true">→</span></Link>
          </div>
          <LearningTools compact />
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

    </main>
  );
}
