import type { Metadata } from "next";

import { DecisionChallenge } from "@/components/decision-challenge";
import { LearningPage } from "@/components/learning-page";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clash Royale Decision Challenges",
  description: "Practice Clash Royale decision-making with match situations and clear explanations for each play.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/challenges` } } : {}),
};

export default function ChallengesPage() {
  return (
    <LearningPage
      eyebrow="Decision challenges"
      title="What would you play right now?"
      description="Read the situation, choose your play, and compare your reasoning with a clear explanation. The goal is to build a repeatable way to think through each match."
    >
      <DecisionChallenge />
    </LearningPage>
  );
}
