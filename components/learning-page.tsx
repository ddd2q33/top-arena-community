import type { ReactNode } from "react";

export function LearningPage({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main>
      <section className="cr-hero">
        <div className="cr-container">
          <span className="cr-eyebrow">{eyebrow}</span>
          <h1 className="cr-heading mt-5 max-w-4xl text-white [text-shadow:0_4px_0_var(--cr-navy)]">{title}</h1>
          <p className="cr-intro mb-0 max-w-3xl rounded-2xl border-[3px] border-navy bg-white/85 p-4 text-navy shadow-[0_5px_0_rgba(11,37,69,0.25)]">
            {description}
          </p>
        </div>
      </section>
      <section className="cr-section">
        <div className="cr-container">{children}</div>
      </section>
    </main>
  );
}
