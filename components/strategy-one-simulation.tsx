"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Heart, RotateCcw, Star, Timer } from "lucide-react";
import Link from "next/link";
import { useSiteLanguage } from "@/components/site-language-provider";
import { SITE_LANGUAGES } from "@/lib/site-language";
import { STRATEGY_ONE_COPY } from "@/lib/strategy-one-language";

type Unit = { id: string; label: string; x: number; y: number; side: "opponent" | "player" };
type DrillStep = {
  at: number;
  spent: number;
  phase: number;
  units: Unit[];
  lane?: "left" | "right";
  prompt: string;
  options: string[];
  answer: number;
  feedback: string;
  playerCost?: number;
};
type DrillLevel = { name: string; steps: DrillStep[] };

const LEVELS: DrillLevel[] = [
  {
    name: "Gigante por la izquierda",
    steps: [
      { at: 8, spent: 5, phase: 1, lane: "right", units: [{ id: "giant", label: "G", x: 70, y: 80, side: "opponent" }], prompt: "El rival gastó 5 de elixir y casi no le queda. ¿Qué haces?", options: ["Ataco el otro carril con todo", "Espero a ver qué añade detrás", "Copio su tanque en el otro lado"], answer: 1, feedback: "Esperar te da información gratis. Atacar a ciegas es el error común." },
      { at: 20, spent: 4, phase: 2, lane: "left", units: [{ id: "giant", label: "G", x: 70, y: 150, side: "opponent" }, { id: "musketeer", label: "M", x: 88, y: 115, side: "opponent" }], prompt: "Predice: ¿por qué carril cruzará el empuje?", options: ["Izquierda, donde empezó el Gigante", "Derecha", "No llegará al puente"], answer: 0, feedback: "El tanque delante y el daño a distancia detrás suelen avanzar por el mismo carril." },
      { at: 32, spent: 0, phase: 3, lane: "left", units: [{ id: "giant", label: "G", x: 70, y: 285, side: "opponent" }, { id: "musketeer", label: "M", x: 86, y: 250, side: "opponent" }], prompt: "El empuje llega a tu torre. ¿Cómo defiendes?", options: ["Mini P.E.K.K.A junto a la torre izquierda", "Esqueletos en el carril derecho", "No juego nada"], answer: 0, feedback: "La Mini P.E.K.K.A hace mucho daño a un objetivo. Defiendes el carril correcto y la torre ayuda.", playerCost: 4 },
      { at: 44, spent: 0, phase: 4, lane: "right", units: [{ id: "mini", label: "P", x: 229, y: 215, side: "player" }], prompt: "Sobreviviste y el rival se quedó sin elixir. ¿Qué haces?", options: ["Contraataco por el carril libre", "Me quedo quieto", "Repito la defensa"], answer: 0, feedback: "Convierte una defensa eficiente en presión por el carril donde no puede responder." },
    ],
  },
  {
    name: "Montapuercos rápido",
    steps: [
      { at: 10, spent: 4, phase: 4, lane: "right", units: [{ id: "hog", label: "H", x: 229, y: 205, side: "opponent" }, { id: "knight", label: "K", x: 232, y: 300, side: "player" }], prompt: "Un Montapuercos va a tu torre derecha. ¿Cómo respondes?", options: ["Caballero junto a mi torre", "Lo ignoro y ataco", "Gasto 8 de elixir para pararlo"], answer: 0, feedback: "Defiendes por 3 contra 4 y aprovechas el apoyo de tu torre.", playerCost: 3 },
      { at: 24, spent: 4, phase: 1, lane: "left", units: [{ id: "hog", label: "H", x: 70, y: 205, side: "opponent" }, { id: "knight", label: "K", x: 70, y: 300, side: "player" }], prompt: "Vuelve a jugar Montapuercos por el otro carril. ¿Qué te revela?", options: ["Tiene un ciclo rápido", "Se quedó sin ideas", "Está usando un mazo pesado"], answer: 0, feedback: "Si vuelve a su condición de victoria pronto, identifica el ciclo y prepara otra defensa barata." },
      { at: 36, spent: 0, phase: 4, lane: "right", units: [], prompt: "Él gastó 8 y tú 6. ¿Qué haces con esa ventaja?", options: ["Contraataco mientras recupera elixir", "Guardo todo y espero", "Sigo defendiendo sin presionar"], answer: 0, feedback: "Defender barato dos veces te dio ventaja. Úsala antes de que vuelva su Montapuercos." },
    ],
  },
  {
    name: "El rival que espera",
    steps: [
      { at: 15, spent: 0, phase: 1, lane: "left", units: [], prompt: "Han pasado 15 segundos y el rival no juega. Tiene elixir lleno. ¿Qué puede significar?", options: ["Prepara un empuje fuerte", "Es un jugador nuevo", "Su mazo es débil"], answer: 0, feedback: "Elixir lleno y sin jugar suele anticipar un empuje caro. Prepárate y evita atacar a ciegas." },
      { at: 24, spent: 9, phase: 4, lane: "left", units: [{ id: "golem", label: "G", x: 70, y: 80, side: "opponent" }, { id: "musketeer", label: "M", x: 88, y: 110, side: "opponent" }], prompt: "Juega Gigante y Mosquetera de golpe. ¿Qué haces?", options: ["Defiendo con calma y guardo una respuesta", "Ataco sin defender", "Juego todas mis cartas"], answer: 0, feedback: "Gastó 9 de elixir. Responde con una defensa eficiente porque leíste su plan." },
      { at: 36, spent: 0, phase: 4, lane: "right", units: [], prompt: "El empuje ya terminó. ¿Dónde buscas una oportunidad?", options: ["En el carril contrario", "En el mismo carril", "No vuelvo a atacar"], answer: 0, feedback: "Presiona donde el rival no tiene sus tropas ni elixir disponibles." },
    ],
  },
];

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function StrategyOneSimulation() {
  const { locale, setLocale, t } = useSiteLanguage();
  const copy = STRATEGY_ONE_COPY[locale];
  const [levelIndex, setLevelIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [time, setTime] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [answer, setAnswer] = useState<number | null>(null);
  const [stars, setStars] = useState<number[]>([0, 0, 0]);
  const [finished, setFinished] = useState<"retry" | "next" | "complete" | null>(null);

  const level = LEVELS[levelIndex];
  const step = level.steps[stepIndex];
  const scenario = copy.scenarios[levelIndex];
  const translatedStep = scenario.steps[stepIndex];
  const ready = time >= step.at;
  const elixir = Math.min(10, 5 + time / 2.8);
  const currentElixir = answer === step.answer && step.playerCost ? Math.max(0, elixir - step.playerCost) : elixir;
  const opponentElixir = Math.min(10, Math.max(0, 5 + time / 2.8 - step.spent));
  const clock = formatTime(time);

  useEffect(() => {
    if (finished || ready || answer !== null) return;
    const timer = window.setInterval(() => setTime((value) => Math.min(step.at, value + 0.5)), 250);
    return () => window.clearInterval(timer);
  }, [answer, finished, ready, step.at]);

  function beginLevel(index: number) {
    setLevelIndex(index);
    setStepIndex(0);
    setTime(0);
    setHearts(3);
    setAnswer(null);
    setFinished(null);
  }

  function choose(index: number) {
    if (answer !== null || !ready) return;
    setAnswer(index);
    if (index !== step.answer) setHearts((value) => Math.max(0, value - 1));
  }

  function continueGame() {
    const remainingHearts = hearts;
    if (remainingHearts <= 0) {
      setFinished("retry");
      return;
    }
    if (stepIndex < level.steps.length - 1) {
      setStepIndex((value) => value + 1);
      setAnswer(null);
      return;
    }

    const nextStars = [...stars];
    nextStars[levelIndex] = Math.max(nextStars[levelIndex], remainingHearts);
    setStars(nextStars);
    setFinished(levelIndex === LEVELS.length - 1 ? "complete" : "next");
  }

  function waitThreeSeconds() {
    setTime((value) => Math.min(step.at + 9, value + 3));
  }

  return (
    <section className="relative flex h-full min-h-[620px] flex-col overflow-hidden rounded-3xl border-[3px] border-navy bg-background text-foreground shadow-[0_5px_0_var(--cr-navy)] max-[700px]:min-h-[760px]" aria-labelledby="strategy-sim-title">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 bg-navy px-4 py-2.5 text-white sm:px-5">
        <div>
          <Link href="/strategies" className="mb-1 inline-flex items-center gap-1 text-xs font-extrabold text-gold hover:text-white"><ArrowLeft className="size-3.5" aria-hidden="true" />{copy.back}</Link>
          <p className="m-0 text-[10px] font-black uppercase tracking-[.18em] text-gold">{copy.practice}</p>
          <h3 id="strategy-sim-title" className="m-0 mt-0.5 font-display text-xl sm:text-2xl">{copy.title}</h3>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <label className="sr-only" htmlFor="strategy-game-language">{t("selectLanguage")}</label>
          <select id="strategy-game-language" value={locale} onChange={(event) => setLocale(event.target.value as typeof locale)} className="h-9 rounded-lg border-2 border-sky bg-navy px-2 text-xs font-black text-white outline-none focus:ring-2 focus:ring-gold">
            {SITE_LANGUAGES.map((language) => <option key={language.code} value={language.code}>{language.short}</option>)}
          </select>
          <div className="flex items-center gap-2 rounded-xl border-2 border-gold px-2 py-1" aria-live="polite">
            <span className="flex items-center gap-1" aria-label={copy.heartsRemaining.replace("{count}", String(hearts))}>{Array.from({ length: 3 }, (_, index) => <Heart key={index} className={`size-4 ${index < hearts ? "fill-red text-red" : "text-white/30"}`} aria-hidden="true" />)}</span>
            <span className="flex items-center gap-1 font-display text-lg text-gold"><Star className="size-4 fill-gold" aria-hidden="true" />{stars.reduce((total, value) => total + value, 0)}</span>
          </div>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 gap-3 p-3 lg:grid-cols-[minmax(200px,0.72fr)_minmax(270px,1fr)_minmax(200px,0.68fr)]">
        <div className="flex min-h-0 flex-col rounded-2xl border-2 border-border bg-card p-2">
          <svg viewBox="0 0 300 460" role="img" aria-label={copy.arenaLabel} className="mx-auto block h-[min(48svh,410px)] w-auto max-w-full shrink-0">
            <defs>
              <marker id="arena-arrow-red" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#c0392b" /></marker>
              <marker id="arena-arrow-blue" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2f6fdb" /></marker>
            </defs>
            <rect width="300" height="460" fill="#6aa84f" />
            <rect width="300" height="225" fill="#5c9843" opacity=".35" />
            {step.lane && <rect x={step.lane === "left" ? 20 : 180} y="60" width="100" height="165" rx="12" fill={step.lane === "left" ? "#ffd54a" : "#2f6fdb"} fillOpacity=".22" stroke={step.lane === "left" ? "#ffd54a" : "#2f6fdb"} strokeWidth="2" strokeDasharray="6 4" />}
            <rect y="225" width="300" height="22" fill="#4fa3e6" />
            <rect x="55" y="222" width="32" height="28" fill="#d9c08a" stroke="#8a6d34" strokeWidth="2" />
            <rect x="213" y="222" width="32" height="28" fill="#d9c08a" stroke="#8a6d34" strokeWidth="2" />
            <g fill="none" stroke="#fff" strokeOpacity=".26" strokeWidth="22" strokeLinecap="round"><path d="M71 120V340" /><path d="M229 120V340" /></g>
            {step.lane === "left" && <path d="M71 195V250" stroke="#c0392b" strokeWidth="4" strokeDasharray="7 5" markerEnd="url(#arena-arrow-red)" />}
            {step.lane === "right" && <path d="M229 275V170" stroke="#2f6fdb" strokeWidth="4" strokeDasharray="7 5" markerEnd="url(#arena-arrow-blue)" />}
            <g fill="#c0392b" stroke="#fff" strokeWidth="2"><rect x="56" y="104" width="30" height="30" rx="5" /><rect x="214" y="104" width="30" height="30" rx="5" /><rect x="128" y="22" width="44" height="44" rx="7" /></g>
            <g fill="#2f6fdb" stroke="#fff" strokeWidth="2"><rect x="56" y="326" width="30" height="30" rx="5" /><rect x="214" y="326" width="30" height="30" rx="5" /><rect x="128" y="392" width="44" height="44" rx="7" /></g>
            <text x="150" y="48" textAnchor="middle" dominantBaseline="central" fontSize="18">👑</text>
            <text x="150" y="414" textAnchor="middle" dominantBaseline="central" fontSize="18">👑</text>
            {step.units.map((unit) => <g key={unit.id} transform={`translate(${unit.x} ${unit.y})`}><circle r="14" fill={unit.side === "opponent" ? "#c0392b" : "#1f55c0"} stroke="white" strokeWidth="2" /><text textAnchor="middle" dominantBaseline="central" fill="white" fontSize="12" fontWeight="700">{unit.label}</text></g>)}
          </svg>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 px-2 pb-2 text-xs">
            <span>{copy.time} <b className="text-foreground">{clock}</b></span><span className="text-right">{copy.waited} {Math.max(0, time - step.at)} s</span>
            <span>{copy.opponent} <b className="text-red">{opponentElixir.toFixed(1)}</b></span><div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-red transition-[width]" style={{ width: `${opponentElixir * 10}%` }} /></div>
            <span>{copy.you} <b className="text-blue">{currentElixir.toFixed(1)}</b></span><div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-blue transition-[width]" style={{ width: `${currentElixir * 10}%` }} /></div>
          </div>
        </div>

        <div className="flex min-h-0 flex-col rounded-2xl border-2 border-border bg-card p-3 sm:p-4">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {copy.phases.map((phase, index) => <span key={phase} className={`rounded-full border px-2.5 py-1 text-xs ${index === step.phase - 1 ? "border-navy bg-navy font-extrabold text-gold" : "border-border text-muted-foreground"}`}>{phase}</span>)}
          </div>
          <p className="mb-2 text-xs font-black uppercase tracking-wide text-muted-foreground">{copy.level} {levelIndex + 1} {copy.of} {LEVELS.length}: {scenario.name} · {copy.step} {stepIndex + 1}/{level.steps.length}</p>
          <h4 aria-live="polite" className="mb-3 font-display text-xl leading-tight text-navy dark:text-cream">{ready || answer !== null ? translatedStep[0] : copy.waiting}</h4>
          {ready && <div className="grid gap-2">
            {translatedStep[1].map((option, index) => {
              const state = answer === null ? "" : index === step.answer ? "border-green-700 bg-green-50 dark:bg-green-950/40" : answer === index ? "border-red bg-red-50 dark:bg-red-950/40" : "opacity-65";
              return <button key={option} type="button" disabled={answer !== null} onClick={() => choose(index)} className={`w-full rounded-xl border-2 border-border bg-background px-3 py-3 text-left font-bold transition-colors hover:border-blue disabled:cursor-default ${state}`}>{option}</button>;
            })}
          </div>}
          {answer !== null && <div className="mt-3 rounded-xl border-l-4 border-gold bg-green-50 p-3 text-sm dark:bg-green-950/40"><b>{answer === step.answer ? `${copy.correct} ` : `${copy.incorrect} `}</b>{translatedStep[2]}</div>}
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {answer === null && ready && <button type="button" onClick={waitThreeSeconds} className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-navy px-4 py-2 font-extrabold text-navy hover:bg-muted dark:text-cream"><Timer className="size-4" aria-hidden="true" /> {copy.waitThree}</button>}
            {answer !== null && <button type="button" onClick={continueGame} className="min-h-11 rounded-xl border-2 border-navy bg-navy px-4 py-2 font-extrabold text-gold hover:bg-navy/90">{hearts === 0 ? copy.showResult : stepIndex < level.steps.length - 1 ? copy.nextStep : copy.finishLevel}</button>}
          </div>
        </div>

        <aside className="flex min-h-0 flex-col rounded-2xl border-2 border-border bg-card p-3" aria-labelledby="reading-guide-title">
          <h4 id="reading-guide-title" className="mb-1 font-display text-xl text-navy dark:text-cream">{copy.guide}</h4>
          <p className="mb-2 text-xs font-semibold leading-snug text-muted-foreground">{copy.guideSummary}</p>
          <ol className="m-0 grid list-none gap-1.5 p-0 text-xs leading-snug">
            {copy.guideSteps.map(([title, text], index) => (
              <li key={title} className={`rounded-xl border px-2.5 py-1.5 ${step.phase === index + 1 ? "border-gold bg-gold/15" : "border-border bg-background"}`}>
                <strong className="mr-1.5 text-navy dark:text-gold">{String(index + 1).padStart(2, "0")} · {title}</strong><span className="text-foreground">{text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-auto space-y-1 border-t border-border pt-2 text-[11px] leading-snug">
            <p className="m-0"><strong className="text-navy dark:text-gold">{copy.use}:</strong> {copy.whenToUse}</p>
            <p className="m-0"><strong className="text-navy dark:text-gold">{copy.avoid}:</strong> {copy.commonMistake}</p>
            {copy.tips.map((tip, index) => <p key={tip} className="m-0"><strong className="text-navy dark:text-gold">{copy.tip} {index + 1}:</strong> {tip}</p>)}
          </div>
        </aside>
      </div>

      {finished && <div role="dialog" aria-modal="true" aria-labelledby="reading-arena-result-title" className="absolute inset-0 z-20 grid place-items-center bg-navy/80 p-4 backdrop-blur-sm"><div className="w-full max-w-lg rounded-2xl border-2 border-border bg-card p-6 text-center shadow-2xl">
        <h4 id="reading-arena-result-title" className="font-display text-3xl text-navy dark:text-cream">{finished === "retry" ? copy.retryTitle : finished === "complete" ? copy.completeTitle : copy.passedTitle}</h4>
        {finished === "retry" ? <p className="font-semibold">{copy.retryAdvice}</p> : <><p className="big my-3 text-4xl tracking-[.2em] text-gold">{"⭐".repeat(hearts)}</p><p className="font-semibold">{finished === "complete" ? copy.completeAdvice : `${copy.nextLabel}: ${copy.scenarios[levelIndex + 1]?.name}`}</p>{finished === "complete" && <ol className="my-4 list-inside list-decimal text-left font-semibold">{copy.guideSteps.map(([title, body]) => <li key={title}>{title}: {body}</li>)}</ol>}</>}
        <button type="button" onClick={() => finished === "retry" ? beginLevel(levelIndex) : finished === "complete" ? beginLevel(0) : beginLevel(levelIndex + 1)} className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-navy bg-navy px-5 py-2 font-extrabold text-gold"><RotateCcw className="size-4" aria-hidden="true" />{finished === "retry" ? copy.retry : finished === "complete" ? copy.replay : copy.nextLevel}</button>
      </div></div>}
    </section>
  );
}
