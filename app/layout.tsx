import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://channel48.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Channel48 — Free Shopify B2B Readiness Audit",
    template: "%s | Channel48",
  },
  description:
    "Shopify opened B2B wholesale to every plan. Run a free configuration-readiness audit, get a 48-hour setup sprint plan, and see exactly what's blocking your wholesale channel.",
  openGraph: {
    title: "Channel48 — Free Shopify B2B Readiness Audit",
    description:
      "Run a free Shopify B2B configuration-readiness audit and get a concrete 48-hour setup sprint plan.",
    url: siteUrl,
    siteName: "Channel48",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Channel48 — Free Shopify B2B Readiness Audit",
    description:
      "Run a free Shopify B2B configuration-readiness audit and get a concrete 48-hour setup sprint plan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
