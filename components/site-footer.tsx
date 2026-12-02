"use client";

import Link from "next/link";
import Image from "next/image";
import { useSiteLanguage } from "@/components/site-language-provider";

export function SiteFooter() {
  const { t } = useSiteLanguage();
  return (
    <footer className="border-t-4 border-navy bg-navy py-12 text-center font-bold text-white">
      <div className="cr-container">
        <Link href="/" className="cr-link inline-block" aria-label="Top Arena Community home">
          <Image
            src="/logo.png"
            alt="Top Arena Community"
            width={480}
            height={320}
            className="mx-auto h-24 w-36 object-contain"
          />
        </Link>
        <nav aria-label="Learning tools" className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          <Link href="/learn" className="cr-link text-white hover:text-gold">{t("learningHub")}</Link>
          <Link href="/decks" className="cr-link text-white hover:text-gold">{t("decks")}</Link>
          <Link href="/cards" className="cr-link text-white hover:text-gold">{t("cardCatalog")}</Link>
          <Link href="/matchups" className="cr-link text-white hover:text-gold">{t("matchups")}</Link>
          <Link href="/quick-rules" className="cr-link text-white hover:text-gold">{t("quickRules")}</Link>
          <Link href="/interactions" className="cr-link text-white hover:text-gold">{t("cardInteractions")}</Link>
          <Link href="/challenges" className="cr-link text-white hover:text-gold">{t("challenges")}</Link>
        </nav>
        <p className="mt-4 text-xs text-sky/80">© 2026 Top Arena Community</p>
      </div>
    </footer>
  );
}
