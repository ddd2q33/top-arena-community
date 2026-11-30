"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/strategies", label: "Strategies" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-navy bg-navy text-white">
      <div className="cr-container flex min-h-[78px] flex-wrap items-center justify-between gap-4 py-3">
        <Link href="/" className="cr-link flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-11 place-items-center rounded-xl border-[3px] border-gold bg-gold font-display text-xl text-navy shadow-[0_3px_0_rgba(255,255,255,0.35)]">
            100
          </span>
          <span className="font-display text-2xl leading-none text-gold">
            Clash Strategies
            <span className="block font-sans text-[11px] font-extrabold tracking-[0.18em] text-sky">
              TOP ARENA COMMUNITY
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 font-extrabold lg:flex">
          {LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : link.href.startsWith("/#")
                  ? false
                  : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`cr-link text-white hover:text-gold ${active ? "text-gold underline decoration-gold decoration-4 underline-offset-8" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/#subscribe" className="cr-btn cr-btn-nav cr-link">
            Get the free guide
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border-[3px] border-sky text-sky lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t-2 border-sky/40 bg-navy px-5 py-4 lg:hidden"
        >
          <ul className="cr-container flex flex-col gap-1 font-extrabold">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="cr-link block rounded-lg px-3 py-2.5 text-white hover:bg-white/10 hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
