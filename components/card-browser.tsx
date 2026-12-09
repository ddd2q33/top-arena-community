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
  const [fireSpiritOpen, setFireSpiritOpen] = useState(false);
  const [iceSpiritOpen, setIceSpiritOpen] = useState(false);
  const [skeletonsOpen, setSkeletonsOpen] = useState(false);
  const [batsOpen, setBatsOpen] = useState(false);
  const [berserkerOpen, setBerserkerOpen] = useState(false);
  const [bomberOpen, setBomberOpen] = useState(false);
  const [giantSnowballOpen, setGiantSnowballOpen] = useState(false);
  const [giantSnowballForm, setGiantSnowballForm] = useState<"base" | "evolution">("base");
  const [goblinsOpen, setGoblinsOpen] = useState(false);
  const [spearGoblinsOpen, setSpearGoblinsOpen] = useState(false);
  const [zapOpen, setZapOpen] = useState(false);
  const [firecrackerOpen, setFirecrackerOpen] = useState(false);
  const [goblinGangOpen, setGoblinGangOpen] = useState(false);
  const [cannonOpen, setCannonOpen] = useState(false);
  const [arrowsOpen, setArrowsOpen] = useState(false);
  const [knightOpen, setKnightOpen] = useState(false);
  const [minionsOpen, setMinionsOpen] = useState(false);
  const [royalDeliveryOpen, setRoyalDeliveryOpen] = useState(false);
  const [skeletonBarrelOpen, setSkeletonBarrelOpen] = useState(false);
  const [mortarOpen, setMortarOpen] = useState(false);
  const electroSpiritCloseRef = useRef<HTMLButtonElement>(null);
  const fireSpiritCloseRef = useRef<HTMLButtonElement>(null);
  const iceSpiritCloseRef = useRef<HTMLButtonElement>(null);
  const skeletonsCloseRef = useRef<HTMLButtonElement>(null);
  const batsCloseRef = useRef<HTMLButtonElement>(null);
  const berserkerCloseRef = useRef<HTMLButtonElement>(null);
  const bomberCloseRef = useRef<HTMLButtonElement>(null);
  const giantSnowballCloseRef = useRef<HTMLButtonElement>(null);
  const goblinsCloseRef = useRef<HTMLButtonElement>(null);
  const spearGoblinsCloseRef = useRef<HTMLButtonElement>(null);
  const zapCloseRef = useRef<HTMLButtonElement>(null);
  const firecrackerCloseRef = useRef<HTMLButtonElement>(null);
  const goblinGangCloseRef = useRef<HTMLButtonElement>(null);
  const cannonCloseRef = useRef<HTMLButtonElement>(null);
  const arrowsCloseRef = useRef<HTMLButtonElement>(null);
  const knightCloseRef = useRef<HTMLButtonElement>(null);
  const minionsCloseRef = useRef<HTMLButtonElement>(null);
  const royalDeliveryCloseRef = useRef<HTMLButtonElement>(null);
  const skeletonBarrelCloseRef = useRef<HTMLButtonElement>(null);
  const mortarCloseRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!fireSpiritOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFireSpiritOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    fireSpiritCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [fireSpiritOpen]);

  useEffect(() => {
    if (!iceSpiritOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIceSpiritOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    iceSpiritCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [iceSpiritOpen]);

  useEffect(() => {
    if (!skeletonsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkeletonsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    skeletonsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [skeletonsOpen]);

  useEffect(() => {
    if (!batsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBatsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    batsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [batsOpen]);

  useEffect(() => {
    if (!berserkerOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBerserkerOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    berserkerCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [berserkerOpen]);

  useEffect(() => {
    if (!bomberOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBomberOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    bomberCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [bomberOpen]);

  useEffect(() => {
    if (!giantSnowballOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGiantSnowballOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    giantSnowballCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [giantSnowballOpen]);

  useEffect(() => {
    if (!goblinsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoblinsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goblinsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goblinsOpen]);

  useEffect(() => {
    if (!spearGoblinsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSpearGoblinsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    spearGoblinsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [spearGoblinsOpen]);

  useEffect(() => {
    if (!zapOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZapOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    zapCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [zapOpen]);

  useEffect(() => {
    if (!firecrackerOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFirecrackerOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    firecrackerCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [firecrackerOpen]);

  useEffect(() => {
    if (!goblinGangOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoblinGangOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goblinGangCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goblinGangOpen]);

  useEffect(() => {
    if (!cannonOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCannonOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    cannonCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [cannonOpen]);

  useEffect(() => {
    if (!arrowsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setArrowsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    arrowsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [arrowsOpen]);

  useEffect(() => {
    if (!knightOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setKnightOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    knightCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [knightOpen]);

  useEffect(() => {
    if (!minionsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMinionsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    minionsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [minionsOpen]);

  useEffect(() => {
    if (!royalDeliveryOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRoyalDeliveryOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    royalDeliveryCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [royalDeliveryOpen]);

  useEffect(() => {
    if (!mortarOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMortarOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    mortarCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [mortarOpen]);

  useEffect(() => {
    if (!skeletonBarrelOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkeletonBarrelOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    skeletonBarrelCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [skeletonBarrelOpen]);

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
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Fire Spirit") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setFireSpiritOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/fire-spirit.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Fire Spirit</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Ice Spirit") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setIceSpiritOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/ice-spirit.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Ice Spirit</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Skeletons") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSkeletonsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/skeletons.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Skeletons</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Bats") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setBatsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/bats.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Bats</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Berserker") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setBerserkerOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/berserker.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Berserker</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Bomber") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setBomberOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/bomber.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Bomber</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Giant Snowball") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <div className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <button type="button" onClick={() => setGiantSnowballOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                      <Image src={giantSnowballForm === "evolution" ? "/cards/giant-snowball-evolution.webp" : "/cards/giant-snowball.webp"} width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-extrabold leading-tight text-navy">Giant Snowball</span>
                        {giantSnowballForm === "evolution" && <span className="mt-1 block text-[10px] font-black uppercase tracking-wide text-violet-700">Evolution form</span>}
                        <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                      </span>
                    </button>
                  </div>
                  {giantSnowballForm === "evolution" && (
                    <span className="mt-2 flex items-center gap-1">
                      <button
                        type="button"
                        title="Show Giant Snowball base form"
                        aria-label="Show Giant Snowball base form"
                        aria-pressed={false}
                        onClick={() => setGiantSnowballForm("base")}
                        className="grid size-7 place-items-center rounded-lg border-2 bg-white transition-transform hover:scale-110 border-navy/15"
                      >
                        <Image src="/cards/evolution-symbol.webp" width={28} height={28} alt="" className="size-5 object-contain" />
                      </button>
                    </span>
                  )}
                </li>
              );
            }

            if (card.name === "Goblins") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGoblinsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/goblins.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Goblins</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Spear Goblins") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSpearGoblinsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/spear-goblins.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Spear Goblins</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Zap") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setZapOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/zap.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Zap</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Firecracker") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setFirecrackerOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/firecracker.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Firecracker</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Goblin Gang") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGoblinGangOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/goblin-gang.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Goblin Gang</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Cannon") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setCannonOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/cannon.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Cannon</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Arrows") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setArrowsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/arrows.png" width={255} height={320} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Arrows</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Knight") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setKnightOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/knight.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Knight</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Minions") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMinionsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/minions.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Minions</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Royal Delivery") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRoyalDeliveryOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/royal-delivery.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Royal Delivery</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Mortar") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMortarOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/mortar.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Mortar</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Skeleton Barrel") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSkeletonBarrelOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/skeleton-barrel.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Skeleton Barrel</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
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
      {fireSpiritOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="fire-spirit-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setFireSpiritOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={fireSpiritCloseRef} type="button" onClick={() => setFireSpiritOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/fire-spirit-preview.webp" width={624} height={444} alt="Fire Spirit jumping into a Clash Royale battle" className="aspect-[624/444] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="fire-spirit-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Fire Spirit</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">A fiery spirit that leaps onto nearby enemies and explodes, dealing area damage.</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "215"], ["damage", "215"], ["movementSpeed", t("veryFast")], ["range", "2.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/fire-spirit" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {iceSpiritOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="ice-spirit-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setIceSpiritOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={iceSpiritCloseRef} type="button" onClick={() => setIceSpiritOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/ice-spirit-preview.webp" width={670} height={412} alt="Ice Spirit jumping into a Clash Royale battle and freezing nearby enemies" className="aspect-[670/412] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-cyan-300 bg-cyan-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-cyan-800">{t("common")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="ice-spirit-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Ice Spirit</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("iceSpiritDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "215"], ["damage", "110"], ["freezeDuration", "1.1 sec"], ["movementSpeed", t("veryFast")], ["range", "2.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/ice-spirit" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {skeletonsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="skeletons-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSkeletonsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={skeletonsCloseRef} type="button" onClick={() => setSkeletonsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/skeletons-preview.webp" width={736} height={476} alt="Skeletons swarming enemies in a Clash Royale battle" className="aspect-[736/476] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="skeletons-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Skeletons</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("skeletonsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "81"], ["damage", "81"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("fast")], ["targets", t("ground")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/skeletons" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {batsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="bats-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBatsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={batsCloseRef} type="button" onClick={() => setBatsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/bats-preview.webp" width={896} height={580} alt="Bats flying into a Clash Royale battle" className="aspect-[896/580] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="bats-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Bats</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("batsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "81"], ["damage", "81"], ["hitSpeed", "1.2 sec"], ["movementSpeed", t("veryFast")], ["targets", t("airAndGround")], ["count", "5"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/bats" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {berserkerOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="berserker-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBerserkerOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={berserkerCloseRef} type="button" onClick={() => setBerserkerOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/berserker-preview.gif" width={766} height={486} alt="Berserker charging into a Clash Royale battle" className="aspect-[766/486] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("hero")} · 2 {t("elixir")}</span>
                <h2 id="berserker-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Berserker</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("berserkerDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "896"], ["damage", "102"], ["hitSpeed", "0.6 sec"], ["movementSpeed", t("fast")], ["range", "Short"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/berserker" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {bomberOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="bomber-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBomberOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={bomberCloseRef} type="button" onClick={() => setBomberOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/bomber-preview.webp" width={862} height={548} alt="Bomber dropping explosive bombs in a Clash Royale battle" className="aspect-[862/548] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="bomber-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Bomber</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("bomberDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "304"], ["damage", "212"], ["hitSpeed", "1.8 sec"], ["movementSpeed", "Medium"], ["range", "4.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/bomber" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {giantSnowballOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="giant-snowball-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGiantSnowballOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={giantSnowballCloseRef} type="button" onClick={() => setGiantSnowballOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/giant-snowball-preview.webp" width={752} height={481} alt="Giant Snowball rolling into battle and exploding" className="aspect-[752/481] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("spell")} · 2 {t("elixir")}</span>
                <h2 id="giant-snowball-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Giant Snowball</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t(giantSnowballForm === "evolution" ? "giantSnowballEvolutionDescription" : "giantSnowballDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["areaDamage", "179"], ["slowDuration", "3s"], ["range", giantSnowballForm === "evolution" ? "4" : "2.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/giant-snowball" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goblinsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="goblins-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoblinsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goblinsCloseRef} type="button" onClick={() => setGoblinsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/goblins-preview.webp" width={718} height={456} alt="Goblins swarming enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="goblins-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Goblins</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goblinsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "202"], ["damage", "125"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("veryFast")], ["range", "Short"], ["targets", t("ground")], ["count", "4"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/goblins" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {spearGoblinsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="spear-goblins-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSpearGoblinsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={spearGoblinsCloseRef} type="button" onClick={() => setSpearGoblinsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/spear-goblins-preview.gif" width={718} height={472} alt="" className="aspect-[718/472] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="spear-goblins-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Spear Goblins</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("spearGoblinsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "133"], ["damage", "81"], ["hitSpeed", "1.6 sec"], ["movementSpeed", t("veryFast")], ["range", "5"], ["targets", t("airAndGround")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/spear-goblins" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {zapOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="zap-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setZapOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={zapCloseRef} type="button" onClick={() => setZapOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/zap-preview.webp" width={718} height={456} alt="Zap exploding over enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("spell")} · 2 {t("elixir")}</span>
                <h2 id="zap-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Zap</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("zapDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["damage", "192"], ["stunDuration", "0.5s"], ["range", "2.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/zap" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {firecrackerOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="firecracker-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setFirecrackerOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={firecrackerCloseRef} type="button" onClick={() => setFirecrackerOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/firecracker-preview.webp" width={718} height={456} alt="Firecracker blasting enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="firecracker-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Firecracker</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("firecrackerDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "304"], ["areaDamage", "64"], ["hitSpeed", "3s"], ["movementSpeed", t("fast")], ["range", "6"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/firecracker" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goblinGangOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="goblin-gang-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoblinGangOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goblinGangCloseRef} type="button" onClick={() => setGoblinGangOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/goblin-gang-preview.webp" width={718} height={523} alt="Goblin Gang swarming enemies in a Clash Royale battle" className="aspect-[718/523] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="goblin-gang-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Goblin Gang</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goblinGangDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "202"], ["damage", "125"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("veryFast")], ["range", "Short"], ["targets", t("ground")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/goblin-gang" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {cannonOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="cannon-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setCannonOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={cannonCloseRef} type="button" onClick={() => setCannonOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/cannon-preview.webp" width={718} height={457} alt="" className="aspect-[718/457] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("building")} · 3 {t("elixir")}</span>
                <h2 id="cannon-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Cannon</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("cannonDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "824"], ["damage", "202"], ["hitSpeed", "1s"], ["range", "5.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/cannon" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {knightOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="knight-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setKnightOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={knightCloseRef} type="button" onClick={() => setKnightOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/knight-preview.webp" width={718} height={448} alt="Knight charging into battle in a Clash Royale battle" className="aspect-[718/448] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="knight-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Knight</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("knightDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1766"], ["damage", "202"], ["hitSpeed", "1.2 sec"], ["range", "Medium"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/knight" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {minionsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="minions-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMinionsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={minionsCloseRef} type="button" onClick={() => setMinionsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/minions-preview.webp" width={718} height={462} alt="Minions swarming enemies in a Clash Royale battle" className="aspect-[718/462] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="minions-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Minions</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("minionsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "230"], ["damage", "107"], ["hitSpeed", "1.2 sec"], ["movementSpeed", t("fast")], ["range", "2.5 tiles"], ["targets", t("airAndGround")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/minions" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {royalDeliveryOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="royal-delivery-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRoyalDeliveryOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={royalDeliveryCloseRef} type="button" onClick={() => setRoyalDeliveryOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/royal-delivery-preview.webp" width={718} height={453} alt="Royal Delivery hurling a troop onto the battlefield in a Clash Royale battle" className="aspect-[718/453] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("spell")} · 3 {t("elixir")}</span>
                <h2 id="royal-delivery-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Royal Delivery</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("royalDeliveryDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["areaDamage", "384"], ["range", "3"], ["hitpoints", "547"], ["damage", "133"], ["hitSpeed", "1.3 sec"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/royal-delivery" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {mortarOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="mortar-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMortarOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={mortarCloseRef} type="button" onClick={() => setMortarOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/mortar-preview.gif" width={718} height={470} alt="" className="aspect-[439/287] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("building")} · 4 {t("elixir")}</span>
                <h2 id="mortar-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Mortar</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("mortarDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1369"], ["areaDamage", "266"], ["hitSpeed", "4.7 sec"], ["range", "11.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/mortar" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {skeletonBarrelOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="skeleton-barrel-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSkeletonBarrelOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={skeletonBarrelCloseRef} type="button" onClick={() => setSkeletonBarrelOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/skeleton-barrel-preview.webp" width={335} height={217} alt="Skeleton Barrel rolling into battle and exploding" className="aspect-[335/217] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="skeleton-barrel-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Skeleton Barrel</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("skeletonBarrelDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "532"], ["damage", "163"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("fast")], ["range", "Short"], ["targets", t("ground")], ["count", "7"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/skeleton-barrel" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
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
