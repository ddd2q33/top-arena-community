import type { Metadata } from "next";
import Link from "next/link";

import { LearningPage } from "@/components/learning-page";
import { QUICK_RULES } from "@/lib/learning";
import { siteUrl } from "@/lib/site";
import { strategyPath } from "@/lib/strategies";

export const metadata: Metadata = {
  title: "Clash Royale Quick Rules",
  description: "Six practical Clash Royale rules for reading the arena, making positive elixir trades, and choosing when to attack.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/quick-rules` } } : {}),
};

export default function QuickRulesPage() {
  return (
    <LearningPage
      eyebrow="Quick rules"
      title="Small decisions add up to better games."
      description="Keep these principles in mind while you play. Each one helps you choose when to wait, defend, pressure, or turn a small opening into a tower push."
    >
      <div className="mb-8 max-w-3xl">
        <h2 className="cr-subheading mb-3 text-navy">Six rules to take into your next match</h2>
        <p className="mb-0 text-lg font-semibold leading-relaxed text-navy/75">Pick one rule to focus on for a few games. Building one consistent habit is more useful than trying to change every decision at once.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {QUICK_RULES.map((rule, index) => (
          <article key={rule.number} className="cr-card border-[3px] border-navy bg-white">
            <span className="text-xs font-black uppercase tracking-[0.16em] text-[#1d6fb8]">Rule {String(index + 1).padStart(2, "0")}</span>
            <h2 className="mt-2 font-display text-2xl leading-tight text-navy">{rule.name}</h2>
            <p className="mt-2 font-extrabold text-navy/80">{rule.tag}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-sky/20 p-4">
                <h3 className="mb-1 text-sm font-black uppercase tracking-wide text-navy">Use it when</h3>
                <p className="mb-0 font-semibold leading-relaxed text-navy/80">{rule.whenToUse}</p>
              </div>
              <div className="rounded-xl bg-red-50 p-4">
                <h3 className="mb-1 text-sm font-black uppercase tracking-wide text-navy">Avoid this mistake</h3>
                <p className="mb-0 font-semibold leading-relaxed text-navy/80">{rule.commonMistake}</p>
              </div>
            </div>
            {!!rule.proTip?.length && (
              <ul className="my-5 space-y-2 pl-5 font-semibold leading-relaxed text-navy/80 marker:text-blue">
                {rule.proTip.map((tip) => <li key={tip}>{tip}</li>)}
              </ul>
            )}
            <Link href={strategyPath(rule.number)} className="font-extrabold text-[#1d6fb8] underline underline-offset-4">Read the full principle →</Link>
          </article>
        ))}
      </div>
    </LearningPage>
  );
}
