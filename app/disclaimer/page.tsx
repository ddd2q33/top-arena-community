import type { Metadata } from "next";

import { LearningPage } from "@/components/learning-page";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer | Top Arena Community",
  description: "Important information about the independent status of Top Arena Community and the accuracy of its game content.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/disclaimer` } } : {}),
};

const SECTIONS = [
  {
    title: "Unofficial project",
    text: "Top Arena Community is an independent fan project. Clash Royale and related names, cards and artwork are trademarks of Supercell. We are not affiliated with or endorsed by Supercell.",
  },
  {
    title: "Game data",
    text: "Stats are based on RoyaleTools at level 11 (Tournament Standard) and may be outdated after balance changes. Always check the live game before relying on a value.",
  },
  {
    title: "No guarantee of results",
    text: "Strategies and matchup notes describe general tendencies. They do not guarantee wins, rankings or any outcome in competitive play.",
  },
];

export default function DisclaimerPage() {
  return (
    <LearningPage
      eyebrow="Legal"
      title="Disclaimer"
      description="Please read this before relying on the guides, stats or strategies on Top Arena Community. Last updated: December 2026."
    >
      <div className="grid gap-4">
        {SECTIONS.map((section) => (
          <section key={section.title} className="cr-card border-2 border-navy/10 bg-white p-6 sm:p-7">
            <h2 className="mb-2 font-display text-2xl text-navy">{section.title}</h2>
            <p className="mb-0 font-semibold leading-relaxed text-muted-foreground">{section.text}</p>
          </section>
        ))}
      </div>
    </LearningPage>
  );
}
