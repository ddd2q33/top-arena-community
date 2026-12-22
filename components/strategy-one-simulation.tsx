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

const LANE_LABELS: Record<string, [string, string]> = {
  en: ["Left lane", "Right lane"], es: ["Carril izquierdo", "Carril derecho"],
  ru: ["Левая линия", "Правая линия"], de: ["Linke Spur", "Rechte Spur"],
  tr: ["Sol koridor", "Sağ koridor"], fr: ["Voie de gauche", "Voie de droite"],
  zh: ["左侧路线", "右侧路线"], ja: ["左レーン", "右レーン"], ko: ["왼쪽 라인", "오른쪽 라인"],
};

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
  const [selectedLane, setSelectedLane] = useState<"left" | "right" | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [stars, setStars] = useState<number[]>([0, 0, 0]);
  const [finished, setFinished] = useState<"retry" | "next" | "complete" | null>(null);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);

  const level = LEVELS[levelIndex];
  const step = level.steps[stepIndex];
  const scenario = copy.scenarios[levelIndex];
  const translatedStep = scenario.steps[stepIndex];
  const selectedUnitInfo = step.units.find((unit) => unit.id === selectedUnit);
  const ready = time >= step.at;
  const elixir = Math.min(10, 5 + time / 2.8);
  const currentElixir = answer === step.answer && step.playerCost ? Math.max(0, elixir - step.playerCost) : elixir;
  const opponentElixir = Math.min(10, Math.max(0, 5 + time / 2.8 - step.spent));
  const clock = formatTime(time);

  useEffect(() => {
    if (finished || ready || answer !== null) return;
    const timer = window.setInterval(() => setTime((value) => Math.min(step.at, value + 1)), 1000);
    return () => window.clearInterval(timer);
  }, [answer, finished, ready, step.at]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (stepIndex < level.steps.length - 1) {
        setStepIndex((value) => value + 1);
        setTime(level.steps[stepIndex + 1].at);
      }
      setPlaying(false);
    }, slow ? 7500 : 4200);
    return () => window.clearTimeout(timer);
  }, [level.steps, playing, slow, stepIndex]);

  function beginLevel(index: number) {
    setLevelIndex(index);
    setStepIndex(0);
    setTime(0);
    setHearts(3);
    setAnswer(null);
    setSelectedLane(null);
    setSelectedUnit(null);
    setFinished(null);
    setPlaying(false);
  }

  function choose(index: number) {
    if (answer !== null || !ready) return;
    setAnswer(index);
    if (index !== step.answer) setHearts((value) => Math.max(0, value - 1));
  }

  function selectLane(lane: "left" | "right") {
    setSelectedLane(lane);
    if (ready && answer === null && step.phase === 2) {
      choose(lane === step.lane ? step.answer : (step.answer + 1) % translatedStep[1].length);
    }
  }

  function continueGame() {
    setPlaying(false);
    const remainingHearts = hearts;
    if (remainingHearts <= 0) {
      setFinished("retry");
      return;
    }
    if (stepIndex < level.steps.length - 1) {
      setStepIndex((value) => value + 1);
      setAnswer(null);
      setSelectedLane(null);
      setSelectedUnit(null);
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
    <section className="relative mx-auto flex min-h-[600px] w-full max-w-[720px] flex-col gap-[10px] bg-[#eef1f4] p-3 text-[#1b2430]" aria-labelledby="strategy-sim-title">
      <header className="flex items-start justify-between gap-3">
        <div><Link href="/strategies" className="mb-1 inline-flex items-center gap-1 text-xs font-bold text-[#2f6fdb]"><ArrowLeft className="size-3.5" aria-hidden="true" />{copy.back}</Link><h3 id="strategy-sim-title" className="m-0 font-display text-lg">{copy.title}</h3><p className="m-0 text-xs text-[#5b6776]">{copy.guideSummary}</p></div>
        <div className="flex items-center gap-2"><label className="sr-only" htmlFor="strategy-game-language">{t("selectLanguage")}</label><select id="strategy-game-language" value={locale} onChange={(event) => setLocale(event.target.value as typeof locale)} className="h-8 rounded-md border border-[#d3d9e0] bg-white px-2 text-xs font-bold">{SITE_LANGUAGES.map((language) => <option key={language.code} value={language.code}>{language.short}</option>)}</select><span className="flex items-center gap-1 text-xs" aria-label={copy.heartsRemaining.replace("{count}", String(hearts))}>{Array.from({ length: 3 }, (_, index) => <Heart key={index} className={`size-4 ${index < hearts ? "fill-red text-red" : "text-gray-300"}`} aria-hidden="true" />)}<Star className="ml-1 size-4 fill-amber-400 text-amber-500" aria-hidden="true" />{stars.reduce((total, value) => total + value, 0)}</span></div>
      </header>

      <div className="grid grid-cols-3 gap-1.5" role="tablist" aria-label={copy.guide}>{LEVELS.map((item, index) => <button key={item.name} type="button" role="tab" aria-selected={levelIndex === index} onClick={() => beginLevel(index)} className={`min-w-0 rounded-md border px-1.5 py-2 text-[11px] font-semibold leading-tight ${levelIndex === index ? "border-[#2f6fdb] bg-[#2f6fdb] text-white" : "border-[#d3d9e0] bg-white text-[#1b2430]"}`}>{copy.scenarios[index]?.name ?? item.name}</button>)}</div>

      <div className="grid grid-cols-[288px_minmax(0,1fr)] items-start gap-[14px] max-[720px]:grid-cols-1 max-[720px]:justify-items-center">
        <div className="h-[512px] w-[288px] shrink-0 overflow-hidden rounded-lg bg-[#7cc05a] shadow-[0_0_0_1px_#d3d9e0]"><svg viewBox="0 0 300 460" preserveAspectRatio="none" role="group" aria-label={copy.arenaLabel} className="block h-full w-full">
            <defs>
              <marker id="arena-arrow-red" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#c0392b" /></marker>
              <marker id="arena-arrow-blue" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#2f6fdb" /></marker>
            </defs>
            <rect width="300" height="460" fill="#6aa84f" />
            <rect width="300" height="225" fill="#5c9843" opacity=".35" />
            <rect x="12" y="68" width="128" height="315" rx="16" fill={selectedLane === "left" ? "#ffd54a" : step.lane === "left" && answer !== null ? "#ffd54a" : "transparent"} fillOpacity={selectedLane === "left" || (step.lane === "left" && answer !== null) ? ".2" : "0"} stroke={selectedLane === "left" ? "#ffd54a" : "transparent"} strokeWidth="3" tabIndex={0} role="button" aria-label={LANE_LABELS[locale]?.[0] ?? "Left lane"} onClick={() => selectLane("left")} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectLane("left"); } }} />
            <rect x="160" y="68" width="128" height="315" rx="16" fill={selectedLane === "right" ? "#ffd54a" : step.lane === "right" && answer !== null ? "#ffd54a" : "transparent"} fillOpacity={selectedLane === "right" || (step.lane === "right" && answer !== null) ? ".2" : "0"} stroke={selectedLane === "right" ? "#ffd54a" : "transparent"} strokeWidth="3" tabIndex={0} role="button" aria-label={LANE_LABELS[locale]?.[1] ?? "Right lane"} onClick={() => selectLane("right")} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectLane("right"); } }} />
            <rect y="225" width="300" height="22" fill="#4fa3e6" />
            <rect x="55" y="222" width="32" height="28" fill="#d9c08a" stroke="#8a6d34" strokeWidth="2" />
            <rect x="213" y="222" width="32" height="28" fill="#d9c08a" stroke="#8a6d34" strokeWidth="2" />
            <g fill="none" stroke="#fff" strokeOpacity=".26" strokeWidth="22" strokeLinecap="round"><path d="M71 120V340" /><path d="M229 120V340" /></g>
            {answer !== null && step.lane === "left" && <path d="M71 195V250" stroke="#c0392b" strokeWidth="4" strokeDasharray="7 5" markerEnd="url(#arena-arrow-red)" />}
            {answer !== null && step.lane === "right" && <path d="M229 275V170" stroke="#2f6fdb" strokeWidth="4" strokeDasharray="7 5" markerEnd="url(#arena-arrow-blue)" />}
            <g fill="#c0392b" stroke="#fff" strokeWidth="2"><rect x="56" y="104" width="30" height="30" rx="5" /><rect x="214" y="104" width="30" height="30" rx="5" /><rect x="128" y="22" width="44" height="44" rx="7" /></g>
            <g fill="#2f6fdb" stroke="#fff" strokeWidth="2"><rect x="56" y="326" width="30" height="30" rx="5" /><rect x="214" y="326" width="30" height="30" rx="5" /><rect x="128" y="392" width="44" height="44" rx="7" /></g>
            <text x="150" y="48" textAnchor="middle" dominantBaseline="central" fontSize="18">👑</text>
            <text x="150" y="414" textAnchor="middle" dominantBaseline="central" fontSize="18">👑</text>
            {step.units.map((unit) => {
              const segmentStart = stepIndex === 0 ? 0 : level.steps[stepIndex - 1].at;
              const segmentLength = Math.max(1, step.at - segmentStart);
              const progress = Math.max(0, Math.min(1, (time - segmentStart) / segmentLength));
              const startY = unit.side === "opponent" ? 55 : 405;
              const y = startY + (unit.y - startY) * progress;
              return (
                <g key={unit.id} transform={`translate(${unit.x} ${y})`} role="button" tabIndex={0} aria-label={`${unit.side === "opponent" ? copy.opponent : copy.you} ${unit.id}`} onClick={() => setSelectedUnit(selectedUnit === unit.id ? null : unit.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedUnit(selectedUnit === unit.id ? null : unit.id); } }} className="cursor-pointer">
                  <rect x="-40" y="-34" width="80" height="16" rx="8" fill="white" stroke={unit.side === "opponent" ? "#c0392b" : "#1f55c0"} strokeWidth="1.5" />
                  <text textAnchor="middle" y="-23" fill={unit.side === "opponent" ? "#7f1d1d" : "#1e3a8a"} fontSize="8" fontWeight="700">{unit.side === "opponent" ? copy.opponent : copy.you} · {unit.id.toUpperCase()}</text>
                  <circle r="14" fill={unit.side === "opponent" ? "#c0392b" : "#1f55c0"} stroke={selectedUnit === unit.id ? "#ffd54a" : "white"} strokeWidth={selectedUnit === unit.id ? 4 : 2} />
                  <text textAnchor="middle" dominantBaseline="central" fill="white" fontSize="12" fontWeight="700">{unit.label}</text>
                </g>
              );
            })}
          </svg></div>
        <div className="flex min-w-0 flex-col gap-[10px] max-[720px]:w-full max-[720px]:max-w-[420px]">
          <div className="rounded-lg border border-[#d3d9e0] bg-white p-[10px]">
            <div className="mb-2 flex justify-between text-[11px] text-[#5b6776]"><span>{copy.time} <b className="text-[#1b2430]">{clock}</b></span><span>{copy.step} {stepIndex + 1} {copy.of} {level.steps.length}</span></div>
            {[{ label: copy.you, value: currentElixir, color: "#2f6fdb" }, { label: copy.opponent, value: opponentElixir, color: "#d9433b" }].map((bar) => <div key={bar.label} className="mb-1.5 grid grid-cols-[38px_1fr_22px] items-center gap-2 text-xs"><span className="text-[#5b6776]">{bar.label}</span><div className="grid grid-cols-10 gap-0.5">{Array.from({ length: 10 }, (_, i) => <i key={i} className="h-[9px] rounded-sm" style={{ background: (i + 1) <= bar.value ? bar.color : "#d3d9e0" }} />)}</div><b className="text-right">{bar.value.toFixed(0)}</b></div>)}
            <p className="m-0 text-[11px] text-[#5b6776]">{currentElixir >= opponentElixir ? copy.you : copy.opponent} {currentElixir >= opponentElixir ? "+" : "+"}{Math.abs(currentElixir - opponentElixir).toFixed(0)} elixir</p>
          </div>
          <div className="flex flex-col gap-2 rounded-lg border border-[#d3d9e0] bg-white p-[10px]" aria-live="polite">
            {(selectedUnitInfo || selectedLane) && <p className="m-0 rounded-md bg-[#eef1f4] px-2 py-1 text-xs font-semibold text-[#5b6776]">{selectedUnitInfo ? `${selectedUnitInfo.side === "opponent" ? copy.opponent : copy.you} · ${selectedUnitInfo.id.toUpperCase()}` : LANE_LABELS[locale]?.[selectedLane === "left" ? 0 : 1]}</p>}
            <h4 className="m-0 font-display text-base">{ready || answer !== null ? copy.guideSteps[step.phase - 1][0] : copy.waiting}</h4>
            <p className="m-0 text-[13px] leading-relaxed">{ready || answer !== null ? copy.guideSteps[step.phase - 1][1] : copy.tapBoard}</p>
            {ready && <div className="flex flex-col gap-1.5 rounded-lg border border-[#d3d9e0] bg-[#eef1f4] p-2">
              <p className="m-0 text-xs font-semibold">{translatedStep[0]}</p>
            {translatedStep[1].map((option, index) => {
              const state = answer === null ? "" : index === step.answer ? "border-[#1f8a4c] bg-[#e3f5ea]" : answer === index ? "border-[#c2382f] bg-[#fbe6e4]" : "opacity-60";
              return <button key={option} type="button" disabled={answer !== null} onClick={() => choose(index)} className={`w-full rounded-md border border-[#d3d9e0] bg-white px-2 py-1.5 text-left text-xs leading-snug disabled:cursor-default ${state}`}>{option}</button>;
            })}
            </div>}
            {answer !== null && <p className="m-0 text-xs leading-relaxed"><b>{answer === step.answer ? `${copy.correct} ` : `${copy.incorrect} `}</b>{translatedStep[2]}</p>}
            {answer !== null && <button type="button" onClick={continueGame} className="rounded-md border border-[#2f6fdb] bg-[#2f6fdb] p-2 text-xs font-semibold text-white">{hearts === 0 ? copy.showResult : stepIndex < level.steps.length - 1 ? copy.nextStep : copy.finishLevel}</button>}
          </div>
          <div className="rounded-lg border border-[#d3d9e0] bg-white p-2">
            <div className="grid grid-cols-3 gap-1.5"><button type="button" disabled={stepIndex === 0} onClick={() => { setPlaying(false); setStepIndex((v) => Math.max(0, v - 1)); setAnswer(null); setTime(level.steps[Math.max(0, stepIndex - 1)].at); }} className="rounded-md border border-[#d3d9e0] bg-[#eef1f4] p-2 text-xs disabled:opacity-40">Anterior</button><button type="button" onClick={() => setPlaying((v) => !v)} className="rounded-md border border-[#2f6fdb] bg-[#2f6fdb] p-2 text-xs font-semibold text-white">{playing ? "Pausar" : "Reproducir"}</button><button type="button" disabled={stepIndex === level.steps.length - 1} onClick={() => { setPlaying(false); setStepIndex((v) => Math.min(level.steps.length - 1, v + 1)); setAnswer(null); setTime(level.steps[Math.min(level.steps.length - 1, stepIndex + 1)].at); }} className="rounded-md border border-[#d3d9e0] bg-[#eef1f4] p-2 text-xs disabled:opacity-40">Siguiente</button></div>
            <div className="mt-2 flex items-center justify-between gap-2"><div className="flex flex-wrap gap-1">{level.steps.map((_, index) => <button key={index} type="button" aria-label={`${copy.step} ${index + 1}`} aria-current={index === stepIndex} onClick={() => { setPlaying(false); setStepIndex(index); setAnswer(null); setTime(level.steps[index].at); }} className={`size-[18px] rounded-full border border-[#d3d9e0] ${index === stepIndex ? "bg-[#2f6fdb]" : index < stepIndex ? "bg-[#9aa6b4]" : "bg-[#eef1f4]"}`} />)}</div><button type="button" onClick={() => setSlow((v) => !v)} className="text-[11px] text-[#2f6fdb]">Velocidad: {slow ? "lenta" : "normal"}</button></div>
          </div>
          {answer === null && ready && <button type="button" onClick={waitThreeSeconds} className="inline-flex items-center justify-center gap-2 rounded-md border border-[#d3d9e0] bg-white p-2 text-xs"><Timer className="size-4" aria-hidden="true" />{copy.waitThree}</button>}
        </div>
      </div>
      {finished && <div role="dialog" aria-modal="true" aria-labelledby="reading-arena-result-title" className="absolute inset-0 z-20 grid place-items-center bg-navy/80 p-4 backdrop-blur-sm"><div className="w-full max-w-lg rounded-2xl border-2 border-border bg-card p-6 text-center shadow-2xl">
        <h4 id="reading-arena-result-title" className="font-display text-3xl text-navy dark:text-cream">{finished === "retry" ? copy.retryTitle : finished === "complete" ? copy.completeTitle : copy.passedTitle}</h4>
        {finished === "retry" ? <p className="font-semibold">{copy.retryAdvice}</p> : <><p className="big my-3 text-4xl tracking-[.2em] text-gold">{"⭐".repeat(hearts)}</p><p className="font-semibold">{finished === "complete" ? copy.completeAdvice : `${copy.nextLabel}: ${copy.scenarios[levelIndex + 1]?.name}`}</p>{finished === "complete" && <ol className="my-4 list-inside list-decimal text-left font-semibold">{copy.guideSteps.map(([title, body]) => <li key={title}>{title}: {body}</li>)}</ol>}</>}
        <button type="button" onClick={() => finished === "retry" ? beginLevel(levelIndex) : finished === "complete" ? beginLevel(0) : beginLevel(levelIndex + 1)} className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-navy bg-navy px-5 py-2 font-extrabold text-gold"><RotateCcw className="size-4" aria-hidden="true" />{finished === "retry" ? copy.retry : finished === "complete" ? copy.replay : copy.nextLevel}</button>
      </div></div>}
    </section>
  );
}
