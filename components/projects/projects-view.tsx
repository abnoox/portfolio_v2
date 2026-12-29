"use client";

import React, { useMemo, useState } from "react";
import {
  IconSearch,
  IconArrowUpRight,
  IconBrandGithub,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { StickerWord } from "@/components/sticker-word";
import { HandNote } from "@/components/hand-note";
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
    id: "nook-toast",
    title: "Nook Toast",
    category: "Web Dev",
    domain: "github.com",
    year: "2026",
    status: "Open Source",
    description:
      "Minimal, tactile toast notification component built for React applications.",
    tags: ["React", "TypeScript", "UI"],
    href: "https://github.com/abnoox/nook-toast",
    githubHref: "https://github.com/abnoox/nook-toast",
  },
  {
    id: "on-page",
    title: "onpage",
    category: "Web Dev",
    domain: "react-onpage.vercel.app",
    year: "2026",
    status: "Live Project",
    description:
      "An easy way to edit MDX directly on your page with a remark plugin.",
    tags: ["React", "MDX", "TypeScript"],
    href: "https://react-onpage.vercel.app",
    githubHref: "https://github.com/abnoox/on_page",
  },
  {
    id: "resound",
    title: "resound",
    category: "Web Dev",
    domain: "resound.ana.sh",
    year: "2026",
    status: "Open Source",
    description:
      "Layered interaction sounds for the web, synthesized live with Web Audio and zero runtime dependencies.",
    tags: ["Web Audio", "TypeScript", "Sound"],
    href: "https://github.com/abnoox/resound",
    githubHref: "https://github.com/abnoox/resound",
  },
  {
    id: "flint",
    title: "flint",
    category: "Web Dev",
    domain: "react-flint.vercel.app",
    year: "2026",
    status: "Live Project",
    description:
      "Zero dependency effects for React.",
    tags: ["React", "TypeScript", "Effects"],
    href: "https://react-flint.vercel.app",
    githubHref: "https://github.com/abnoox/flint",
  },
  {
    id: "swash",
    title: "swash",
    category: "UI/UX Design",
    domain: "github.com",
    year: "2026",
    status: "Open Source",
    description:
      "Forty-eight text effects for React.",
    tags: ["React", "TypeScript", "Typography"],
    href: "https://github.com/abnoox/swash",
    githubHref: "https://github.com/abnoox/swash",
  },
  {
    id: "meero",
    title: "meero",
    category: "AI Tools",
    domain: "meerroo.vercel.app",
    year: "2026",
    status: "Live Project",
    description:
      "An AI-powered CLI that turns plain English into shell commands, guards dangerous ones, and fixes itself.",
    tags: ["AI", "CLI", "TypeScript"],
    href: "https://meerroo.vercel.app",
    githubHref: "https://github.com/abnoox/meero",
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
    <div className="home-grid-column">
      <div className="grid-section hatch-strip" aria-hidden="true" />

      {/* Header Section */}
      <section className="grid-section">
        <aside className="note-aside note-aside-left">
          <HandNote text="things I've built" rotate={-4} />
        </aside>
        <header className="about-header">
          <h1 className="font-pixel text-3xl leading-none font-semibold">
            Projects
          </h1>
        </header>
        <div className="about-body">
          <motion.ul
            className="about-list"
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.li variants={FADE_UP_VARIANT}>
              A curated collection of digital{" "}
              <StickerWord kind="box" delay={1}>
                products
              </StickerWord>
              , interactive{" "}
              <StickerWord kind="wrench" delay={2}>
                tools
              </StickerWord>
              , and creative experiments I have built over the years.
            </motion.li>
            <motion.li variants={FADE_UP_VARIANT}>
              Focused on intuitive{" "}
              <StickerWord kind="layers" delay={3}>
                interfaces
              </StickerWord>
              , smooth performance, and turning thoughtful ideas into practical solutions.
            </motion.li>
          </motion.ul>
        </div>
      </section>

      <div className="grid-section hatch-strip" aria-hidden="true" />

      <section className="grid-section">
        <div className="flex flex-col gap-6 px-4 py-8 sm:px-6">
          {/* Search Bar */}
          <div className="relative w-full">
            <label htmlFor="project-search" className="sr-only">
              Search projects by title or technology
            </label>
            <IconSearch
              className="text-foreground/65 pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
              aria-hidden
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className={cn(
                "w-full rounded-[14px] border border-[var(--edge-strong)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] py-2.5 pr-3.5 pl-10 text-[15px] text-foreground shadow-[0_2px_0_var(--edge)] transition-all",
                "placeholder:text-foreground/55",
                "focus:outline-none focus:border-foreground/40 focus:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] focus:shadow-[0_3px_0_var(--edge-strong)]",
              )}
              autoComplete="off"
            />
          </div>

          {/* Projects Items */}
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-3.5 pt-2"
          >
            {filteredProjects.length === 0 ? (
              <p className="text-foreground/70 py-8 text-sm">
                No projects match that filter.
              </p>
            ) : (
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={FADE_UP_VARIANT}
                    layout
                    whileHover={{ x: 2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  >
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3.5 rounded-[14px] border-[1.5px] border-[#18181b] bg-[#edebe5] bg-[url('/receipts/pocket.webp')] bg-[length:100%_100%] bg-center bg-no-repeat px-4 py-3 shadow-[0_0_0_2.5px_#ffffff,0_2.5px_0_2.5px_rgba(24,24,27,0.16),0_3px_6px_rgba(24,24,27,0.1)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_0_2.5px_#ffffff,0_3px_0_2.5px_rgba(24,24,27,0.16),0_5px_10px_rgba(24,24,27,0.16)]"
                    >
                      {/* Favicon / Icon Box */}
                      <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-black/15 bg-neutral-100 shadow-[0_1px_0_rgba(24,24,27,0.12)]">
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
                              span.className = "fallback-text text-[10px] font-bold text-foreground uppercase";
                              span.innerText = project.title.slice(0, 2);
                              parent.appendChild(span);
                            }
                          }}
                        />
                      </div>

                      {/* Title / Description */}
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="font-pixel text-[17px] font-bold leading-snug text-[#18181b]">
                          {project.title}
                        </span>
                        <span className="truncate text-[14px] font-normal leading-relaxed text-[#52525b]">
                          {project.description}
                        </span>
                      </div>

                      {/* Right: Link Button */}
                      <div className="shrink-0 pl-2">
                        <span className="inline-flex size-8 items-center justify-center rounded-lg border border-black/15 bg-neutral-100 text-[#52525b] shadow-[0_1px_0_rgba(24,24,27,0.12)] transition-all group-hover:border-black/30 group-hover:text-[#18181b]">
                          <IconArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};
