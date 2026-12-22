import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

import { StrategyDetail } from "@/components/strategy-browser";
import { StrategyOneSimulation } from "@/components/strategy-one-simulation";
import { STRATEGIES, strategySlug } from "@/lib/strategies";
import { siteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return STRATEGIES.map((strategy) => ({ slug: strategySlug(strategy) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const strategy = STRATEGIES.find((item) => strategySlug(item) === slug);

  if (!strategy) return { title: "Strategy not found" };

  return {
    title: `${strategy.name} | Clash Royale Strategy`,
    description: strategy.idea,
    ...(siteUrl ? { alternates: { canonical: `${siteUrl}/strategies/${slug}` } } : {}),
  };
}

export default async function StrategyPage({ params }: Props) {
  const { slug } = await params;
  const index = STRATEGIES.findIndex((item) => strategySlug(item) === slug);
  if (index < 0) notFound();

  const strategy = STRATEGIES[index];
  const previous = STRATEGIES[index - 1];
  const next = STRATEGIES[index + 1];

  return (
    <main>
      {strategy.number === 1 ? (
        <section className="min-h-[100svh] p-2">
          <div className="mx-auto min-h-[calc(100svh-1rem)] max-w-[1600px]">
            <StrategyOneSimulation />
          </div>
        </section>
      ) : (
      <>
      <section className="cr-hero">
        <div className="cr-container">
          <div className="max-w-4xl rounded-3xl border-2 border-white/25 bg-navy/90 p-6 shadow-[0_14px_40px_rgba(4,18,38,0.38)] backdrop-blur-sm sm:p-9">
            <Link href="/strategies" className="cr-link mb-5 inline-flex items-center gap-2 font-extrabold text-gold hover:text-white">
              <ArrowLeft className="size-4" aria-hidden="true" /> All strategies
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <span className="cr-eyebrow">Strategy {String(strategy.number).padStart(2, "0")}</span>
              <span className="rounded-full border-2 border-gold/70 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-gold">{strategy.badge}</span>
            </div>
            <h1 className="cr-heading mt-5 text-white">{strategy.name}</h1>
            <p className="cr-intro mb-0 max-w-[760px] text-cream/95">{strategy.tag}</p>
          </div>
        </div>
      </section>

      <section className="cr-section">
        <div className="cr-container">
          <div className="cr-card border-2 border-navy/10 bg-white p-5 sm:p-8">
            <p className="mb-6 max-w-4xl text-lg font-semibold leading-relaxed text-foreground">{strategy.idea}</p>
            <StrategyDetail strategy={strategy} />
          </div>

          <nav className="mt-8 grid gap-4 sm:grid-cols-2" aria-label="Browse strategies">
            {previous ? (
              <Link href={`/strategies/${strategySlug(previous)}`} className="cr-card cr-link border-2 border-navy/10 bg-white p-4 font-extrabold text-navy hover:border-navy">
                <span className="mb-1 flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground"><ArrowLeft className="size-4" aria-hidden="true" /> Previous strategy</span>
                {previous.name}
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/strategies/${strategySlug(next)}`} className="cr-card cr-link border-2 border-navy/10 bg-white p-4 text-right font-extrabold text-navy hover:border-navy">
                <span className="mb-1 flex items-center justify-end gap-2 text-xs uppercase tracking-wide text-muted-foreground">Next strategy <ArrowRight className="size-4" aria-hidden="true" /></span>
                {next.name}
              </Link>
            )}
          </nav>
        </div>
      </section>
      </>
      )}
    </main>
  );
}
