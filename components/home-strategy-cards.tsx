"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Crosshair, Eye, Layers3, Shield, Sparkles, Swords, Zap } from "lucide-react";
import type { Strategy } from "@/lib/strategies";
import { strategySlug } from "@/lib/strategies";

const ICONS = [Crosshair, Swords, Shield, Zap, Eye, Layers3, Sparkles];
const MATRIX_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]";

function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setDisplay(text);
      return;
    }

    const startedAt = performance.now();
    const duration = 1500;
    const timer = window.setInterval(() => {
      const progress = Math.min((performance.now() - startedAt) / duration, 1);
      const resolved = Math.floor(text.length * progress);
      setDisplay(
        [...text]
          .map((character, index) => {
            if (character === " " || index < resolved || progress === 1) return character;
            return MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)];
          })
          .join(""),
      );
      if (progress === 1) window.clearInterval(timer);
    }, 85);

    return () => window.clearInterval(timer);
  }, [text]);

  return <>
    <span className={className} aria-hidden="true">{display}</span>
    <span className="sr-only">{text}</span>
  </>;
}

function pickRandom(items: Strategy[], count: number) {
  const pool = [...items];
  for (let index = pool.length - 1; index > 0; index--) {
    const target = Math.floor(Math.random() * (index + 1));
    [pool[index], pool[target]] = [pool[target], pool[index]];
  }
  return pool.slice(0, count);
}

export function HomeStrategyCards({ strategies }: { strategies: Strategy[] }) {
  const [visible, setVisible] = useState(strategies.slice(0, 3));

  useEffect(() => {
    setVisible(pickRandom(strategies, 3));
    const timer = window.setInterval(() => setVisible(pickRandom(strategies, 3)), 5000);
    return () => window.clearInterval(timer);
  }, [strategies]);

  return <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3" aria-live="off">
    {visible.map((strategy) => {
      const Icon = ICONS[(strategy.number - 1) % ICONS.length];
      return <Link key={strategy.number} href={`/strategies/${strategySlug(strategy)}`} className="cr-tile cr-link strategy-card group flex h-[238px] flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-3">
          <span className="grid size-11 place-items-center rounded-xl border-2 border-gold/70 bg-white/10 text-gold"><Icon className="size-6" aria-hidden="true"/></span>
          <ArrowUpRight className="size-5 text-gold/70 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true"/>
        </div>
        <small className="mt-3 block h-[22px] shrink-0 truncate">{strategy.badge} · Strategy {String(strategy.number).padStart(2, "0")}</small>
        <div className="mt-1 flex h-[58px] shrink-0 items-start gap-2 overflow-hidden font-display text-2xl leading-[1.2]"><ScrambleText className="line-clamp-2 min-w-0 flex-1" text={strategy.name} /></div>
        <p className="mb-0 mt-2 line-clamp-2 h-[42px] shrink-0 overflow-hidden text-sm font-semibold leading-[21px] text-cream/80"><ScrambleText text={strategy.tag} /></p>
      </Link>;
    })}
  </div>;
}
