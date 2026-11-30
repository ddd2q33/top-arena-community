import type { Metadata } from "next";
import { Lilita_One, Nunito } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "100 Clash Royale Strategies — Free Visual Guide | Top Arena",
    template: "%s | Top Arena",
  },
  description:
    "Download 100 Clash Royale Strategies, a complete visual guide with 50 quick rules. Learn elixir trades, counter pushes, defense and more to win more battles.",
  openGraph: {
    type: "website",
    title: "100 Clash Royale Strategies — Free Visual Guide",
    description:
      "100 strategies and 50 quick rules to play smarter in Clash Royale.",
    images: ["/images/book-cover.jpg"],
  },
  twitter: {
    card: "summary_large_image",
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
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
