import type { Metadata } from "next";

import { CardBrowser } from "@/components/card-browser";
import { CardCatalogStats } from "@/components/card-catalog-stats";
import { CARD_CATALOG, EVOLUTIONS, HEROES, TOWER_TROOPS } from "@/lib/card-catalog";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Clash Royale Cards",
  description: "Browse every Clash Royale card by rarity, including Tower Troops, Evolutions, and Heroes.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/cards` } } : {}),
};

export default function CardsPage() {
  return (
    <main>
      <section className="cr-section !px-0">
        <div className="card-catalog mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <CardCatalogStats
            standardCards={CARD_CATALOG.length - TOWER_TROOPS.length}
            towerTroops={TOWER_TROOPS.length}
            evolutions={EVOLUTIONS.length}
            heroes={HEROES.length}
          />
          <CardBrowser />
        </div>
      </section>
    </main>
  );
}
