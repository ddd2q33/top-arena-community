"use client";

import { ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";

import {
  STRATEGY_FILTERS,
  type Matchup,
  type Strategy,
  type StrategyFilter,
} from "@/lib/strategies";

function DifficultyStars({ value }: { value: number }) {
  return (
    <span
      className="inline-flex items-center text-lg leading-none tracking-[0.08em] text-navy/70 dark:text-gold"
      role="img"
      aria-label={`Difficulty ${value} out of 5`}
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

function StrategyDetail({ strategy }: { strategy: Strategy }) {
  return (
    <div className="mt-6 grid gap-6 border-t-4 border-[var(--cr-line)] pt-6 md:grid-cols-2">
      <DetailSection title="The big idea" className="md:col-span-2">
        <p className="m-0 font-semibold text-foreground">{strategy.idea}</p>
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
                className="flex items-center gap-3 rounded-xl border-2 border-[var(--cr-line)] bg-background px-3 py-2"
              >
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-lg border-2 border-navy bg-navy font-display text-base text-gold"
                  aria-label={`${card.elixir} elixir`}
                >
                  {card.elixir}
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
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StrategyFilter>("All");
  const [expanded, setExpanded] = useState<number | null>(null);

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
    setExpanded(null);
  }

  return (
    <div>
      <div className="cr-card mb-8">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-4">
            <div className="min-w-0 flex-1">
              <label
                htmlFor="strategy-search"
                className="mb-2 block font-extrabold text-foreground"
              >
                Search the library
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
                  placeholder="Search by name, tag or card…"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="cr-link mb-1 self-start font-extrabold text-navy underline decoration-2 underline-offset-4 dark:text-gold sm:self-auto"
              >
                Clear filters
              </button>
            )}
          </div>

          <div>
            <p className="mb-2 font-extrabold text-foreground" id="strategy-filters-label">
              Filter by style
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-labelledby="strategy-filters-label"
            >
              {STRATEGY_FILTERS.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(option)}
                    className={`rounded-full border-[3px] px-4 py-2 text-sm font-extrabold transition-colors ${
                      active
                        ? "border-navy bg-navy text-gold"
                        : "border-[var(--cr-line)] bg-background text-foreground hover:border-navy hover:text-navy dark:hover:text-gold"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <p className="mb-5 font-bold text-muted-foreground" aria-live="polite">
        Showing {results.length} of {strategies.length} strategies
      </p>

      {results.length === 0 ? (
        <div className="cr-card text-center">
          <p className="font-display text-2xl text-navy dark:text-cream">
            No strategies found
          </p>
          <p className="font-semibold text-muted-foreground">
            Try a different card or style — or clear the filters to see everything.
          </p>
          <button type="button" onClick={clearFilters} className="cr-btn cr-btn-gold mt-2">
            Show all strategies
          </button>
        </div>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((strategy) => {
            const isOpen = expanded === strategy.number;
            const detailId = `strategy-detail-${strategy.number}`;
            return (
              <li
                key={strategy.number}
                  id={`strategy-${strategy.number}`}
                  className={`cr-card min-w-0 scroll-mt-28 self-start transition-shadow ${
                    isOpen ? "sm:col-span-2 lg:col-span-3" : "hover:shadow-[0_10px_0_var(--cr-line)]"
                  }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    className="group flex w-full flex-col items-start gap-3 text-left"
                    aria-expanded={isOpen}
                    aria-controls={detailId}
                    aria-label={`${isOpen ? "Hide" : "View"} details for ${strategy.name}`}
                    onClick={() => setExpanded(isOpen ? null : strategy.number)}
                  >
                    <span className="flex w-full flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm tracking-wide text-navy dark:text-gold">
                        Strategy {String(strategy.number).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border-2 border-navy bg-sky px-3 py-1 text-xs font-extrabold text-navy dark:border-gold dark:bg-navy dark:text-gold">
                        {strategy.badge}
                      </span>
                    </span>

                    <span className="font-display text-2xl leading-tight text-navy dark:text-cream">
                      {strategy.name}
                    </span>
                    <span className="font-semibold text-muted-foreground">
                      {strategy.tag}
                    </span>

                    <span className="flex w-full items-center justify-between gap-3 border-t-2 border-[var(--cr-line)] pt-3">
                      {strategy.difficulty ? (
                        <DifficultyStars value={strategy.difficulty} />
                      ) : (
                        <span className="rounded-full border-2 border-navy bg-gold px-3 py-1 text-xs font-extrabold text-navy">
                          Core principle
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 font-extrabold text-navy dark:text-gold">
                        {isOpen ? "Hide details" : "View details"}
                        <ChevronDown
                          className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </button>
                </h3>

                <div id={detailId} className={isOpen ? "block" : "hidden"}>
                  <StrategyDetail strategy={strategy} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
