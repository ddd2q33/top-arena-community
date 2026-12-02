import type { Metadata } from "next";

import { LearningTools } from "@/components/learning-tools";
import { LearningPage } from "@/components/learning-page";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clash Royale Learning Hub",
  description: "Practice Clash Royale with deck guides, matchup plans, quick rules, card interactions, and decision challenges.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/learn` } } : {}),
};

export default function LearnPage() {
  return (
    <LearningPage
      eyebrow="The training ground"
      title="Build the decisions that win matches."
      description="Learn a deck, read the matchup, understand the card exchange, then put your decision-making to the test."
    >
      <div className="mb-8 max-w-3xl">
        <h2 className="cr-subheading mb-3 text-navy">Choose what you want to practice</h2>
        <p className="mb-0 text-lg font-semibold leading-relaxed text-navy/75">Each guide gives you one useful skill to take into your next match. Start anywhere, then connect the lessons into a complete game plan.</p>
      </div>
      <LearningTools compact />
    </LearningPage>
  );
}
