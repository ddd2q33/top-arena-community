import type { Metadata } from "next";

import { DeckLibrary } from "@/components/deck-library";
import { BEST_DECKS } from "@/lib/best-decks";
import { DECKS } from "@/lib/learning";
import { siteUrl } from "@/lib/site";
import { strategyPath } from "@/lib/strategies";

export const metadata: Metadata = {
  title: "Clash Royale Deck Library",
  description: "Explore classic Clash Royale decks with card roles, average elixir, and a clear plan for offense and defense.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/decks` } } : {}),
};

export default function DecksPage() {
  const classicDecks = DECKS.map((deck) => ({ ...deck, href: strategyPath(deck.number) }));
  return <DeckLibrary metaDecks={BEST_DECKS} classicDecks={classicDecks} />;
}
