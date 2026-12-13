import type { Metadata } from "next";
import ScrollManager from "@/components/layout/ScrollManager";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import ChatBubble from "@/components/site/ChatBubble";
import { cxFontVars } from "@/components/cinematic/fonts";
import { siteOrigin, withBasePath } from "@/lib/basePath";
import { siteConfig, seoKeywords } from "@/lib/content";
import "./globals.css";
import "@/components/cinematic/cinematic.css";
import "@/components/site/site.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: {
    default: `${siteConfig.name} — One AI Operating System for Your Entire Business`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: seoKeywords,
  icons: {
    icon: [
      // Adaptive SVG (Chrome/Firefox/Edge) — switches with OS light/dark theme
      { url: withBasePath("/favicon.svg"), type: "image/svg+xml" },
      // Transparent PNG fallbacks with theme media queries
      {
        url: withBasePath("/favicon-32x32-light.png"),
        sizes: "32x32",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: withBasePath("/favicon-32x32-dark.png"),
        sizes: "32x32",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: withBasePath("/favicon-16x16-light.png"),
        sizes: "16x16",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: withBasePath("/favicon-16x16-dark.png"),
        sizes: "16x16",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      // Universal transparent ICO / PNG for Safari and older browsers
      { url: withBasePath("/favicon.ico"), sizes: "any" },
      { url: withBasePath("/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
      { url: withBasePath("/icon-192.png"), sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: withBasePath("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    images: [withBasePath("/aarvanta-logo-header-mark.png")],
  },
  other: {
    "facebook-domain-verification": "cjpw9pc8dqex6t8kkk2dtlu9s6o9ks",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cxFontVars} h-full antialiased`}>
      <body className="min-h-full">
        <div className="cx cx-site">
          <ScrollManager />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <ChatBubble />
        </div>
      </body>
    </html>
  );
}
