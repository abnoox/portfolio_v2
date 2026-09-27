"use client";

import React, { useMemo, useState } from "react";
import {
  IconSearch,
  IconArrowUpRight,
  IconBrandGithub,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { DottedSeparator } from "@/components/separator";
import Container from "@/components/container";
import { cn } from "@/lib/utils";

export type ProjectCategory =
  | "Web Dev"
  | "App Dev"
  | "UI/UX Design"
  | "Graphic Design"
  | "AI Tools";

export type ProjectItem = {
  id: string;
  title: string;
  category: ProjectCategory;
  domain: string;
  year: string;
  description: string;
  tags: string[];
  href: string;
  githubHref: string;
  status: string;
};

const PROJECTS: ProjectItem[] = [
  {
    id: "reporack",
    title: "Repo Rack",
    category: "Web Dev",
    domain: "repo-rack.vercel.app",
    year: "2025",
    status: "Live Project",
    description:
      "Modern GitHub star history visualizer and comparison engine with 15+ curated themes, smart sampling algorithms, high resolution PNG export, and side by side growth analytics.",
    tags: ["Next.js 16", "Tailwind CSS v4", "Recharts", "TypeScript", "Edge Runtime"],
    href: "https://repo-rack.vercel.app/",
    githubHref: "https://github.com/1xcoder-1/repo_rack",
  },
  {
    id: "formy-ai",
    title: "Formy.ai",
    category: "AI Tools",
    domain: "formmy-ai.vercel.app",
    year: "2025",
    status: "Live Project",
    description:
      "Intelligent AI powered form building platform that generates complex dynamic forms in seconds with drag and drop canvas, custom branding, live analytics, and Kinde Auth.",
    tags: ["Next.js 14", "TypeScript", "Prisma", "Neon DB", "Kinde Auth", "dnd-kit"],
    href: "https://formmy-ai.vercel.app/",
    githubHref: "https://github.com/1xcoder-1/formy_ai",
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    category: "Web Dev",
    domain: "task-flow-99lm.vercel.app",
    year: "2025",
    status: "Live Project",
    description:
      "Full stack team management and real time collaboration workspace with Kanban, Timeline, and Calendar views, automated Inngest folder engines, and focus time tracking.",
    tags: ["Next.js 15", "React 19", "PostgreSQL", "Prisma", "Liveblocks", "Clerk", "Inngest"],
    href: "https://task-flow-99lm.vercel.app/",
    githubHref: "https://github.com/1xcoder-1/task_flow",
  },
  {
    id: "lume-notes",
    title: "Lume Notes",
    category: "Web Dev",
    domain: "lume-notes-web.vercel.app",
    year: "2025",
    status: "Open Source",
    description:
      "Multi tenant collaborative notes app featuring real time multiplayer editing with Liveblocks & Yjs, interactive visual knowledge graph, and AI document assistant.",
    tags: ["Next.js", "TypeScript", "Liveblocks", "Yjs", "Tailwind CSS", "NextAuth"],
    href: "https://lume-notes-web.vercel.app/",
    githubHref: "https://github.com/1xcoder-1/lume_notes",
  },
  {
    id: "snippet-master",
    title: "Snippet Master",
    category: "Web Dev",
    domain: "snippet-master-ashy.vercel.app",
    year: "2025",
    status: "Live Project",
    description:
      "Minimalist, high performance code snippet manager with syntax highlighting for 20+ languages, instant Cmd+K command palette, and public link sharing.",
    tags: ["Next.js 15", "Drizzle ORM", "Neon Postgres", "Tailwind CSS", "NextAuth"],
    href: "https://snippet-master-ashy.vercel.app/",
    githubHref: "https://github.com/1xcoder-1/snippet_master",
  },
  {
    id: "student-stream",
    title: "Student Stream",
    category: "Web Dev",
    domain: "student-stream-flsu.vercel.app",
    year: "2025",
    status: "Live Project",
    description:
      "Expense tracking and budgeting application built for students with Google Gemini AI coaching, automated category auto fill, email reminders, and PDF export.",
    tags: ["Next.js 14", "Supabase", "Google Gemini AI", "Recharts", "Nodemailer"],
    href: "https://student-stream-flsu.vercel.app/",
    githubHref: "https://github.com/1xcoder-1/student_stream",
  },
  {
    id: "grainy",
    title: "Grainy",
    category: "Web Dev",
    domain: "grainyf.vercel.app",
    year: "2024",
    status: "Live Project",
    description:
      "Interactive visual tool that transforms logos and images into dynamic moving particle dots with mouse interaction physics, custom tweak controls, and code export.",
    tags: ["React", "HTML5 Canvas", "Tailwind CSS", "TypeScript", "Physics Engine"],
    href: "https://grainyf.vercel.app/",
    githubHref: "https://github.com/1xcoder-1/grainy",
  },
  {
    id: "spylt",
    title: "SPYLT Drink Experience",
    category: "UI/UX Design",
    domain: "spylt-8r9j.vercel.app",
    year: "2024",
    status: "Live Project",
    description:
      "High impact interactive beverage brand showcase and animated product landing experience with fluid motion, 3D flavor cards, and micro interactions.",
    tags: ["React", "Vite", "Tailwind CSS", "GSAP", "Micro-Interactions"],
    href: "https://spylt-8r9j.vercel.app/",
    githubHref: "https://github.com/1xcoder-1",
  },
];

export const ProjectsView = () => {
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        item.domain.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <Container className="min-h-screen">
        {/* Header Section */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-7 pt-8 md:pt-10"
        >
          <motion.span
            variants={FADE_UP_VARIANT}
            className="text-foreground/45 font-mono text-[12px] font-medium tracking-[0.2em] uppercase"
          >
            WORKS &amp; PROJECTS
          </motion.span>
          <motion.p
            variants={FADE_UP_VARIANT}
            className="text-foreground text-base leading-relaxed"
          >
            A curated collection of digital products, interactive tools, and creative experiments I have built over the years.
          </motion.p>
          <motion.p
            variants={FADE_UP_VARIANT}
            className="text-foreground/80 text-base leading-relaxed"
          >
            Focused on intuitive interfaces, smooth performance, and turning thoughtful ideas into practical solutions that deliver real value.
          </motion.p>
        </motion.div>

        <DottedSeparator className="my-8" />

        <div className="flex flex-col gap-6">
          {/* Search Bar (100% Identical to Blog Page Search Bar) */}
          <motion.div variants={FADE_UP_VARIANT} className="relative">
            <label htmlFor="project-search" className="sr-only">
              Search projects by title or technology
            </label>
            <IconSearch
              className="text-foreground/40 pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
              aria-hidden
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by title…"
              className={cn(
                "w-full rounded-md border border-neutral-200 bg-white py-2.5 pr-3 pl-10 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100",
                "placeholder:text-foreground/40",
                "focus:border-primary focus:ring-primary focus:ring-1 focus:outline-none",
              )}
              autoComplete="off"
            />
          </motion.div>

          {/* Projects Items with Dotted Separator Lines */}
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate="show"
            className="flex flex-col pt-2"
          >
            {filteredProjects.length === 0 ? (
              <p className="text-foreground/70 text-sm">
                No projects match that filter.
              </p>
            ) : (
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <React.Fragment key={project.id}>
                    {index > 0 && <DottedSeparator className="my-6" />}
                    <motion.div
                      variants={FADE_UP_VARIANT}
                      layout
                      whileHover={{ x: 2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="group flex flex-col gap-2.5 py-2 transition-colors"
                    >
                      {/* Top Bar: Favicon + Title + Slash + Category + Status + Year */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
                          {/* Favicon / Icon Box matching Inspiration style */}
                          <div className="relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-md border border-black/10 bg-neutral-100 shadow-2xs dark:border-white/10 dark:bg-neutral-800">
                            <img
                              src={`https://www.google.com/s2/favicons?domain=${project.domain}&sz=64`}
                              alt={project.title}
                              className="size-4 object-contain"
                              onError={(e) => {
                                const target = e.currentTarget;
                                target.style.display = "none";
                                const parent = target.parentElement;
                                if (parent && !parent.querySelector(".fallback-text")) {
                                  const span = document.createElement("span");
                                  span.className = "fallback-text text-[10px] font-bold text-foreground/70 uppercase";
                                  span.innerText = project.title.slice(0, 2);
                                  parent.appendChild(span);
                                }
                              }}
                            />
                          </div>

                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 font-semibold text-foreground group-hover:text-primary transition-colors text-sm md:text-[15px] cursor-pointer"
                          >
                            <span>{project.title}</span>
                            <IconArrowUpRight className="size-4 text-foreground/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                          </a>

                          <span className="text-foreground/30 font-light select-none">/</span>

                          <span className="font-mono text-xs text-foreground/50">
                            {project.category}
                          </span>

                          {project.status && (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-foreground/60">
                              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              {project.status}
                            </span>
                          )}
                        </div>

                        <div className="shrink-0 flex items-center gap-3">
                          <span className="font-mono text-xs text-foreground/45">
                            {project.year}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-foreground/75 text-xs md:text-sm leading-relaxed max-w-2xl pl-8.5">
                        {project.description}
                      </p>

                      {/* Bottom Meta: Tags + Source + Domain Link */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 pl-8.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[11px] text-foreground/50 transition-colors group-hover:text-foreground/80"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center">
                          <a
                            href={project.githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs text-foreground/50 hover:text-foreground transition-colors cursor-pointer"
                          >
                            <IconBrandGithub className="size-3.5" />
                            <span>github</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  </React.Fragment>
                ))}
              </AnimatePresence>
            )}
          </motion.div>
        </div>
      </Container>
      <Container>
        <DottedSeparator className="my-8" />
      </Container>
    </>
  );
};
