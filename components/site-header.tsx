"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SITE_LANGUAGES } from "@/lib/site-language";
import { useSiteLanguage } from "@/components/site-language-provider";


const LINKS = [
  { href: "/strategies", key: "strategies" },
  { href: "/decks", key: "decks" },
  { href: "/cards", key: "cards" },
  { href: "/matchups", key: "matchups" },
  { href: "/interactions", key: "cardInteractions" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useSiteLanguage();

  if (pathname === "/strategies/01-reading-the-arena") return null;

  return (
    <header className="sticky top-0 z-50 border-b-4 border-navy bg-navy text-white">
      <div className="cr-container grid min-h-[78px] grid-cols-[auto_1fr_auto] items-center gap-5 py-3">
        <Link href="/" className="cr-link" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt="Top Arena Community"
            width={384}
            height={256}
            priority
            className="h-16 w-24 object-contain sm:h-20 sm:w-[120px]"
          />
        </Link>

        <nav aria-label={t("mainMenu")} className="hidden items-center justify-self-center gap-4 font-extrabold capitalize xl:flex 2xl:gap-6">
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
                {t(link.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <label className="sr-only" htmlFor="site-language">{t("selectLanguage")}</label>
          <select
            id="site-language"
            value={locale}
            onChange={(event) => setLocale(event.target.value as (typeof SITE_LANGUAGES)[number]["code"])}
            className="h-11 min-w-[68px] rounded-xl border-2 border-sky bg-navy px-2 text-sm font-black text-white outline-none focus:ring-2 focus:ring-gold"
          >
            {SITE_LANGUAGES.map((language) => <option key={language.code} value={language.code}>{language.short}</option>)}
          </select>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border-[3px] border-sky text-sky xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={t("mobileMenu")}
          className="border-t-2 border-sky/40 bg-navy px-5 py-4 lg:hidden"
        >
          <ul className="cr-container flex flex-col gap-1 font-extrabold capitalize">
            {LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`cr-link block rounded-lg px-3 py-2.5 transition-colors ${active ? "bg-gold font-black text-navy" : "text-white hover:bg-white/10 hover:text-gold"}`}
                  >
                    {t(link.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
