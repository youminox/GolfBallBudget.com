import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import ClientEffects from "@/components/ClientEffects";
import { ADSENSE_CLIENT, SITE_DOMAIN, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Interactive golf ball spend calculator, 20-model swing-speed matcher, and independent Amazon comparisons of Titleist, Callaway, TaylorMade, Bridgestone, and Srixon golf balls and gear.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_DOMAIN,
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Calculate monthly and annual golf ball spend, compare compression and cover physics, and read real Amazon reviews of golf balls, gloves, rangefinders, bags, and mats.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Free golf ball budget calculator, ball matcher, and real Amazon golf equipment comparisons.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <head>
        <Script
          id="adsense-auto-ads"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-[#18181b]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
        <ClientEffects />
      </body>
    </html>
  );
}
