import type { Metadata } from "next";

import { MatchupGuides } from "@/components/matchup-guides";
import { MATCHUPS } from "@/lib/learning";
import { siteUrl } from "@/lib/site";
import { strategyPath } from "@/lib/strategies";

export const metadata: Metadata = {
  title: "Clash Royale Matchup Guides",
  description: "Study matchup notes for classic Clash Royale decks and learn what to protect, track, and punish in each game.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/matchups` } } : {}),
};

export default function MatchupsPage() {
  const matchups = MATCHUPS.map((matchup) => ({
    ...matchup,
    href: strategyPath(matchup.strategy.number),
  }));

  return <MatchupGuides matchups={matchups} />;
}
