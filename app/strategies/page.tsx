import type { Metadata } from "next";
import Link from "next/link";

import { StrategyBrowser } from "@/components/strategy-browser";
import { STRATEGIES } from "@/lib/strategies";

export const metadata: Metadata = {
  title: "Strategy Library",
  description:
    "Browse Clash Royale decks and core strategies: Hog 2.6 Cycle, Log Bait, Golem Beatdown, X-Bow Siege and six fundamentals from the 100 Clash Royale Strategies guide. Search by name, tag or card.",
};

export default function StrategiesPage() {
  return (
    <main>
      <section className="cr-hero">
        <div className="cr-container">
          <span className="cr-eyebrow">The playbook</span>
          <h1 className="cr-heading mt-5 text-navy [text-shadow:0_3px_0_rgba(255,255,255,0.35)]">
            Every match starts with a better decision.
          </h1>
          <p className="cr-intro mb-0 max-w-[760px] text-navy">
            Classic decks and core principles from the 100 Clash Royale
            Strategies guide. Search by card, compare styles, and open any
            strategy for the full game plan.
          </p>
        </div>
      </section>

      <section className="cr-section" id="library">
        <div className="cr-container">
          <div className="mb-8">
            <span className="cr-eyebrow">Browse the library</span>
            <h2 className="cr-subheading mt-5">Find your next play</h2>
            <p className="cr-intro mb-0">
              {STRATEGIES.length} strategies in the browser: four classic decks
              and six fundamentals. Filter by style, then open a card to read
              the idea, cards, lane plan and matchups.
            </p>
          </div>
          <StrategyBrowser strategies={STRATEGIES} />
        </div>
      </section>

      <section className="cr-section cr-panel">
        <div className="cr-container text-center">
          <h2 className="cr-heading">Ready for all 100 strategies?</h2>
          <p className="cr-intro mx-auto mb-8 text-cream">
            The full visual guide collects every strategy and quick rule, with
            clear diagrams you can study between matches.
          </p>
          <Link href="/#subscribe" className="cr-btn cr-btn-gold cr-link">
            Get the free guide
          </Link>
        </div>
      </section>
    </main>
  );
}
