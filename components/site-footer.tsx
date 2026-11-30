import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-navy bg-navy py-12 text-center font-bold text-white">
      <div className="cr-container">
        <p className="font-display text-2xl text-gold">100 Clash Royale Strategies</p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-sky">
          This is an unofficial fan guide. It is not affiliated with, endorsed or
          sponsored by Supercell. Clash Royale is a trademark of Supercell.
        </p>
        <nav aria-label="Footer" className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm">
          <Link href="/" className="cr-link hover:text-gold">Home</Link>
          <Link href="/strategies" className="cr-link hover:text-gold">Strategies</Link>
          <Link href="/blog" className="cr-link hover:text-gold">Blog</Link>
          <Link href="/#faq" className="cr-link hover:text-gold">FAQ</Link>
        </nav>
        <p className="mt-6 text-xs text-sky/80">© {new Date().getFullYear()} Top Arena Community</p>
      </div>
    </footer>
  );
}
