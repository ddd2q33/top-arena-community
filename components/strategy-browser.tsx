"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { StrategyOneSimulation } from "@/components/strategy-one-simulation";
import { StrategyArena } from "@/components/strategy-arena";
import { useSiteLanguage } from "@/components/site-language-provider";

import {
  STRATEGY_FILTERS,
  type Matchup,
  type Strategy,
  type StrategyFilter,
  strategySlug,
} from "@/lib/strategies";
import type { LanguageKey } from "@/lib/site-language";

const STRATEGY_FILTER_TRANSLATION: Record<StrategyFilter, LanguageKey> = {
  All: "all", Cycle: "cycle", Bait: "bait", Beatdown: "beatdown", Control: "control", Principles: "principles",
};

function DifficultyStars({ value }: { value: number }) {
  const { t } = useSiteLanguage();
  return (
    <span
      className="inline-flex items-center text-lg leading-none tracking-[0.08em] text-navy/70 dark:text-gold"
      role="img"
      aria-label={t("difficulty", { value })}
    >
      <span aria-hidden="true">
        {"★".repeat(value)}
        <span className="opacity-40">{"☆".repeat(5 - value)}</span>
      </span>
    </span>
  );
}

function DetailSection({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`min-w-0 ${className}`}>
      <h4 className="mb-3 font-display text-xl text-navy dark:text-cream">
        {title}
      </h4>
      {children}
    </section>
  );
}

const VERDICT_CLASS: Record<Matchup["verdict"], string> = {
  "+": "bg-gold text-navy",
  "=": "bg-sky text-navy",
  "-": "bg-red text-white",
};

const VERDICT_LABEL: Record<Matchup["verdict"], string> = {
  "+": "Favorable",
  "=": "Even",
  "-": "Tough",
};

export function StrategyDetail({ strategy }: { strategy: Strategy }) {
  return (
    <div className="mt-6 grid gap-6 border-t-4 border-[var(--cr-line)] pt-6 md:grid-cols-2">
      {strategy.number === 1 && <div className="md:col-span-2"><StrategyOneSimulation /></div>}
      <div className="md:col-span-2"><StrategyArena strategy={strategy} /></div>
      <DetailSection title="Learn it in 10 seconds" className="md:col-span-2">
        <div className="grid gap-2 sm:grid-cols-3">
          {(strategy.plan ?? [
            { label: "Spot it", text: strategy.idea },
            { label: "Use it", text: strategy.whenToUse ?? "Apply this when the matchup gives you an opening." },
            { label: "Avoid this", text: strategy.commonMistake ?? "Do not commit before checking your opponent's answer." },
          ]).slice(0, 3).map((step, index) => (
            <div key={step.label} className="relative rounded-2xl border-[3px] border-navy bg-background p-4 sm:min-h-32">
              <span className="mb-2 grid size-8 place-items-center rounded-full bg-gold font-display text-navy">{index + 1}</span>
              <strong className="block font-display text-lg text-navy dark:text-gold">{step.label}</strong>
              <span className="mt-1 block text-sm font-semibold text-foreground">{step.text}</span>
              {index < 2 && <span aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-navy px-1 text-gold sm:block">›</span>}
            </div>
          ))}
        </div>
      </DetailSection>

      {strategy.whenToUse && strategy.commonMistake && (
        <>
          <DetailSection title="When to use">
            <p className="m-0 font-semibold text-foreground">
              {strategy.whenToUse}
            </p>
          </DetailSection>
          <DetailSection title="Common mistake">
            <p className="m-0 font-semibold text-foreground">
              {strategy.commonMistake}
            </p>
          </DetailSection>
        </>
      )}

      {strategy.cards && (
        <DetailSection
          title="The deck"
          className={strategy.lane ? "" : "md:col-span-2"}
        >
          <ul className="m-0 grid grid-cols-1 gap-2 p-0 sm:grid-cols-2">
            {strategy.cards.map((card) => (
              <li
                key={card.name}
                className="flex min-h-20 items-center gap-3 rounded-xl border-2 border-[var(--cr-line)] bg-background px-3 py-2 shadow-sm"
              >
                <span className="relative grid size-14 shrink-0 place-items-center rounded-xl border-2 border-navy bg-gradient-to-br from-sky-100 to-blue-300" aria-hidden="true">
                  <span className="font-display text-2xl text-navy">{card.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2)}</span>
                  <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full border-2 border-white bg-violet-700 text-xs font-black text-white">{card.elixir}</span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-extrabold leading-tight text-foreground">
                    {card.name}
                  </span>
                  <span className="block text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    {card.role === "WIN" ? "Win condition" : card.role}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-3 text-xs font-bold text-muted-foreground">
            Classic version — check current card costs in the live game.
          </p>
        </DetailSection>
      )}

      {strategy.lane && (
        <DetailSection title="Lane plan">
          <pre className="m-0 overflow-x-auto rounded-xl border-2 border-[var(--cr-line)] bg-background p-4 font-mono text-xs leading-relaxed text-foreground sm:text-sm">
            {strategy.lane}
          </pre>
        </DetailSection>
      )}

      {strategy.plan && (
        <DetailSection title="Game plan" className="md:col-span-2">
          <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {strategy.plan.map((step, index) => (
              <li
                key={step.label}
                className="flex gap-3 rounded-xl border-2 border-[var(--cr-line)] bg-background p-4"
              >
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-navy bg-gold font-display text-sm text-navy"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span className="font-semibold text-foreground">
                  <strong className="font-extrabold text-navy dark:text-gold">
                    {step.label}:
                  </strong>{" "}
                  {step.text}
                </span>
              </li>
            ))}
          </ol>
        </DetailSection>
      )}

      {strategy.matchups && (
        <DetailSection title="Matchups">
          <ul className="m-0 grid gap-2 p-0">
            {strategy.matchups.map((matchup) => (
              <li
                key={matchup.opponent}
                className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-[var(--cr-line)] bg-background px-3 py-2 text-sm font-semibold text-foreground"
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-lg font-display text-base ${VERDICT_CLASS[matchup.verdict]}`}
                  role="img"
                  aria-label={VERDICT_LABEL[matchup.verdict]}
                  title={VERDICT_LABEL[matchup.verdict]}
                >
                  {matchup.verdict === "-" ? "−" : matchup.verdict}
                </span>
                <strong className="font-extrabold">vs {matchup.opponent}</strong>
                <span className="text-muted-foreground">— {matchup.note}</span>
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-3 text-xs font-bold text-muted-foreground">
            Matchups are general tendencies, not guaranteed results.
          </p>
        </DetailSection>
      )}

      {strategy.dos && strategy.donts && (
        <DetailSection title="Do / Don't">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border-2 border-navy bg-accent p-4">
              <h5 className="m-0 mb-2 font-display text-lg text-accent-foreground">
                Do
              </h5>
              <ul className="m-0 list-disc space-y-1 pl-5 text-sm font-bold text-accent-foreground">
                {strategy.dos.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border-2 border-red bg-background p-4">
              <h5 className="m-0 mb-2 font-display text-lg text-red dark:text-[#ff9b8f]">
                Don&apos;t
              </h5>
              <ul className="m-0 list-disc space-y-1 pl-5 text-sm font-bold text-foreground">
                {strategy.donts.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </DetailSection>
      )}

      {strategy.proTip && (
        <DetailSection title="Pro tip: information wins matches" className="md:col-span-2">
          <div className="rounded-2xl border-[3px] border-navy bg-gold p-5 text-navy">
            <ul className="m-0 list-disc space-y-1 pl-5 font-extrabold">
              {strategy.proTip.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
        </DetailSection>
      )}
    </div>
  );
}

export function StrategyBrowser({
  strategies,
}: {
  strategies: Strategy[];
}) {
  const { t } = useSiteLanguage();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StrategyFilter>("All");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return strategies.filter((strategy) => {
      if (filter !== "All" && strategy.category !== filter) return false;
      if (!needle) return true;

      const searchable = [
        strategy.name,
        strategy.tag,
        strategy.badge,
        ...(strategy.cards?.map((card) => card.name) ?? []),
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(needle);
    });
  }, [query, filter, strategies]);

  const hasActiveFilters = query.trim() !== "" || filter !== "All";

  function clearFilters() {
    setQuery("");
    setFilter("All");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
      <aside className="cr-card h-fit lg:sticky lg:top-28" aria-labelledby="strategy-filters-heading">
        <div className="mb-4">
          <h2 id="strategy-filters-heading" className="mb-1 font-display text-2xl text-navy dark:text-cream">{t("categories")}</h2>
          <p className="mb-0 text-sm font-semibold text-muted-foreground">{t("filterStrategies")}</p>
        </div>
        <div className="space-y-2" role="group" aria-labelledby="strategy-filters-heading">
          {STRATEGY_FILTERS.map((option) => {
            const active = filter === option;
            const count = option === "All" ? strategies.length : strategies.filter((strategy) => strategy.category === option).length;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option)}
                className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-2.5 text-left font-extrabold transition-colors ${
                  active
                    ? "border-navy bg-navy text-gold"
                    : "border-border bg-background text-foreground hover:border-navy hover:text-navy dark:hover:text-gold"
                }`}
              >
                <span>{t(STRATEGY_FILTER_TRANSLATION[option])}</span>
                <span className={`min-w-8 rounded-full px-2 py-0.5 text-center text-xs ${active ? "bg-white/15 text-gold" : "bg-muted text-muted-foreground"}`}>{count}</span>
              </button>
            );
          })}
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="cr-link mt-5 font-extrabold text-navy underline decoration-2 underline-offset-4 dark:text-gold"
          >
            {t("clearFilters")}
          </button>
        )}
      </aside>

      <section className="min-w-0" aria-label="Strategy results">
        <div className="cr-card mb-5 p-5">
          <label htmlFor="strategy-search" className="mb-2 block font-extrabold text-foreground">
            {t("searchLibrary")}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-navy dark:text-gold"
              aria-hidden="true"
            />
            <input
              id="strategy-search"
              type="search"
              className="cr-input w-full pl-12"
              placeholder={t("searchStrategyPlaceholder")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        <p className="mb-5 font-bold text-muted-foreground" aria-live="polite">
          {t("showingStrategies", { shown: results.length, total: strategies.length })}
        </p>

        {results.length === 0 ? (
          <div className="cr-card text-center">
            <p className="font-display text-2xl text-navy dark:text-cream">
              {t("noStrategiesFound")}
            </p>
            <p className="font-semibold text-muted-foreground">
              {t("noStrategiesHint")}
            </p>
            <button type="button" onClick={clearFilters} className="cr-btn cr-btn-gold mt-2">
              {t("showAllStrategies")}
            </button>
          </div>
        ) : (
          <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2">
            {results.map((strategy) => {
              return (
                <li
                  key={strategy.number}
                  className="cr-card h-[340px] min-w-0 self-start transition-shadow hover:shadow-[0_10px_0_var(--cr-line)]"
                >
                  <h3 className="m-0 h-full">
                    <Link
                      href={`/strategies/${strategySlug(strategy)}`}
                      className="group flex h-full w-full flex-col items-start justify-between gap-3 text-left"
                      aria-label={`Read ${strategy.name} strategy`}
                    >
                      <span className="flex w-full flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm tracking-wide text-navy dark:text-gold">
                          Strategy {String(strategy.number).padStart(2, "0")}
                        </span>
                        <span className="rounded-full border-2 border-navy bg-sky px-3 py-1 text-xs font-extrabold text-navy dark:border-gold dark:bg-navy dark:text-gold">
                          {strategy.badge}
                        </span>
                      </span>

                      <span className="line-clamp-2 h-14 w-full overflow-hidden font-display text-2xl leading-tight text-navy dark:text-cream">
                        {strategy.name}
                      </span>
                      <span className="line-clamp-3 h-[4.5rem] w-full overflow-hidden font-semibold text-muted-foreground">
                        {strategy.tag}
                      </span>

                      <span className="flex w-full items-center justify-between gap-3 border-t-2 border-[var(--cr-line)] pt-3">
                        {strategy.difficulty ? (
                          <DifficultyStars value={strategy.difficulty} />
                        ) : (
                          <span className="rounded-full border-2 border-navy bg-gold px-3 py-1 text-xs font-extrabold text-navy">
                            {t("corePrinciple")}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 font-extrabold text-navy dark:text-gold">
                          {t("readStrategy")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </h3>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
