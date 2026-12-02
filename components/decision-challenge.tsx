"use client";

import { useState } from "react";

import { DECISION_CHALLENGES } from "@/lib/learning";

export function DecisionChallenge() {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [answerIndex, setAnswerIndex] = useState<number | null>(null);
  const challenge = DECISION_CHALLENGES[challengeIndex];
  const answeredCorrectly = answerIndex === challenge.correctIndex;

  function nextChallenge() {
    setChallengeIndex((current) => (current + 1) % DECISION_CHALLENGES.length);
    setAnswerIndex(null);
  }

  return (
    <section className="cr-card mx-auto max-w-3xl border-[3px] border-navy shadow-[0_9px_0_rgba(11,37,69,0.16)]" aria-labelledby="challenge-title">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full border-2 border-navy/15 bg-gold/30 px-4 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-navy">Match situation</span>
        <span className="text-sm font-extrabold text-navy/60">Challenge {challengeIndex + 1} of {DECISION_CHALLENGES.length}</span>
      </div>
      <h2 id="challenge-title" className="cr-subheading mb-7 text-navy">{challenge.prompt}</h2>
      <div className="grid gap-3">
        {challenge.options.map((option, index) => {
          const selected = answerIndex === index;
          const correct = answerIndex !== null && index === challenge.correctIndex;
          const incorrect = selected && !answeredCorrectly;
          return (
            <button
              key={option}
              type="button"
              className={`rounded-xl border-[3px] px-4 py-4 text-left font-extrabold transition-colors ${correct ? "border-emerald-700 bg-emerald-50 text-emerald-950" : incorrect ? "border-red-700 bg-red-50 text-red-950" : "border-navy/15 bg-white text-navy hover:border-blue hover:bg-sky/20"}`}
              onClick={() => setAnswerIndex(index)}
              disabled={answerIndex !== null}
              aria-pressed={selected}
            >
              <span className="mr-3 inline-grid size-7 place-items-center rounded-full bg-navy text-sm text-white">{String.fromCharCode(65 + index)}</span>
              {option}
              {correct && <span className="ml-2" aria-hidden="true">✓</span>}
            </button>
          );
        })}
      </div>
      {answerIndex !== null && (
        <div className="mt-6 rounded-xl bg-navy p-5 text-white" role="status" aria-live="polite">
          <p className="mb-1 font-display text-xl text-gold">{answeredCorrectly ? "Good read." : "Here is the stronger play."}</p>
          <p className="mb-2 font-semibold leading-relaxed">{challenge.explanation}</p>
          <p className="mb-0 text-sm font-extrabold text-sky">Principle: {challenge.principle}</p>
        </div>
      )}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="mb-0 text-sm font-bold text-navy/65">Think about elixir, counters, and what happens after your play.</p>
        {answerIndex !== null && <button type="button" className="cr-btn cr-btn-gold" onClick={nextChallenge}>Next situation <span aria-hidden="true">→</span></button>}
      </div>
    </section>
  );
}
