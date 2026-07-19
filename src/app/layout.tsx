import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { PreferencesProvider } from "@/providers/PreferencesProvider";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://stadiumos.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "StadiumOS AI — Smart Stadium Operations Platform",
    template: "%s · StadiumOS AI",
  },
  description:
    "GenAI-powered operations platform for FIFA World Cup 2026 stadiums — crowd intelligence, smart navigation, transportation, sustainability, and emergency response for fans, organizers, volunteers, and staff.",
  keywords: [
    "stadium operations",
    "FIFA World Cup 2026",
    "smart stadium",
    "generative AI",
    "crowd intelligence",
  ],
  authors: [{ name: "StadiumOS AI" }],
  openGraph: {
    title: "StadiumOS AI — Smart Stadium Operations Platform",
    description:
      "GenAI-powered operations intelligence for FIFA World Cup 2026 stadiums.",
    type: "website",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "StadiumOS AI",
    description: "GenAI-powered stadium operations platform for World Cup 2026.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <PreferencesProvider>{children}</PreferencesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
