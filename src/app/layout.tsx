import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080D1B",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Ultimate E-Commerce Seller Toolkit | 350+ Templates & Tools",
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Get ready-to-use e-commerce seller calculators, dashboards, spreadsheets, and business templates. Complete digital toolkit for online sellers at ₹299.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.brandName,
    title: "Ultimate E-Commerce Seller Toolkit | 350+ Templates & Tools",
    description:
      "Get ready-to-use e-commerce seller calculators, dashboards, spreadsheets, and business templates. Complete digital toolkit for online sellers at ₹299.",
    images: [
      {
        url: "/images/vp-marketing/hero-poster.png",
        width: 1254,
        height: 1254,
        alt: "Ultimate E-Commerce Seller Toolkit promotional showcase and dashboard preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ultimate E-Commerce Seller Toolkit | 350+ Templates & Tools",
    description:
      "Ready-to-use calculators, dashboards, inventory trackers, and business templates for online sellers at ₹299.",
    images: ["/images/vp-marketing/hero-poster.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#080D1B] text-white selection:bg-[#397BFF]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
