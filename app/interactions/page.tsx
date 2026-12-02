import type { Metadata } from "next";
import Link from "next/link";

import { LearningPage } from "@/components/learning-page";
import { CARD_INTERACTIONS } from "@/lib/learning";
import { siteUrl } from "@/lib/site";
import { strategyPath } from "@/lib/strategies";

export const metadata: Metadata = {
  title: "Clash Royale Card Interactions",
  description: "Learn practical Clash Royale card pairings for defense, counter-pushes, bait, and protecting your win condition.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/interactions` } } : {}),
};

export default function InteractionsPage() {
  return (
    <LearningPage
      eyebrow="Card interactions"
      title="See how one card changes another."
      description="Learn what a pairing is meant to accomplish, when it can help, and the decision behind it. Timing, placement, and the opponent's response still matter."
    >
      <div className="mb-8 max-w-3xl">
        <h2 className="cr-subheading mb-3 text-navy">Pairings that teach a useful decision</h2>
        <p className="mb-0 text-lg font-semibold leading-relaxed text-navy/75">These examples come from the decks in the library. Treat them as patterns to understand, then adjust to the cards and positions in your match.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {CARD_INTERACTIONS.map((interaction) => (
          <article key={interaction.title} className="cr-card flex flex-col border-[3px] border-navy bg-white shadow-[0_7px_0_rgba(11,37,69,0.12)]">
            <span className="mb-4 self-start rounded-full border-2 border-navy/15 bg-gold/30 px-3 py-1 text-xs font-black uppercase tracking-wide text-navy">{interaction.kind}</span>
            <h2 className="font-display text-2xl leading-tight text-navy">{interaction.title}</h2>
            <p className="mt-3 flex-1 font-semibold leading-relaxed text-navy/75">{interaction.description}</p>
            <div className="mb-5 rounded-xl bg-navy p-4 text-white">
              <p className="mb-1 text-xs font-black uppercase tracking-wide text-gold">The lesson</p>
              <p className="mb-0 font-extrabold">{interaction.lesson}</p>
            </div>
            <Link href={strategyPath(interaction.strategy)} className="font-extrabold text-[#1d6fb8] underline underline-offset-4">See the full deck plan →</Link>
          </article>
        ))}
      </div>
    </LearningPage>
  );
}
