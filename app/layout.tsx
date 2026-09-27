import Providers from "./providers";
import "./globals.css";

import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Schibsted_Grotesk, Geist } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Settings } from "@/components/settings";
import { Preloader } from "@/components/preloader";
const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const analyticsScriptUrl = process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT_URL;
const analyticsDomain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;

const siteUrl = "https://1xcoder.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abdullah (1xcoder) | Full Stack Developer",
    template: "%s | Abdullah (1xcoder)",
  },
  description:
    "Personal portfolio of Abdullah (1xcoder), building web and mobile apps with Next.js, React, Node.js, Python, FastAPI, and n8n workflow tools.",
  keywords: [
    "Abdullah",
    "1xcoder",
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Shadcn UI",
    "Astro",
    "Node.js",
    "Express.js",
    "Python",
    "FastAPI",
    "Pandas",
    "NumPy",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Supabase",
    "Prisma",
    "Drizzle ORM",
    "REST APIs",
    "React Native",
    "Expo",
    "AWS",
    "Docker",
    "Vercel",
    "n8n",
    "Cursor",
    "freeCodeCamp",
    "GeeksforGeeks",
    "GDG Live Pakistan",
  ],
  authors: [{ name: "Abdullah", url: siteUrl }],
  creator: "Abdullah",
  publisher: "Abdullah",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Abdullah (1xcoder) | Full Stack Developer",
    description:
      "Personal portfolio of Abdullah (1xcoder), building web and mobile apps with Next.js, React, Node.js, Python, FastAPI, and n8n workflow tools.",
    url: siteUrl,
    siteName: "Abdullah Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Abdullah 1xcoder Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah (1xcoder) | Full Stack Developer",
    description:
      "Personal portfolio of Abdullah (1xcoder), building web and mobile apps with Next.js, React, Node.js, Python, FastAPI, and n8n workflow tools.",
    images: ["/logo.png"],
  },
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted-grotesk",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={cn(
        inter.variable,
        schibstedGrotesk.variable,
        GeistSans.variable,
        "font-sans antialiased",
      )}
      suppressHydrationWarning
    >
      <body className={cn("font-display bg-theme-bg")}>
        <Preloader />
        <Settings />
        <Navbar />
        <main>
          <Providers>{children}</Providers>
        </main>
        <Footer />
        {umamiWebsiteId && analyticsScriptUrl ? (
          <Script
            src={analyticsScriptUrl}
            data-website-id={umamiWebsiteId}
            strategy="afterInteractive"
          />
        ) : analyticsDomain && analyticsScriptUrl ? (
          <Script
            src={analyticsScriptUrl}
            data-domain={analyticsDomain}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
