import type { Metadata } from "next";

import { LearningPage } from "@/components/learning-page";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Top Arena Community",
  description: "How Top Arena Community collects, uses and protects information, including newsletter sign-ups and cookies.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/privacy` } } : {}),
};

const SECTIONS = [
  {
    title: "What we collect",
    text: "If you subscribe to updates, we store the email address you give us. We may also receive standard technical data such as browser type and pages visited, through our hosting provider and analytics.",
  },
  {
    title: "How we use it",
    text: "We use your information to send the newsletter you asked for, improve the guides and fix problems on the site. We do not sell personal data.",
  },
  {
    title: "Cookies",
    text: "We use cookies and similar storage for preferences such as language and theme. See the Cookie Policy for details.",
  },
  {
    title: "Your choices",
    text: "You can unsubscribe from emails at any time and ask us to delete your address by contacting us.",
  },
  {
    title: "Third parties",
    text: "Some services we rely on, such as hosting and analytics, process data on our behalf under their own privacy terms. Card data and images are provided by third-party sources as credited on each page.",
  },
];

export default function PrivacyPage() {
  return (
    <LearningPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="This page explains what information we handle when you use Top Arena Community and how you can control it. Last updated: December 2026."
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
