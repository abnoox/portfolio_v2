import type { Metadata } from "next";
import { InspirationIntro } from "@/components/inspiration-intro";
import { InspirationList, type InspirationItem } from "@/components/inspiration-list";

export const metadata: Metadata = {
  title: "Inspiration - Abnox",
  description:
    "Curated collection of UI inspiration websites, design engineering tools, and creative digital craft.",
  alternates: {
    canonical: "/inspiration",
  },
};

export default async function InspirationPage() {
  const items: InspirationItem[] = [
    {
      title: "Godly",
      description: "Truly godly web design inspiration and creative direction",
      href: "https://godly.website",
      domain: "godly.website",
      category: "Websites",
    },
    {
      title: "Minimal Gallery",
      description: "Curated gallery of clean, minimal website design",
      href: "https://minimal.gallery",
      domain: "minimal.gallery",
      category: "Websites",
    },
    {
      title: "Recent Design",
      description: "Archive of recently launched standout digital designs",
      href: "https://recent.design",
      domain: "recent.design",
      category: "Websites",
    },
    {
      title: "Inspora Design",
      description: "High-quality UI design inspiration gallery",
      href: "https://www.inspora.design",
      domain: "inspora.design",
      category: "Websites",
    },
    {
      title: "Noiced",
      description: "Curated brand and digital design showcases",
      href: "https://noiced.com",
      domain: "noiced.com",
      category: "Websites",
    },
    {
      title: "Codrops",
      description: "Cutting edge web experiments and UI motion tutorials",
      href: "https://tympanus.net/codrops",
      domain: "tympanus.net",
      category: "Websites",
    },
    {
      title: "Vibrant",
      description: "Curated gallery of vibrant, expressive web design",
      href: "https://vibrant.design",
      domain: "vibrant.design",
      category: "Websites",
    },
    {
      title: "Bento Grids",
      description: "Curated collection of bento-style layout inspiration",
      href: "https://bentogrids.com",
      domain: "bentogrids.com",
      category: "Websites",
    },
    {
      title: "Design Engineer Tools",
      description: "Handy utilities and resources for design engineers",
      href: "https://designengineer.tools",
      domain: "designengineer.tools",
      category: "Tools",
    },
    {
      title: "Animate Icons",
      description: "Smooth interactive animated icons library for React",
      href: "https://animateicons.in",
      domain: "animateicons.in",
      category: "Design & Fonts",
    },
    {
      title: "Open Source UI",
      description: "Directory of open source UI components and design systems",
      href: "https://opensourceui.in",
      domain: "opensourceui.in",
      category: "Tools",
    },
    {
      title: "Kitbitz",
      description: "Curated design assets, UI kits, and creative components",
      href: "https://kitbitz.art",
      domain: "kitbitz.art",
      category: "Design & Fonts",
    },
    {
      title: "Kombai",
      description: "Figma to code engine with clean React output",
      href: "https://kombai.com",
      domain: "kombai.com",
      category: "Tools",
    },
    {
      title: "Aceternity UI",
      description: "Animated React and Tailwind CSS UI components",
      href: "https://ui.aceternity.com",
      domain: "ui.aceternity.com",
      category: "Tools",
    },
    {
      title: "Wensity UI",
      description: "Modern UI component library for design engineers",
      href: "https://ui.wensity.com",
      domain: "ui.wensity.com",
      category: "Tools",
    },
    {
      title: "Magic UI",
      description: "Animated components and effects for landing pages",
      href: "https://magicui.design",
      domain: "magicui.design",
      category: "Tools",
    },
    {
      title: "Motion Primitives",
      description: "UI kit to make beautiful, animated interfaces",
      href: "https://motion-primitives.com",
      domain: "motion-primitives.com",
      category: "Tools",
    },
    {
      title: "Mobbin",
      description: "World's largest mobile and web UI design patterns",
      href: "https://mobbin.com",
      domain: "mobbin.com",
      category: "Websites",
    },
    {
      title: "Land-book",
      description: "Curated landing pages and product showcase gallery",
      href: "https://land-book.com",
      domain: "land-book.com",
      category: "Websites",
    },
    {
      title: "Bauhaus Clock",
      description: "A minimal and beautiful clock screensaver",
      href: "https://bauhausclock.com",
      domain: "bauhausclock.com",
      category: "Design & Fonts",
    },
    {
      title: "Departure Mono",
      description: "Beautiful pixel mono font for code and design",
      href: "https://departuremono.com",
      domain: "departuremono.com",
      category: "Design & Fonts",
    },
    {
      title: "Dieter Rams",
      description: "My timeless source of design inspiration",
      href: "https://rams-foundation.org",
      domain: "rams-foundation.org",
      category: "People",
    },
    {
      title: "Rauno",
      description: "Masterclass in interaction design & craft",
      href: "https://rauno.me",
      domain: "rauno.me",
      category: "People",
    },
    {
      title: "Hugeicons",
      description: "Using these icons in all of my projects",
      href: "https://hugeicons.com",
      domain: "hugeicons.com",
      category: "Design & Fonts",
    },
    {
      title: "Shadcn UI",
      description: "Modern accessible UI component primitives",
      href: "https://ui.shadcn.com",
      domain: "ui.shadcn.com",
      category: "Tools",
    },
  ];

  return (
    <div className="home-grid-column">
      <div className="grid-section hatch-strip" aria-hidden="true" />

      <InspirationIntro />

      <div className="grid-section hatch-strip" aria-hidden="true" />

      <section className="grid-section">
        <div className="px-4 py-8 sm:px-6">
          <InspirationList items={items} />
        </div>
      </section>
    </div>
  );
}
