"use client";

import React, { useState } from "react";
import { Subheading } from "./subheading";
import { Box } from "./box";
import { DottedSeparator } from "@/components/separator";
import {
  FreeCodeCampIcon,
  GeeksforGeeksIcon,
  YouTubeIcon,
  GDGIcon,
  FirebaseIcon,
  NeonIcon,
  PosthogIcon,
  CursorIcon,
  StrapiIcon,
  PandasIcon,
  NumpyIcon,
} from "./icons/general";
import {
  IconBrandNextjs,
  IconBrandReact,
  IconBrandTypescript,
  IconBrandTailwind,
  IconBrandFramerMotion,
  IconBrandNodejs,
  IconBrandPython,
  IconBrandMongodb,
  IconBrandReactNative,
  IconBrandAws,
  IconBrandDocker,
  IconBrandVercel,
  IconBrandCloudflare,
  IconBrandGithub,
  IconBrandFigma,
  IconBrandSentry,
  IconBolt,
  IconBox,
  IconPlayerPlay,
  IconLayersIntersect,
  IconShieldCheck,
  IconServer,
  IconServer2,
  IconDatabase,
  IconDroplet,
  IconApi,
  IconCpu,
  IconBroadcast,
  IconDeviceMobile,
  IconGitMerge,
  IconTerminal2,
  IconRoute,
  IconBug,
  IconRocket,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

type ToolCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Mobile"
  | "DevOps & Cloud"
  | "Tools";

type ToolItem = {
  title: string;
  category: ToolCategory;
  role: string;
  icon: React.ReactNode;
  brandColor: string;
  glowColor: string;
  badge?: string;
};

export const Companies = () => {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>("Frontend");

  const learningCommunities = [
    {
      title: "freeCodeCamp",
      description:
        "Learned frontend web design, responsive layouts, JavaScript basics, and core web skills.",
      skeleton: (
        <FreeCodeCampIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      boxClassName:
        "bg-linear-to-b from-blue-400 to-blue-600 ring-offset-blue-500",
    },
    {
      title: "GeeksforGeeks",
      description:
        "Learned full stack web development with Node.js, backend systems, and database design.",
      skeleton: (
        <GeeksforGeeksIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      boxClassName:
        "bg-linear-to-b from-emerald-400 to-emerald-600 ring-offset-emerald-500",
    },
    {
      title: "YouTube",
      description:
        "Learned Python, FastAPI, Pandas, and NumPy to build APIs and work with real data.",
      skeleton: (
        <YouTubeIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      boxClassName:
        "bg-linear-to-b from-red-500 to-rose-600 ring-offset-red-500",
    },
    {
      title: "GDG Live Pakistan",
      description:
        "Active community member joining Google Developer Group meetups and local tech events.",
      skeleton: (
        <GDGIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      boxClassName:
        "bg-linear-to-b from-rose-400 to-rose-600 ring-offset-rose-500",
    },
  ];

  const toolsAndTech: ToolItem[] = [
    // Frontend
    {
      title: "Next.js",
      category: "Frontend",
      role: "React Framework",
      badge: "Core Stack",
      icon: (
        <IconBrandNextjs className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-neutral-700 to-neutral-950 ring-offset-neutral-800",
      glowColor: "group-hover:border-neutral-400/40 group-hover:shadow-neutral-500/10",
    },
    {
      title: "React",
      category: "Frontend",
      role: "UI Library",
      badge: "Core Stack",
      icon: (
        <IconBrandReact className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-cyan-400 to-blue-600 ring-offset-cyan-500",
      glowColor: "group-hover:border-cyan-400/40 group-hover:shadow-cyan-500/10",
    },
    {
      title: "Astro",
      category: "Frontend",
      role: "Content Framework",
      icon: (
        <IconRocket className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-purple-500 to-pink-600 ring-offset-purple-500",
      glowColor: "group-hover:border-pink-500/40 group-hover:shadow-pink-500/10",
    },
    {
      title: "TypeScript",
      category: "Frontend",
      role: "Typed JavaScript",
      badge: "Essential",
      icon: (
        <IconBrandTypescript className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-blue-500 to-blue-700 ring-offset-blue-600",
      glowColor: "group-hover:border-blue-500/40 group-hover:shadow-blue-500/10",
    },
    {
      title: "Tailwind CSS",
      category: "Frontend",
      role: "Styling Engine",
      badge: "Core Stack",
      icon: (
        <IconBrandTailwind className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-cyan-400 to-teal-600 ring-offset-teal-500",
      glowColor: "group-hover:border-teal-400/40 group-hover:shadow-teal-500/10",
    },
    {
      title: "Shadcn UI",
      category: "Frontend",
      role: "Component Library",
      icon: (
        <IconBox className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-zinc-700 to-zinc-900 ring-offset-zinc-800",
      glowColor: "group-hover:border-zinc-400/40 group-hover:shadow-zinc-500/10",
    },
    {
      title: "Framer Motion",
      category: "Frontend",
      role: "Motion & Animations",
      icon: (
        <IconBrandFramerMotion className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-purple-500 to-indigo-600 ring-offset-purple-500",
      glowColor: "group-hover:border-purple-400/40 group-hover:shadow-purple-500/10",
    },
    {
      title: "GSAP",
      category: "Frontend",
      role: "Performant Animation",
      icon: (
        <IconPlayerPlay className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-green-500 to-emerald-700 ring-offset-emerald-600",
      glowColor: "group-hover:border-green-400/40 group-hover:shadow-green-500/10",
    },
    {
      title: "Zustand",
      category: "Frontend",
      role: "State Management",
      icon: (
        <IconLayersIntersect className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-amber-500 to-orange-700 ring-offset-amber-600",
      glowColor: "group-hover:border-amber-400/40 group-hover:shadow-amber-500/10",
    },
    {
      title: "Zod",
      category: "Frontend",
      role: "Schema Validation",
      icon: (
        <IconShieldCheck className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-indigo-500 to-blue-700 ring-offset-indigo-600",
      glowColor: "group-hover:border-indigo-400/40 group-hover:shadow-indigo-500/10",
    },

    // Backend
    {
      title: "Node.js",
      category: "Backend",
      role: "JS Runtime",
      badge: "Core Stack",
      icon: (
        <IconBrandNodejs className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-green-500 to-emerald-700 ring-offset-green-600",
      glowColor: "group-hover:border-green-500/40 group-hover:shadow-green-500/10",
    },
    {
      title: "Express.js",
      category: "Backend",
      role: "REST Framework",
      icon: (
        <IconServer className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-zinc-600 to-zinc-900 ring-offset-zinc-700",
      glowColor: "group-hover:border-zinc-400/40 group-hover:shadow-zinc-500/10",
    },
    {
      title: "Python",
      category: "Backend",
      role: "Programming Language",
      badge: "Core Stack",
      icon: (
        <IconBrandPython className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-blue-500 to-indigo-600 ring-offset-blue-500",
      glowColor: "group-hover:border-blue-400/40 group-hover:shadow-blue-500/10",
    },
    {
      title: "FastAPI",
      category: "Backend",
      role: "Async High-Speed API",
      icon: (
        <IconBolt className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-teal-400 to-emerald-600 ring-offset-teal-500",
      glowColor: "group-hover:border-teal-400/40 group-hover:shadow-teal-500/10",
    },
    {
      title: "Pandas",
      category: "Backend",
      role: "Data Manipulation",
      icon: (
        <PandasIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-indigo-600 to-purple-800 ring-offset-indigo-600",
      glowColor: "group-hover:border-indigo-400/40 group-hover:shadow-indigo-500/10",
    },
    {
      title: "NumPy",
      category: "Backend",
      role: "Numerical Computing",
      icon: (
        <NumpyIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-sky-500 to-blue-700 ring-offset-blue-600",
      glowColor: "group-hover:border-sky-400/40 group-hover:shadow-sky-500/10",
    },
    {
      title: "Prisma",
      category: "Backend",
      role: "Type-Safe ORM",
      icon: (
        <IconDatabase className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-cyan-600 to-blue-800 ring-offset-cyan-700",
      glowColor: "group-hover:border-cyan-500/40 group-hover:shadow-cyan-500/10",
    },
    {
      title: "Drizzle ORM",
      category: "Backend",
      role: "Lightweight SQL ORM",
      icon: (
        <IconDroplet className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-lime-500 to-green-700 ring-offset-lime-600",
      glowColor: "group-hover:border-lime-400/40 group-hover:shadow-lime-500/10",
    },
    {
      title: "REST APIs",
      category: "Backend",
      role: "API Architecture",
      icon: (
        <IconApi className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-purple-500 to-indigo-700 ring-offset-purple-600",
      glowColor: "group-hover:border-purple-400/40 group-hover:shadow-purple-500/10",
    },
    {
      title: "Inngest",
      category: "Backend",
      role: "Event-Driven Workflows",
      icon: (
        <IconCpu className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-indigo-500 to-blue-600 ring-offset-indigo-500",
      glowColor: "group-hover:border-indigo-400/40 group-hover:shadow-indigo-500/10",
    },
    {
      title: "Socket.IO",
      category: "Backend",
      role: "Real-Time Engine",
      icon: (
        <IconBroadcast className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-neutral-700 to-neutral-950 ring-offset-neutral-800",
      glowColor: "group-hover:border-neutral-400/40 group-hover:shadow-neutral-500/10",
    },

    // Database
    {
      title: "PostgreSQL",
      category: "Database",
      role: "Relational SQL DB",
      badge: "Core Stack",
      icon: (
        <IconDatabase className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-blue-600 to-indigo-900 ring-offset-blue-700",
      glowColor: "group-hover:border-blue-500/40 group-hover:shadow-blue-500/10",
    },
    {
      title: "MongoDB",
      category: "Database",
      role: "Document NoSQL DB",
      icon: (
        <IconBrandMongodb className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-emerald-500 to-green-800 ring-offset-emerald-600",
      glowColor: "group-hover:border-emerald-400/40 group-hover:shadow-emerald-500/10",
    },
    {
      title: "Redis",
      category: "Database",
      role: "In-Memory Cache",
      icon: (
        <IconServer2 className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-red-500 to-rose-700 ring-offset-rose-600",
      glowColor: "group-hover:border-red-400/40 group-hover:shadow-red-500/10",
    },
    {
      title: "Supabase",
      category: "Database",
      role: "Backend & Postgres",
      icon: (
        <IconBolt className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-emerald-400 to-teal-700 ring-offset-teal-600",
      glowColor: "group-hover:border-emerald-400/40 group-hover:shadow-emerald-500/10",
    },
    {
      title: "Neon Postgres",
      category: "Database",
      role: "Serverless SQL DB",
      icon: (
        <NeonIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-teal-400 to-emerald-600 ring-offset-teal-500",
      glowColor: "group-hover:border-teal-400/40 group-hover:shadow-teal-500/10",
    },
    {
      title: "Firebase",
      category: "Database",
      role: "Realtime DB & Auth",
      icon: (
        <FirebaseIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-amber-400 to-orange-600 ring-offset-amber-500",
      glowColor: "group-hover:border-orange-400/40 group-hover:shadow-orange-500/10",
    },

    // Mobile
    {
      title: "React Native",
      category: "Mobile",
      role: "Cross-Platform Mobile",
      badge: "Core Stack",
      icon: (
        <IconBrandReactNative className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-sky-400 to-blue-600 ring-offset-sky-500",
      glowColor: "group-hover:border-sky-400/40 group-hover:shadow-sky-500/10",
    },
    {
      title: "Expo",
      category: "Mobile",
      role: "Universal App Suite",
      icon: (
        <IconDeviceMobile className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-neutral-700 to-neutral-950 ring-offset-neutral-800",
      glowColor: "group-hover:border-neutral-400/40 group-hover:shadow-neutral-500/10",
    },

    // DevOps & Cloud
    {
      title: "AWS",
      category: "DevOps & Cloud",
      role: "Cloud Infrastructure",
      icon: (
        <IconBrandAws className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-orange-400 to-amber-600 ring-offset-orange-500",
      glowColor: "group-hover:border-orange-400/40 group-hover:shadow-orange-500/10",
    },
    {
      title: "Docker",
      category: "DevOps & Cloud",
      role: "Containerization",
      icon: (
        <IconBrandDocker className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-blue-500 to-cyan-700 ring-offset-blue-600",
      glowColor: "group-hover:border-blue-400/40 group-hover:shadow-blue-500/10",
    },
    {
      title: "Vercel",
      category: "DevOps & Cloud",
      role: "Edge Deployments",
      icon: (
        <IconBrandVercel className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-neutral-700 to-neutral-950 ring-offset-neutral-800",
      glowColor: "group-hover:border-neutral-400/40 group-hover:shadow-neutral-500/10",
    },
    {
      title: "Cloudflare",
      category: "DevOps & Cloud",
      role: "CDN & Edge Workers",
      icon: (
        <IconBrandCloudflare className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-orange-500 to-amber-600 ring-offset-orange-500",
      glowColor: "group-hover:border-orange-400/40 group-hover:shadow-orange-500/10",
    },
    {
      title: "Nginx",
      category: "DevOps & Cloud",
      role: "Reverse Proxy",
      icon: (
        <IconServer className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-green-600 to-emerald-800 ring-offset-emerald-700",
      glowColor: "group-hover:border-green-500/40 group-hover:shadow-green-500/10",
    },
    {
      title: "Linux",
      category: "DevOps & Cloud",
      role: "Server Environment",
      icon: (
        <IconTerminal2 className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-amber-500 to-yellow-600 ring-offset-amber-500",
      glowColor: "group-hover:border-amber-400/40 group-hover:shadow-amber-500/10",
    },
    {
      title: "CI / CD",
      category: "DevOps & Cloud",
      role: "Automated Pipelines",
      icon: (
        <IconGitMerge className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-blue-500 to-indigo-600 ring-offset-blue-500",
      glowColor: "group-hover:border-blue-400/40 group-hover:shadow-blue-500/10",
    },

    // Tools & Workflow
    {
      title: "Cursor",
      category: "Tools",
      role: "AI Code Editor",
      badge: "Primary",
      icon: (
        <CursorIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-indigo-500 to-purple-700 ring-offset-indigo-600",
      glowColor: "group-hover:border-purple-400/40 group-hover:shadow-purple-500/10",
    },
    {
      title: "n8n",
      category: "Tools",
      role: "Workflow Automations",
      icon: (
        <IconRoute className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-rose-500 to-red-600 ring-offset-rose-500",
      glowColor: "group-hover:border-rose-400/40 group-hover:shadow-rose-500/10",
    },
    {
      title: "Git & GitHub",
      category: "Tools",
      role: "Version Control",
      badge: "Daily",
      icon: (
        <IconBrandGithub className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-neutral-700 to-neutral-950 ring-offset-neutral-800",
      glowColor: "group-hover:border-neutral-400/40 group-hover:shadow-neutral-500/10",
    },
    {
      title: "Figma",
      category: "Tools",
      role: "UI & Prototype Design",
      icon: (
        <IconBrandFigma className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-purple-500 to-rose-600 ring-offset-purple-500",
      glowColor: "group-hover:border-rose-400/40 group-hover:shadow-rose-500/10",
    },
    {
      title: "PostHog",
      category: "Tools",
      role: "Product Analytics",
      icon: (
        <PosthogIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-yellow-400 to-amber-600 ring-offset-amber-500",
      glowColor: "group-hover:border-amber-400/40 group-hover:shadow-amber-500/10",
    },
    {
      title: "Sentry",
      category: "Tools",
      role: "Error & Crash Tracking",
      icon: (
        <IconBrandSentry className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-purple-600 to-indigo-800 ring-offset-purple-700",
      glowColor: "group-hover:border-purple-400/40 group-hover:shadow-purple-500/10",
    },
    {
      title: "Strapi",
      category: "Tools",
      role: "Headless CMS",
      icon: (
        <StrapiIcon className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-indigo-500 to-violet-700 ring-offset-indigo-600",
      glowColor: "group-hover:border-indigo-400/40 group-hover:shadow-indigo-500/10",
    },
    {
      title: "Cypress",
      category: "Tools",
      role: "E2E Testing",
      icon: (
        <IconBug className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      brandColor: "from-emerald-500 to-teal-700 ring-offset-emerald-600",
      glowColor: "group-hover:border-emerald-400/40 group-hover:shadow-emerald-500/10",
    },
  ];

  const categories: ToolCategory[] = [
    "Frontend",
    "Backend",
    "Database",
    "Mobile",
    "DevOps & Cloud",
    "Tools",
  ];

  const filteredTools = toolsAndTech.filter(
    (tool) => tool.category === activeCategory,
  );

  return (
    <div className="flex flex-col gap-10">
      {/* SECTION 1: LEARNING & COMMUNITIES (Original UI layout) */}
      <motion.section
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col gap-4"
      >
        <Subheading>Learning & Communities</Subheading>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {learningCommunities.map((item, index) => (
            <motion.div
              key={item.title}
              variants={FADE_UP_VARIANT}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={cn(
                "flex flex-col gap-3 rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4 transition-colors hover:border-foreground/20 hover:bg-foreground/[0.04]",
                index === 3 && "sm:col-span-3 sm:flex-row sm:items-center sm:justify-between",
              )}
            >
              <div className="flex items-center gap-2.5 shrink-0">
                <Box className={item.boxClassName}>{item.skeleton}</Box>
                <p className="text-foreground text-sm font-medium">
                  {item.title}
                </p>
              </div>
              <p
                className={cn(
                  "text-foreground/70 text-xs md:text-sm leading-relaxed",
                  index === 3 && "sm:text-right",
                )}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Dotted Separator between Learning & Communities and Tools & Technologies */}
      <DottedSeparator />

      {/* SECTION 2: TOOLS & TECHNOLOGIES (Original Filter Tabs Style + Modern Crafted Cards) */}
      <motion.section
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Subheading>Tools & Technologies</Subheading>
          <span className="text-foreground/45 font-mono text-xs">
            {filteredTools.length} {filteredTools.length === 1 ? "tool" : "tools"}
          </span>
        </div>

        {/* Category Filter Tabs (Previous Original Filter Style) */}
        <div className="flex flex-wrap items-center gap-1.5 pb-1">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${isActive
                    ? "bg-foreground text-background shadow-xs font-semibold"
                    : "bg-foreground/[0.04] text-foreground/65 hover:bg-foreground/[0.08] hover:text-foreground"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Filtered Tools Grid */}
        <motion.div
          key={activeCategory}
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4"
        >
          {filteredTools.map((tool) => (
            <motion.div
              key={tool.title}
              variants={FADE_UP_VARIANT}
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-foreground/10 bg-white/70 p-3 shadow-2xs backdrop-blur-xs transition-all duration-300 dark:bg-foreground/[0.02]",
                "hover:border-foreground/25 hover:bg-white/95 hover:shadow-md dark:hover:bg-foreground/[0.05]",
                tool.glowColor,
              )}
            >
              {/* Subtle Ambient Radial Highlight */}
              <div className="pointer-events-none absolute -right-6 -top-6 size-20 rounded-full bg-foreground/[0.02] blur-xl transition-opacity group-hover:opacity-100 dark:bg-white/[0.02]" />

              <div className="flex items-start justify-between gap-2">
                {/* Icon */}
                <Box
                  className={cn(
                    "transition-transform duration-300 group-hover:scale-105",
                    tool.brandColor,
                  )}
                >
                  {tool.icon}
                </Box>

                {/* Badge or Category Pill */}
                {tool.badge ? (
                  <span className="rounded border border-primary/20 bg-primary/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-primary">
                    {tool.badge}
                  </span>
                ) : (
                  <span className="rounded bg-foreground/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-foreground/45 group-hover:text-foreground/70 transition-colors">
                    {tool.category}
                  </span>
                )}
              </div>

              {/* Title & Tag */}
              <div className="mt-2.5 flex flex-col">
                <span className="truncate text-xs font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {tool.title}
                </span>
                <span className="truncate text-[11px] text-foreground/60 transition-colors group-hover:text-foreground/80">
                  {tool.role}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </div>
  );
};
