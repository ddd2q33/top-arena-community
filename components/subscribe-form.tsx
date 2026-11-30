"use client";

import { CheckCircle2, Download } from "lucide-react";
import { useState, type FormEvent } from "react";

type Props = {
  id?: string;
  buttonLabel?: string;
  className?: string;
};

export function SubscribeForm({
  id = "email",
  buttonLabel = "Send me the book",
  className = "",
}: Props) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        id={id === "email" ? undefined : id}
        role="status"
        className={`rounded-2xl border-[3px] border-navy bg-white p-6 text-navy ${className}`}
      >
        <p className="flex items-center gap-2 font-display text-2xl">
          <CheckCircle2 className="size-6 text-green-600" aria-hidden />
          Download ready!
        </p>
        <p className="mt-2 font-bold">
          Your copy of 100 Clash Royale Strategies is ready below.
        </p>
        <a
          className="cr-btn cr-btn-gold cr-link mt-5"
          href="/book/100-Clash-Royale-Strategies.pdf"
          download
        >
          <Download aria-hidden />
          Download the book (PDF)
        </a>
        <p className="mt-4 text-xs font-bold text-navy/70">
          Email capture is not connected yet — the download works right away.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-wrap gap-3 ${className}`}>
      <label className="sr-only" htmlFor={`${id}-input`}>
        Email address
      </label>
      <input
        id={`${id}-input`}
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Your best email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="cr-input"
      />
      <button type="submit" className="cr-btn cr-link">
        {buttonLabel}
      </button>
    </form>
  );
}
