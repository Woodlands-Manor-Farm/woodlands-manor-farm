import type { Metadata } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/components/marketing/chat-widget";
import { MobileBookBar } from "@/components/booking/mobile-book-bar";
import { GoogleAnalytics } from "@/components/marketing/google-analytics";
import { MetaPixel } from "@/components/marketing/meta-pixel";
import { ConversionTracking } from "@/components/marketing/conversion-tracking";
import { NewsletterPopup } from "@/components/marketing/newsletter-popup";
import { StructuredData } from "@/components/seo/structured-data";
import { SITE } from "@/lib/constants/seo";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-jost",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}, ${SITE.tagline}`,
    template: `%s, ${SITE.name}`,
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    title: `${SITE.name}, ${SITE.tagline}`,
    description: SITE.description,
    images: [
      {
        url: "/images/cottages/9792dd1b5f66d139.jpg",
        width: 1200,
        height: 630,
        alt: "Holiday cottages with a heated indoor pool at Woodlands Manor Farm, Bude, Cornwall",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name}, ${SITE.tagline}`,
    description: SITE.description,
    images: ["/images/cottages/9792dd1b5f66d139.jpg"],
  },
  robots: { index: true, follow: true },
  verification: {
    other: { "facebook-domain-verification": "qdkafjy3e4ko6h2poa47oeazl43hyk" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${playfair.variable} ${jost.variable}`}>
      <body className="bg-[var(--color-cream)] text-[var(--color-text-dark)]">
        <StructuredData />
        <Link
          href="/win-a-cornish-escape/"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 250,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#24362b",
            color: "#f7f4ef",
            fontSize: 13,
            textDecoration: "none",
            padding: "0 16px",
            whiteSpace: "nowrap",
            overflow: "hidden",
          }}
        >
          <span>
            🎄&nbsp; <strong style={{ color: "#e9c46a" }}>WIN a yurt break</strong> &mdash; play our Christmas tree
            game&nbsp;<span style={{ textDecoration: "underline" }}>→</span>
          </span>
        </Link>
        <Header />
        <main style={{ paddingTop: 40 }}>{children}</main>
        <Footer />
        <MobileBookBar />
        <NewsletterPopup />
        <ChatWidget />
        <GoogleAnalytics />
        <MetaPixel />
        <ConversionTracking />
      </body>
    </html>
  );
}
