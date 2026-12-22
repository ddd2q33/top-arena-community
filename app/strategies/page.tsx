import type { Metadata } from "next";

import { StrategyBrowser } from "@/components/strategy-browser";
import { STRATEGIES } from "@/lib/strategies";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clash Royale Strategies & Deck Guides",
  description:
    "Study all 100 principles from the Clash Royale strategy guide, then explore classic decks. Search by name, style or card.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/strategies` } } : {}),
};

export default function StrategiesPage() {
  return (
    <main>
      <section className="cr-section" id="library">
        <div className="cr-container">
          <StrategyBrowser strategies={STRATEGIES} />
        </div>
      </section>

    </main>
  );
}
