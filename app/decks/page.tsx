import type { Metadata } from "next";
import Link from "next/link";

import { LearningPage } from "@/components/learning-page";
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
  return (
    <LearningPage
      eyebrow="Deck library"
      title="Know what every card is doing."
      description="Start with a complete deck, understand each card's job, and follow a simple plan for building pressure and defending efficiently."
    >
      <div className="mb-8 max-w-3xl">
        <h2 className="cr-subheading mb-3 text-navy">Best decks this week</h2>
        <p className="mb-0 text-lg font-semibold leading-relaxed text-navy/75">A snapshot of high-performing decks from recent 1v1 battles. Meta lists change; use these as options to test, not guaranteed wins.</p>
      </div>
      <div className="mb-12 grid gap-5 xl:grid-cols-2">
        {BEST_DECKS.map((deck) => (
          <article key={deck.name} className="cr-card border-[3px] border-navy bg-white shadow-[0_8px_0_rgba(11,37,69,0.13)]">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-xs font-black uppercase tracking-[0.14em] text-[#1d6fb8]">{deck.archetype} · meta deck</span>
                <h3 className="mt-2 font-display text-2xl leading-tight text-navy">{deck.name}</h3>
              </div>
              <div className="rounded-xl border-2 border-navy bg-gold/40 px-3 py-2 text-center text-navy">
                <span className="block font-display text-2xl leading-none">{deck.winRate}</span>
                <span className="text-[10px] font-black uppercase tracking-wide">win rate</span>
              </div>
            </div>
            <div className="mb-4 flex flex-wrap gap-2 text-xs font-extrabold text-navy/70">
              <span className="rounded-full bg-cream px-3 py-1.5">{deck.battles} battles</span>
              <span className="rounded-full bg-cream px-3 py-1.5">{deck.averageElixir} average elixir</span>
              <span className="rounded-full bg-cream px-3 py-1.5">7-day sample</span>
            </div>
            <ul className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label={`${deck.name} cards`}>
              {deck.cards.map((card) => (
                <li key={card} className="flex min-h-14 items-center rounded-xl border-2 border-navy/10 bg-cream px-3 py-2 text-sm font-extrabold leading-tight text-navy">{card}</li>
              ))}
            </ul>
            <a href={deck.href} target="_blank" rel="noreferrer" className="font-extrabold text-[#1d6fb8] underline underline-offset-4">View live deck details <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
      <p className="mb-12 text-sm font-semibold text-muted-foreground">Snapshot from <a href="https://deckroyale.gg/best-decks" target="_blank" rel="noreferrer" className="underline underline-offset-2">DeckRoyale</a>: 1v1 battles over the 7 days through December 1, 2026. Win rate and sample size can shift as the meta changes.</p>

      <div className="mb-8 max-w-3xl">
        <h2 className="cr-subheading mb-3 text-navy">Classic decks from the strategy guide</h2>
        <p className="mb-0 text-lg font-semibold leading-relaxed text-navy/75">Average elixir is calculated from the eight cards shown. Use each deck as a learning example and adapt your decisions to the match in front of you.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {DECKS.map((deck) => {
          if (!deck.cards) return null;
          const averageElixir = deck.cards.reduce((total, card) => total + card.elixir, 0) / deck.cards.length;
          return (
            <article key={deck.number} className="cr-card border-[3px] border-navy bg-white shadow-[0_8px_0_rgba(11,37,69,0.13)]">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-[0.16em] text-[#1d6fb8]">{deck.badge} · Deck {String(deck.number).padStart(2, "0")}</span>
                  <h2 className="mt-2 font-display text-3xl leading-tight text-navy">{deck.name}</h2>
                </div>
                <span className="rounded-xl border-2 border-navy bg-gold/40 px-3 py-2 text-center text-sm font-black text-navy">{averageElixir.toFixed(1)}<span className="block text-[10px] uppercase tracking-wide">avg elixir</span></span>
              </div>
              <p className="mb-5 font-semibold leading-relaxed text-navy/75">{deck.tag}</p>
              <ul className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label={`${deck.name} cards`}>
                {deck.cards.map((card) => (
                  <li key={card.name} className="flex min-h-[76px] flex-col justify-between rounded-xl border-2 border-navy/10 bg-cream p-3">
                    <span className="font-extrabold leading-tight text-navy">{card.name}</span>
                    <span className="mt-2 flex items-center justify-between gap-2 text-xs font-black uppercase text-navy/60"><span>{card.role}</span><span className="rounded-full bg-navy px-2 py-1 text-white">{card.elixir}</span></span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl bg-navy p-5 text-white">
                <h3 className="mb-2 font-display text-xl text-gold">Game plan</h3>
                <p className="mb-4 font-semibold leading-relaxed">{deck.idea}</p>
                <Link href={strategyPath(deck.number)} className="font-extrabold text-sky underline underline-offset-4">Open full strategy →</Link>
              </div>
            </article>
          );
        })}
      </div>
    </LearningPage>
  );
}
