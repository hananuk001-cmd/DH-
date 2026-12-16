import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.fullName} | Premium men's fashion`,
    template: `%s | ${siteConfig.name} — ${siteConfig.fullName}`,
  },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} — ${siteConfig.fullName}`,
  keywords: [
    "Desire Harmony",
    "DH menswear",
    "premium men's fashion India",
    "luxury menswear",
    "men's tailoring India",
    "men's shirts",
    "men's trousers",
    "men's jackets",
    "made in India fashion",
    "limited run menswear",
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  category: "fashion",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: `${siteConfig.name} — ${siteConfig.fullName}`,
    title: `${siteConfig.name} — ${siteConfig.fullName}`,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.fullName}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={cn(display.variable, sans.variable, "h-full")}
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col">
        {children}
        <Toaster theme="light" position="bottom-center" />
      </body>
    </html>
  );
}
