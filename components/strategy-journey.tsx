"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { StrategyOneSimulation } from "@/components/strategy-one-simulation";
import type { Strategy } from "@/lib/strategies";

type JourneyStep =
  | { kind: "info"; label: string; text: string }
  | { kind: "quiz"; question: string; options: string[]; answer: number; feedback: string }
  | { kind: "game" };

function buildSteps(strategy: Strategy): JourneyStep[] {
  const steps: JourneyStep[] = [{ kind: "info", label: "Spot it", text: strategy.idea }];

  if (strategy.plan) {
    strategy.plan.forEach((step) => steps.push({ kind: "info", label: step.label, text: step.text }));
  } else if (strategy.whenToUse) {
    steps.push({ kind: "info", label: "Use it", text: strategy.whenToUse });
  }

  if (strategy.commonMistake) steps.push({ kind: "info", label: "Avoid this", text: strategy.commonMistake });
  strategy.proTip?.forEach((tip, index) => steps.push({ kind: "info", label: `Tip ${index + 1}`, text: tip }));

  const right = strategy.dos?.[0] ?? strategy.proTip?.[0];
  const wrong = strategy.donts?.[0] ?? strategy.commonMistake;
  if (right && wrong) {
    const rightFirst = strategy.number % 2 === 0;
    steps.push({
      kind: "quiz",
      question: `Which move fits "${strategy.name}"?`,
      options: rightFirst ? [right, wrong] : [wrong, right],
      answer: rightFirst ? 0 : 1,
      feedback: `The right move: ${right}`,
    });
  }

  if (strategy.number === 1) steps.push({ kind: "game" });
  return steps;
}

export function StrategyJourney({ strategies }: { strategies: Strategy[] }) {
  const ordered = useMemo(() => [...strategies].sort((a, b) => a.number - b.number), [strategies]);
  const [strategyIndex, setStrategyIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const strategy = ordered[strategyIndex];
  const steps = useMemo(() => buildSteps(strategy), [strategy]);
  const step = steps[stepIndex];
  const canContinue = step.kind !== "quiz" || answer !== null;
  const progress = Math.round(((strategyIndex + stepIndex / steps.length) / ordered.length) * 100);
  const isLastStep = strategyIndex === ordered.length - 1 && stepIndex === steps.length - 1;

  function choose(index: number) {
    if (step.kind !== "quiz" || answer !== null) return;
    setAnswer(index);
    if (index === step.answer) setScore((value) => value + 1);
  }

  function goNext() {
    if (!canContinue) return;
    if (isLastStep) {
      setDone(true);
      return;
    }
    setAnswer(null);
    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
      return;
    }
    setStrategyIndex(strategyIndex + 1);
    setStepIndex(0);
  }

  function goBack() {
    setAnswer(null);
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
      return;
    }
    if (strategyIndex > 0) {
      setStrategyIndex(strategyIndex - 1);
      setStepIndex(buildSteps(ordered[strategyIndex - 1]).length - 1);
    }
  }

  function restart() {
    setStrategyIndex(0);
    setStepIndex(0);
    setAnswer(null);
    setScore(0);
    setDone(false);
  }

  return (
    <section aria-labelledby="strategy-journey-title" className="cr-card mb-12 overflow-hidden border-[3px] border-navy bg-white p-0">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-navy px-5 py-4 text-white sm:px-7">
        <div>
          <p className="m-0 text-[11px] font-black uppercase tracking-[0.18em] text-gold">Strategy journey</p>
          <h2 id="strategy-journey-title" className="m-0 mt-1 font-display text-2xl sm:text-3xl">
            {done ? "Journey complete" : `${String(strategy.number).padStart(2, "0")} · ${strategy.name}`}
          </h2>
        </div>
        <div className="flex items-center gap-4 text-sm font-extrabold">
          <span className="flex items-center gap-1 text-gold"><Trophy className="size-4" aria-hidden="true" />{score} pts</span>
          <span className="text-white/75">Strategy {strategyIndex + 1} of {ordered.length}</span>
        </div>
      </header>

      <div className="h-2 bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={done ? 100 : progress} aria-label="Journey progress">
        <div className="h-full bg-gold transition-[width] duration-500" style={{ width: `${done ? 100 : progress}%` }} />
      </div>

      <div className="p-5 sm:p-8">
        {done ? (
          <div className="mx-auto max-w-xl text-center">
            <p className="mb-2 text-5xl">🏆</p>
            <h3 className="mb-3 font-display text-3xl text-navy">You went through all {ordered.length} strategies.</h3>
            <p className="mb-6 font-semibold text-muted-foreground">You scored {score} points. Revisit any strategy below or start again to sharpen your decisions.</p>
            <button type="button" onClick={restart} className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-navy bg-gold px-5 py-2 font-extrabold text-navy hover:bg-gold/90">
              <RotateCcw className="size-4" aria-hidden="true" /> Start again
            </button>
          </div>
        ) : (
          <>
            <p className="mb-2 text-xs font-black uppercase tracking-wide text-muted-foreground">Step {stepIndex + 1} of {steps.length}</p>

            {step.kind === "info" && (
              <div className="min-h-[140px]">
                <h3 className="mb-3 font-display text-2xl text-navy sm:text-3xl">{step.label}</h3>
                <p className="m-0 max-w-3xl text-lg font-semibold leading-relaxed text-foreground">{step.text}</p>
              </div>
            )}

            {step.kind === "quiz" && (
              <div className="min-h-[140px]">
                <h3 className="mb-4 font-display text-2xl text-navy sm:text-3xl">{step.question}</h3>
                <div className="grid gap-3">
                  {step.options.map((option, index) => {
                    const state = answer === null
                      ? "border-border bg-background hover:border-navy"
                      : index === step.answer
                        ? "border-green-700 bg-green-50 dark:bg-green-950/40"
                        : answer === index
                          ? "border-red bg-red-50 dark:bg-red-950/40"
                          : "border-border bg-background opacity-60";
                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={answer !== null}
                        onClick={() => choose(index)}
                        className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-bold text-foreground transition-colors disabled:cursor-default ${state}`}
                      >
                        {answer !== null && index === step.answer && <CheckCircle2 className="size-5 shrink-0 text-green-700" aria-hidden="true" />}
                        {answer === index && index !== step.answer && <XCircle className="size-5 shrink-0 text-red" aria-hidden="true" />}
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
                {answer !== null && (
                  <p className="mb-0 mt-4 rounded-xl border-l-4 border-gold bg-gold/15 p-3 font-semibold text-foreground">
                    <strong>{answer === step.answer ? "Correct! " : "Not quite. "}</strong>{step.feedback}
                  </p>
                )}
              </div>
            )}

            {step.kind === "game" && (
              <div className="h-[760px] min-h-[620px] overflow-hidden rounded-2xl">
                <StrategyOneSimulation />
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-border pt-5">
              <button
                type="button"
                onClick={goBack}
                disabled={strategyIndex === 0 && stepIndex === 0}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-navy px-4 py-2 font-extrabold text-navy hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="size-4" aria-hidden="true" /> Back
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canContinue}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-navy bg-navy px-5 py-2 font-extrabold text-gold hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isLastStep ? "Finish" : "Next"} <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
