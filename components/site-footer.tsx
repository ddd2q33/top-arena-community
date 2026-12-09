"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSiteLanguage } from "@/components/site-language-provider";

export function SiteFooter() {
  const pathname = usePathname();
  const { t } = useSiteLanguage();
  if (pathname === "/strategies/01-reading-the-arena") return null;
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
          <Link href="/decks" className="cr-link text-white hover:text-gold">{t("decks")}</Link>
          <Link href="/cards" className="cr-link text-white hover:text-gold">{t("cardCatalog")}</Link>
          <Link href="/matchups" className="cr-link text-white hover:text-gold">{t("matchups")}</Link>
          <Link href="/quick-rules" className="cr-link text-white hover:text-gold">{t("quickRules")}</Link>
          <Link href="/interactions" className="cr-link text-white hover:text-gold">{t("cardInteractions")}</Link>
        </nav>
        <nav aria-label="Legal" className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs uppercase tracking-wide text-sky/90">
          <Link href="/contact" className="cr-link hover:text-gold">Contact</Link>
          <Link href="/terms" className="cr-link hover:text-gold">Terms and Conditions</Link>
          <Link href="/privacy" className="cr-link hover:text-gold">Privacy Policy</Link>
          <Link href="/cookies" className="cr-link hover:text-gold">Cookie Policy</Link>
          <Link href="/disclaimer" className="cr-link hover:text-gold">Disclaimer</Link>
        </nav>
        <p className="mt-4 text-xs text-sky/80">© 2026 Top Arena Community · Unofficial fan project, not endorsed by Supercell.</p>
      </div>
    </footer>
  );
}
