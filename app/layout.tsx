import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "@/styles/globals.css";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { AttributionCapture } from "@/components/AttributionCapture";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Kansas City Solar Installation & Panel Removal`,
    template: `%s | ${siteConfig.name}`,
  },
  applicationName: siteConfig.name,
  // Stops iOS Safari from auto-linking (and restyling) numbers in body copy
  // that aren't phone numbers, while our real tel: links keep working.
  formatDetection: { telephone: false, address: false, email: false },
  description: siteConfig.description,
  keywords: [
    "solar installation Kansas City",
    "Kansas City solar company",
    "residential solar KC",
    "commercial solar Kansas City",
    "solar panel removal and reinstall",
    "solar insurance claim",
    "roofing solar removal",
    "DC Solar KC",
    "solar panels Lee's Summit",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  // og:image / twitter:image are supplied by the app/opengraph-image.tsx file
  // convention, which Next merges in automatically (including the absolute URL
  // and dimensions social crawlers require).
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Kansas City Solar Installation & Panel Removal`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Kansas City Solar Installation & Panel Removal`,
    description: siteConfig.description,
  },
  // Square logo on cream (gold skyline + sun dot, evergreen letters) — this is
  // what Google Search shows next to the site. Google prefers a raster icon in
  // multiples of 48px, so the .ico (16/32/48) and 192/512 PNGs come first; the
  // SVG is for modern browsers. iOS ignores SVG touch icons → 180px PNG.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // NOTE: no canonical here on purpose. Metadata is inherited, so a canonical
  // set on the layout would stamp the homepage URL onto EVERY route (/login,
  // /operations), telling Google those pages are duplicates of the homepage.
  // Each public page declares its own canonical instead — see app/page.tsx.
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  // Evergreen — matches the site header so the mobile browser chrome blends in.
  themeColor: "#1F4D36",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <GoogleTagManager />
      </head>
      <body className="font-sans">
        <AttributionCapture />
        {children}
      </body>
    </html>
  );
}
