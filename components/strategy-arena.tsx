"use client";

import { useState } from "react";
import { ArrowDown, ArrowLeftRight, ArrowUp, Castle, Shield, Swords } from "lucide-react";
import type { Strategy } from "@/lib/strategies";

function OriginalUnit({ name, color, building = false }: { name: string; color: "red" | "blue"; building?: boolean }) {
  return <div className="flex min-w-20 flex-col items-center gap-1" aria-label={name}>
    <div className={`grid size-16 place-items-center rounded-2xl border-[3px] border-navy shadow-[0_4px_0_#0b2545] ${color === "red" ? "bg-red-200" : "bg-sky-200"}`}>
      {building ? <Castle className="size-10 text-navy" strokeWidth={2.5}/> : <svg viewBox="0 0 48 48" className="size-12" aria-hidden="true"><path d="M10 43c0-12 4-18 14-18s14 6 14 18" fill={color === "red" ? "#dc6262" : "#438ec0"} stroke="#0b2545" strokeWidth="3"/><circle cx="24" cy="16" r="11" fill="#e7b47a" stroke="#0b2545" strokeWidth="3"/><path d="M13 15 17 5l7 6 8-6 4 12" fill="#d8aa35" stroke="#0b2545" strokeWidth="3"/><path d="M20 18h1m7 0h1" stroke="#0b2545" strokeWidth="3" strokeLinecap="round"/></svg>}
    </div><span className="max-w-28 rounded-md border-2 border-navy bg-white px-2 py-1 text-center text-[11px] font-black leading-tight text-navy">{name}</span>
  </div>;
}

export function StrategyArena({ strategy }: { strategy: Strategy }) {
  const [stepIndex, setStepIndex] = useState(0);
  const steps = strategy.plan?.length ? strategy.plan : [
    { label: "Read", text: strategy.idea },
    { label: "Use", text: strategy.whenToUse ?? "Wait for the opening, then use your best response." },
    { label: "Avoid", text: strategy.commonMistake ?? "Do not commit before checking the opponent's answer." },
  ];
  const step = steps[stepIndex] ?? steps[0];
  const mention = strategy.cards?.find((card) => step.text.toLowerCase().includes(card.name.toLowerCase().split(" ")[0]));
  const featured = mention ?? strategy.cards?.find((card) => card.role === (stepIndex === 1 ? "WIN" : "Defense")) ?? strategy.cards?.[0];
  const cardKind = featured?.role === "Building" ? "building" : "unit";

  return <section className="overflow-hidden rounded-2xl border-[3px] border-navy bg-background shadow-[0_5px_0_#0b2545]" aria-label={`Interactive play diagram for ${strategy.name}`}>
    <header className="flex flex-wrap items-center justify-between gap-2 bg-navy px-4 py-3 text-white"><span className="font-display text-lg">See the play</span><span className="text-xs font-extrabold text-sky">Original training diagram</span></header>
    <div className="grid justify-items-center gap-4 p-4">
      <div className="w-full max-w-[390px]">
        <div className="relative flex aspect-[9/14] flex-col items-center justify-between overflow-hidden rounded-xl border-2 border-navy bg-[linear-gradient(180deg,#c8eaff_0%,#eaf7ff_48%,#7dc9ad_49%,#bce8a9_100%)] p-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-red-800">Opponent side</span>
          <div className="z-10 flex w-full items-center justify-around"><OriginalUnit color="red" name="Opponent tower" building/><OriginalUnit color="red" name="Rival troop"/></div>
          <div className="absolute left-0 right-0 top-1/2 border-y-[5px] border-double border-sky-800/35"/><span className="z-10 rounded-full border border-navy/40 bg-white/90 px-3 py-1 text-[10px] font-black tracking-wider text-navy">RIVER · BRIDGE</span>
          <div className="z-10 flex flex-col items-center gap-2 text-center"><span className="rounded-lg border-2 border-navy bg-white px-3 py-1 text-xs font-black text-navy">{step.label.toUpperCase()}</span>{stepIndex === 0 ? <ArrowDown className="size-8 text-red-700"/> : stepIndex === steps.length - 1 ? <ArrowUp className="size-8 text-blue-700"/> : <ArrowLeftRight className="size-8 text-navy" aria-label="Switch lanes"/>}<span className="max-w-36 rounded-lg border-2 border-navy bg-gold px-3 py-1 text-xs font-black text-navy">{featured?.name ?? strategy.name}</span></div>
          <div className="z-10 flex w-full items-center justify-around"><OriginalUnit color="blue" name="Your tower" building/><OriginalUnit color="blue" name={cardKind === "building" ? "Defense building" : "Your troop"} building={cardKind === "building"}/></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-900">Your side</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a play step">{steps.map((item,index)=><button key={`${index}-${item.label}`} type="button" onClick={()=>setStepIndex(index)} aria-pressed={stepIndex===index} className={`rounded-full border-2 px-3 py-1.5 text-xs font-extrabold ${stepIndex===index?"border-navy bg-navy text-gold":"border-[var(--cr-line)] bg-background text-foreground"}`}>{index+1}. {item.label}</button>)}</div>
      </div>
      <div className="flex w-full max-w-[390px] flex-col rounded-xl border-2 border-[var(--cr-line)] bg-card p-4"><span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Step {stepIndex+1} of {steps.length}</span><h4 className="mb-2 mt-1 font-display text-2xl text-navy dark:text-gold">{step.label}</h4><p className="m-0 font-semibold leading-relaxed text-foreground">{step.text}</p>{featured&&<div className="mt-auto flex items-center gap-3 border-t-2 border-[var(--cr-line)] pt-3 mt-5"><span className="grid size-12 place-items-center rounded-xl border-2 border-navy bg-sky-100"><Swords className="size-7 text-navy"/></span><span><strong className="block text-foreground">{featured.name}</strong><span className="text-xs font-bold text-muted-foreground">{featured.elixir} elixir · {featured.role === "WIN" ? "Win condition" : featured.role}</span></span><Shield className="ml-auto size-5 text-blue-700" aria-label="Training unit"/></div>}
        <button type="button" onClick={()=>setStepIndex((stepIndex+1)%steps.length)} className="mt-4 min-h-11 rounded-xl border-2 border-navy bg-gold px-4 py-2 font-extrabold text-navy hover:bg-yellow-300">Next play →</button>
      </div>
    </div>
  </section>;
}
