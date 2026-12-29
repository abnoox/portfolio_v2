import Providers from "./providers";
import "./globals.css";

import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Schibsted_Grotesk, Geist } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistPixelGrid } from "geist/font/pixel";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Preloader } from "@/components/preloader";
import { HolidayExperience } from "@/components/holiday-experience";
const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const analyticsScriptUrl = process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT_URL;
const analyticsDomain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;

const siteUrl = "https://abnoox.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abdullah (Abnox) | Design Engineer & Tech Explorer",
    template: "%s | Abdullah (Abnox)",
  },
  description:
    "Abdullah Ramzan (Abnox) is a Design Engineer and Tech Explorer from Islamabad, Pakistan. He builds clean, fast websites and mobile apps with Next.js, React, TypeScript, Tailwind CSS, and Python.",
  keywords: [
    "Abdullah",
    "Abdullah Ramzan",
    "Abnox",
    "Islamabad",
    "Design Engineer",
    "Tech Explorer",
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
    icon: [{ url: "/logo.jpg", type: "image/jpeg" }],
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    title: "Abdullah (Abnox) | Design Engineer & Tech Explorer",
    description:
      "Abdullah Ramzan (Abnox) is a Design Engineer and Tech Explorer from Islamabad, Pakistan. He builds clean, fast websites and mobile apps with Next.js, React, TypeScript, Tailwind CSS, and Python.",
    url: siteUrl,
    siteName: "Abdullah Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo.jpg",
        width: 512,
        height: 512,
        alt: "Abdullah Abnox Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah (Abnox) | Design Engineer & Tech Explorer",
    description:
      "Abdullah Ramzan (Abnox) is a Design Engineer and Tech Explorer from Islamabad, Pakistan. He builds clean, fast websites and mobile apps with Next.js, React, TypeScript, Tailwind CSS, and Python.",
    images: ["/logo.jpg"],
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
        GeistPixelGrid.variable,
        "font-sans antialiased",
      )}
      suppressHydrationWarning
    >
      <body className={cn("font-display bg-theme-bg")}>
        <Preloader />
        <HolidayExperience />
        <Navbar />
        <main className="relative z-[3]">
          <Providers>{children}</Providers>
        </main>
        <div className="relative z-[3]">
          <Footer />
        </div>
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
