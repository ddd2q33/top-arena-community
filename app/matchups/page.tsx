import type { Metadata } from "next";
import Link from "next/link";

import { LearningPage } from "@/components/learning-page";
import { MATCHUPS } from "@/lib/learning";
import { siteUrl } from "@/lib/site";
import { strategyPath } from "@/lib/strategies";

export const metadata: Metadata = {
  title: "Clash Royale Matchup Guides",
  description: "Study matchup notes for classic Clash Royale decks and learn what to protect, track, and punish in each game.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/matchups` } } : {}),
};

const VERDICTS = {
  "+": { label: "Favorable plan", style: "border-emerald-700 bg-emerald-50 text-emerald-950" },
  "=": { label: "Even matchup", style: "border-blue bg-sky/20 text-navy" },
  "-": { label: "Play carefully", style: "border-red-700 bg-red-50 text-red-950" },
} as const;

export default function MatchupsPage() {
  return (
    <LearningPage
      eyebrow="Matchup guides"
      title="Play the opponent, not just your deck."
      description="A matchup changes which cards you protect, which lane you pressure, and when you commit your win condition. Use these notes as a starting plan."
    >
      <div className="mb-8 max-w-3xl">
        <h2 className="cr-subheading mb-3 text-navy">Matchup notes from the strategy library</h2>
        <p className="mb-0 text-lg font-semibold leading-relaxed text-navy/75">These are strategic starting points, not guaranteed outcomes. Track the opponent's cards and adjust your plan as the match develops.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {MATCHUPS.map(({ strategy, opponent, verdict, note }, index) => {
          const result = VERDICTS[verdict];
          return (
            <article key={`${strategy.number}-${opponent}-${index}`} className="cr-card border-2 border-navy/15 bg-white p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-black uppercase tracking-[0.12em] text-[#1d6fb8]">{strategy.name}</span>
                <span className={`rounded-full border-2 px-3 py-1 text-xs font-black uppercase tracking-wide ${result.style}`}>{result.label}</span>
              </div>
              <h2 className="mb-2 font-display text-2xl text-navy">vs. {opponent}</h2>
              <p className="mb-4 font-semibold leading-relaxed text-navy/75">Focus: {note}.</p>
              <Link href={strategyPath(strategy.number)} className="font-extrabold text-[#1d6fb8] underline underline-offset-4">Review the {strategy.name} plan →</Link>
            </article>
          );
        })}
      </div>
    </LearningPage>
  );
}
