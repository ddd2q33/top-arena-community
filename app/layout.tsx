import type { Metadata } from "next";
import { Lilita_One, Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteLanguageProvider } from "@/components/site-language-provider";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const lilita = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lilita",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Clash Royale Strategy Guide: 100 Tips to Win More | Top Arena",
    template: "%s | Top Arena",
  },
  description:
    "Improve at Clash Royale with 100 practical strategies and 50 quick rules. Learn deck building, elixir trades, defense and counter pushes in this visual guide.",
  keywords: [
    "Clash Royale",
    "Clash Royale strategy guide",
    "Clash Royale tips",
    "Clash Royale strategies",
    "Clash Royale decks",
    "how to get better at Clash Royale",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    siteName: "Top Arena",
    title: "Clash Royale Strategy Guide: 100 Tips to Win More",
    description:
      "Learn Clash Royale strategy, deck building, elixir trades and defense with 100 practical tips and 50 quick rules.",
    images: ["/images/book-cover.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clash Royale Strategy Guide: 100 Tips to Win More",
    description:
      "100 Clash Royale strategies and 50 quick rules for smarter battles.",
    images: ["/images/book-cover.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${lilita.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <SiteLanguageProvider>
            <SiteHeader />
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </SiteLanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
