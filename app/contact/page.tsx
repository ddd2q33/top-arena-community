import type { Metadata } from "next";

import { LearningPage } from "@/components/learning-page";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Top Arena Community",
  description: "Get in touch with the Top Arena Community team about cards, strategies, corrections or partnerships.",
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/contact` } } : {}),
};

const CONTACT_EMAIL = "contact@example.com";

export default function ContactPage() {
  return (
    <LearningPage
      eyebrow="Contact"
      title="Questions, corrections or ideas? Get in touch."
      description="We read every message. Tell us what you found, what you need and, if it is a correction, the page or card it refers to."
    >
      <section className="cr-card mb-8 border-[3px] border-navy bg-white p-6 sm:p-9">
        <h2 className="mb-3 font-display text-3xl text-navy">Email the team</h2>
        <p className="mb-5 max-w-3xl text-lg font-semibold leading-relaxed text-muted-foreground">
          For general questions, feedback, content corrections and partnership requests, write to us directly.
        </p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="cr-btn cr-btn-gold inline-flex">{CONTACT_EMAIL}</a>
      </section>

      <section className="cr-card border-2 border-navy/10 bg-white p-6 sm:p-9">
        <h2 className="mb-3 font-display text-2xl text-navy">Before you write</h2>
        <ul className="m-0 space-y-2 pl-5 font-semibold leading-relaxed text-muted-foreground">
          <li>Card stats come from RoyaleTools at level 11 (Tournament Standard). Balance changes can shift them, so mention the date you checked.</li>
          <li>We are an independent fan project and are not affiliated with or endorsed by Supercell.</li>
          <li>Please do not send account details or passwords.</li>
        </ul>
      </section>
    </LearningPage>
  );
}
