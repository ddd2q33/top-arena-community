import type { Metadata } from "next";

import { LearningPage } from "@/components/learning-page";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy | Top Arena Community",
  description: "The cookies and similar storage Top Arena Community uses, and how to control them.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/cookies` } } : {}),
};

const SECTIONS = [
  {
    title: "Essential storage",
    text: "The site stores your language choice and theme preference so pages load the way you left them. This storage is required for those features to work.",
  },
  {
    title: "Analytics",
    text: "If analytics is enabled by our hosting provider, it may set cookies to count visits in aggregate. It does not identify you personally.",
  },
  {
    title: "Managing cookies",
    text: "You can clear or block cookies in your browser settings. Blocking essential storage may reset your language or theme preferences.",
  },
];

export default function CookiesPage() {
  return (
    <LearningPage
      eyebrow="Legal"
      title="Cookie Policy"
      description="A short overview of the cookies and local storage we use. Last updated: December 2026."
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
