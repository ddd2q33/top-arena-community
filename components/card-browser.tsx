"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { X } from "lucide-react";
import Image from "next/image";

import { CARD_CATALOG, CARD_RARITIES, EVOLUTIONS, HEROES, type CardRarity } from "@/lib/card-catalog";
import { useSiteLanguage } from "@/components/site-language-provider";
import type { LanguageKey } from "@/lib/site-language";

type CardFilter = "All cards" | CardRarity | "Evolutions" | "Heroes";
type ArchersForm = "base" | "evolution" | "merge";

const RARITY_STYLE: Record<CardRarity, string> = {
  Common: "border-slate-300 bg-slate-100 text-slate-700",
  Rare: "border-blue-300 bg-blue-100 text-blue-800",
  Epic: "border-violet-300 bg-violet-100 text-violet-800",
  Legendary: "border-amber-300 bg-amber-100 text-amber-800",
  Champion: "border-red-300 bg-red-100 text-red-800",
  "Tower Troop": "border-cyan-300 bg-cyan-100 text-cyan-800",
};

const RARITY_TRANSLATION: Record<CardRarity, LanguageKey> = {
  Common: "common", Rare: "rare", Epic: "epic", Legendary: "legendary", Champion: "champion", "Tower Troop": "towerTroop",
};

export function CardBrowser() {
  const { t } = useSiteLanguage();
  const [filter, setFilter] = useState<CardFilter>("All cards");
  const [query, setQuery] = useState("");
  const [archersForm, setArchersForm] = useState<ArchersForm>("base");
  const [electroSpiritOpen, setElectroSpiritOpen] = useState(false);
  const electroSpiritCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!electroSpiritOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setElectroSpiritOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    electroSpiritCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [electroSpiritOpen]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return CARD_CATALOG.filter((card) => {
      let matchesFilter = filter === "All cards";
      if (filter === "Evolutions") matchesFilter = EVOLUTIONS.includes(card.name);
      else if (filter === "Heroes") matchesFilter = HEROES.includes(card.name);
      else if (filter !== "All cards") matchesFilter = card.rarity === filter;
      return matchesFilter && (!needle || card.name.toLowerCase().includes(needle));
    });
  }, [filter, query]);

  const variantResults = useMemo(() => {
    if (filter !== "Evolutions" && filter !== "Heroes") return [];
    const names = filter === "Evolutions" ? EVOLUTIONS : HEROES;
    const needle = query.trim().toLowerCase();
    return names.filter((name) => !needle || name.toLowerCase().includes(needle));
  }, [filter, query]);

  const count = filter === "Evolutions" || filter === "Heroes" ? variantResults.length : results.length;
  const filters: CardFilter[] = ["All cards", ...CARD_RARITIES, "Evolutions", "Heroes"];
  const hasActiveFilters = filter !== "All cards" || query.trim() !== "";
  const filterLabel = (value: CardFilter) => {
    if (value === "All cards") return t("allCards");
    if (value === "Evolutions") return t("evolutions");
    if (value === "Heroes") return t("heroes");
    return t(RARITY_TRANSLATION[value]);
  };
  const electroSpiritStats: [LanguageKey, string][] = [
    ["hitpoints", "215"], ["damage", "99"], ["stunDuration", "0.5 sec"], ["movementSpeed", t("veryFast")],
    ["range", "2.5 tiles"], ["chainRange", "3 tiles"], ["targets", t("airAndGround")], ["maximumChainTargets", "9"],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-8 lg:items-start">
      <aside className="cr-card h-fit border-2 border-navy/10 bg-white p-5 lg:sticky lg:top-28" aria-labelledby="card-filters-heading">
        <div className="mb-4">
          <h2 id="card-filters-heading" className="mb-1 font-display text-2xl text-navy">{t("categories")}</h2>
          <p className="mb-0 text-sm font-semibold text-muted-foreground">{t("filterByRarity")}</p>
        </div>
        <div className="space-y-2" role="group" aria-labelledby="card-filters-heading">
          {filters.map((option) => {
            const active = filter === option;
            const optionCount = option === "All cards" ? CARD_CATALOG.length : option === "Evolutions" ? EVOLUTIONS.length : option === "Heroes" ? HEROES.length : CARD_CATALOG.filter((card) => card.rarity === option).length;
            return (
              <button key={option} type="button" aria-pressed={active} onClick={() => setFilter(option)} className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-2.5 text-left font-extrabold transition-colors ${active ? "border-navy bg-navy text-gold" : "border-navy/10 bg-cream text-navy hover:border-navy"}`}>
                <span>{filterLabel(option)}</span>
                <span className={`min-w-8 rounded-full px-2 py-0.5 text-center text-xs ${active ? "bg-white/15 text-gold" : "bg-navy/5 text-navy/65"}`}>{optionCount}</span>
              </button>
            );
          })}
        </div>
        {hasActiveFilters && <button type="button" onClick={() => { setFilter("All cards"); setQuery(""); }} className="mt-5 font-extrabold text-navy underline decoration-2 underline-offset-4">{t("clearFilters")}</button>}
      </aside>

      <section className="min-w-0" aria-label="Card results">
        <div className="cr-card mb-5 border-2 border-navy/10 bg-white p-5 sm:p-6">
          <label htmlFor="card-search" className="mb-2 block font-extrabold text-navy">{t("searchCards")}</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-navy/55" aria-hidden="true" />
            <input id="card-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("searchPlaceholder")} className="cr-input w-full pl-12" />
          </div>
        </div>

        <p className="mb-5 font-bold text-muted-foreground" aria-live="polite">{t("showing")} {count} {filterLabel(filter).toLowerCase()}</p>
      {count === 0 ? (
        <div className="cr-card text-center"><p className="mb-1 font-display text-2xl text-navy">{t("noCardsFound")}</p><p className="mb-0 font-semibold text-muted-foreground">{t("tryAnotherCategory")}</p></div>
      ) : (
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-2 lg:gap-5 2xl:grid-cols-3">
          {(filter === "Evolutions" || filter === "Heroes" ? variantResults.map((name) => ({ name, rarity: CARD_CATALOG.find((card) => card.name === name)?.rarity ?? "Common" as CardRarity })) : results).map((card) => {
            const isEvolution = EVOLUTIONS.includes(card.name);
            const isHero = HEROES.includes(card.name);

            if (card.name === "Electro Spirit") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setElectroSpiritOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/electro-spirit.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Electro Spirit</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                      <span className="mt-3 block text-xs font-extrabold text-[#1d6fb8] underline underline-offset-2">{t("openCardDetails")}</span>
                    </span>
                  </button>
                </li>
              );
            }

            return (
              <li key={`${filter}-${card.name}`} className="cr-card flex min-h-28 items-center gap-3 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 sm:gap-4 lg:p-5">
                <div className="flex w-full items-center gap-3 sm:gap-4">
                {card.name === "Archers" ? (
                  <span className="flex shrink-0 flex-col items-center gap-1.5">
                    <Image
                      src={archersForm === "evolution" ? "/cards/archers-evolution.webp" : archersForm === "merge" ? "/cards/archers-merge-tactics.webp" : "/cards/archers.webp"}
                      width={460}
                      height={568}
                      alt=""
                      className="h-14 w-12 rounded-xl border-2 border-navy/10 object-cover sm:h-16 sm:w-14"
                    />
                    <span className="flex items-center gap-1" aria-label="Archers transformations">
                      <button
                        type="button"
                        title="Show Archers Evolution"
                        aria-label="Show Archers Evolution"
                        aria-pressed={archersForm === "evolution"}
                        onClick={() => setArchersForm(archersForm === "evolution" ? "base" : "evolution")}
                        className={`grid size-7 place-items-center rounded-lg border-2 bg-white transition-transform hover:scale-110 ${archersForm === "evolution" ? "border-violet-700 shadow-[0_0_0_2px_rgba(109,40,217,0.2)]" : "border-navy/15"}`}
                      >
                        <Image src="/cards/evolution-symbol.webp" width={28} height={28} alt="" className="size-5 object-contain" />
                      </button>
                      <button
                        type="button"
                        title="Show Archers Merge Tactics form"
                        aria-label="Show Archers Merge Tactics form"
                        aria-pressed={archersForm === "merge"}
                        onClick={() => setArchersForm(archersForm === "merge" ? "base" : "merge")}
                        className={`grid size-7 place-items-center rounded-lg border-2 bg-white transition-transform hover:scale-110 ${archersForm === "merge" ? "border-amber-500 shadow-[0_0_0_2px_rgba(245,158,11,0.22)]" : "border-navy/15"}`}
                      >
                        <Image src="/cards/mergestaticstart.webp" width={28} height={28} alt="" className="size-5 object-contain" />
                      </button>
                    </span>
                  </span>
                ) : (
                  <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-xl border-2 font-display text-xl sm:size-14 sm:text-2xl ${RARITY_STYLE[card.rarity]}`}>{card.name.split(/\s+/).map((word) => word[0]).join("").slice(0, 2)}</span>
                )}
                <span className="min-w-0">
                  <span className="block break-words font-extrabold leading-tight text-navy">{card.name}</span>
                  {card.name === "Archers" && archersForm !== "base" && <span className="mt-1 block text-[10px] font-black uppercase tracking-wide text-violet-700">{archersForm === "evolution" ? "Evolution form" : "Merge Tactics form"}</span>}
                  <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                  {(isEvolution || isHero) && filter !== "Evolutions" && filter !== "Heroes" && <span className="mt-2 flex flex-wrap gap-1">{isEvolution && <span className="rounded-full bg-violet-700 px-2 py-0.5 text-[10px] font-black uppercase text-white">Evo</span>}{isHero && <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase text-navy">Hero</span>}</span>}
                  {(filter === "Evolutions" || filter === "Heroes") && <span className="mt-2 block text-[10px] font-black uppercase tracking-wide text-navy/55">{filter.slice(0, -1)} form</span>}
                </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {electroSpiritOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="electro-spirit-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setElectroSpiritOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={electroSpiritCloseRef} type="button" onClick={() => setElectroSpiritOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/electro-spirit-preview.webp" width={624} height={405} alt="Electro Spirit jumping into a battle and chaining an electric attack" className="aspect-[624/405] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-blue-300 bg-blue-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-blue-800">{t("common")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="electro-spirit-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Electro Spirit</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("electroSpiritDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {electroSpiritStats.map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/electro-spirit" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      <p className="mt-8 text-sm font-semibold text-muted-foreground">Card names and variant availability: <a href="https://www.royaletools.com/cards" target="_blank" rel="noreferrer" className="underline underline-offset-2">RoyaleTools</a>, checked November 20, 2026. Includes 123 standard cards and 4 Tower Troops. Evolutions and Heroes are alternate forms of existing cards.</p>
      </section>
    </div>
  );
}
