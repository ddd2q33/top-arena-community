import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Crosshair, Users, Zap } from "lucide-react";

import { LearningPage } from "@/components/learning-page";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Top Arena Community",
  description:
    "A fan-made Clash Royale community built to help players understand the game, sharpen their decisions and reach their full potential.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/about` } } : {}),
};

const PILLARS = [
  {
    icon: Crosshair,
    title: "Play with a plan",
    text: "Learn to read matchups, manage elixir and make every move with a purpose.",
  },
  {
    icon: BookOpen,
    title: "Keep learning",
    text: "Explore practical strategies, deck ideas, card guides and lessons you can use in real matches.",
  },
  {
    icon: Zap,
    title: "Reach your potential",
    text: "Build better habits, adapt under pressure and keep improving one decision at a time.",
  },
];

export default function AboutPage() {
  return (
    <LearningPage
      eyebrow="About our community"
      title="Built by fans. Made for players who want to improve."
      description="Top Arena Community is an independent Clash Royale fan project. We turn experience, clear explanations and practical tools into resources that help players enjoy the game more and play it better."
    >
      <section className="cr-card mb-8 border-[3px] border-navy bg-white p-6 sm:p-9">
        <p className="mb-3 text-sm font-black uppercase tracking-[0.16em] text-navy/55">Our mission</p>
        <h2 className="mb-4 max-w-3xl font-display text-3xl leading-tight text-navy sm:text-4xl">
          Help every player make their next move their best one.
        </h2>
        <p className="mb-0 max-w-3xl text-lg font-semibold leading-relaxed text-muted-foreground">
          We believe getting better should feel exciting, not overwhelming. Whether you are learning the fundamentals or refining competitive play, our goal is to make useful game knowledge easy to understand, practice and share.
        </p>
      </section>

      <section className="mb-10" aria-labelledby="about-pillars-heading">
        <h2 id="about-pillars-heading" className="mb-5 font-display text-3xl text-navy">What we are here to do</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="cr-card border-2 border-navy/10 bg-white p-5 sm:p-6">
              <span className="mb-4 grid size-12 place-items-center rounded-xl border-2 border-navy bg-gold text-navy">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mb-2 font-display text-2xl text-navy">{title}</h3>
              <p className="mb-0 font-semibold leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cr-card border-[3px] border-navy bg-navy p-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
        <div>
          <span className="mb-2 flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-gold">
            <Users className="size-4" aria-hidden="true" /> Learn with us
          </span>
          <h2 className="mb-2 font-display text-3xl">Find your next way to improve.</h2>
          <p className="mb-0 max-w-2xl font-semibold leading-relaxed text-white/75">
            Browse the strategy library or explore all the learning tools made for your next match.
          </p>
        </div>
        <div className="mt-5 flex shrink-0 flex-wrap gap-3 sm:mt-0">
          <Link href="/strategies" className="cr-btn cr-btn-gold cr-link inline-flex items-center gap-2">
            Explore strategies <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/learn" className="cr-btn cr-link">Learning tools</Link>
        </div>
      </section>

      <p className="mt-8 text-sm font-semibold text-muted-foreground">
        Top Arena Community is an unofficial fan-made project. It is not affiliated with, endorsed by, or sponsored by Supercell. Clash Royale and its assets are trademarks of Supercell.
      </p>
    </LearningPage>
  );
}
