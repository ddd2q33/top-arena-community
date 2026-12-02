import type { Metadata } from "next";

import { StrategyBrowser } from "@/components/strategy-browser";
import { STRATEGIES } from "@/lib/strategies";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clash Royale Strategies & Deck Guides",
  description:
    "Explore Clash Royale strategies, from reading the arena to classic decks like Hog 2.6 Cycle, Log Bait, Golem Beatdown and X-Bow Siege. Search by deck, tag or card.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/strategies` } } : {}),
};

export default function StrategiesPage() {
  return (
    <main>
      <section className="cr-hero">
        <div className="cr-container">
          <div className="max-w-4xl rounded-3xl border-2 border-white/25 bg-navy/90 p-6 shadow-[0_14px_40px_rgba(4,18,38,0.38)] backdrop-blur-sm sm:p-9">
            <span className="cr-eyebrow">The playbook</span>
            <h1 className="cr-heading mt-5 text-white">
              Every match starts with a better decision.
            </h1>
            <p className="cr-intro mb-0 max-w-[760px] text-cream/95">
              Classic decks and core principles from the 100 Clash Royale
              Strategies guide. Search by card, compare styles, and open any
              strategy for the full game plan.
            </p>
          </div>
        </div>
      </section>

      <section className="cr-section" id="library">
        <div className="cr-container">
          <StrategyBrowser strategies={STRATEGIES} />
        </div>
      </section>

    </main>
  );
}
