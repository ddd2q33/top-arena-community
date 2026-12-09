import type { Metadata } from "next";

import { LearningPage } from "@/components/learning-page";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions | Top Arena Community",
  description: "The terms that apply when you use Top Arena Community, including content use, accounts and limits of liability.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/terms` } } : {}),
};

const SECTIONS = [
  {
    title: "1. Using the site",
    text: "Top Arena Community is provided for personal, non-commercial learning about Clash Royale. You agree to use the site lawfully and not to disrupt it, scrape it at scale or misrepresent its content.",
  },
  {
    title: "2. Intellectual property",
    text: "Our guides, layouts and written strategies belong to Top Arena Community. Clash Royale, its cards, names and artwork belong to Supercell. Card images are used for identification and education under Supercell's Fan Content Policy.",
  },
  {
    title: "3. No affiliation",
    text: "This is an unofficial fan project. It is not sponsored, endorsed or approved by Supercell.",
  },
  {
    title: "4. Game information",
    text: "Stats, costs and balance details can change at any time. We aim to keep them accurate, but we do not guarantee they match the live game or any particular tournament rules.",
  },
  {
    title: "5. Limitation of liability",
    text: "The site is provided as is. To the extent permitted by law, we are not liable for losses arising from decisions made using its content, including in-game results.",
  },
  {
    title: "6. Changes",
    text: "We may update these terms. The date at the top of this page shows the latest revision. Continued use of the site means you accept the current terms.",
  },
];

export default function TermsPage() {
  return (
    <LearningPage
      eyebrow="Legal"
      title="Terms and Conditions"
      description="Please read these terms before using Top Arena Community. Last updated: December 2026."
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
