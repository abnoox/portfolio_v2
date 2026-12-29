"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  IconSearch,
  IconVectorBezier,
  IconLayoutGrid,
  IconWaveSine,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";

const CARD_ICONS = [IconVectorBezier, IconLayoutGrid, IconWaveSine];

export type BlogIndexPost = {
  slug: string;
  title: string;
  publishedAt: string;
  summary?: string;
  image?: string;
  readingTime?: string;
};

type BlogIndexProps = {
  posts: BlogIndexPost[];
};

export function BlogIndex({ posts }: BlogIndexProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const sorted = useMemo(
    () =>
      [...posts].sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      ),
    [posts],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.summary && p.summary.toLowerCase().includes(q)),
    );
  }, [sorted, query]);

  return (
    <motion.section
      variants={STAGGER_CONTAINER}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6"
    >
      {/* Search Bar */}
      <div className="relative w-full">
        <label htmlFor="blog-search" className="sr-only">
          Search posts by title
        </label>
        <IconSearch
          className="text-foreground/65 pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
          aria-hidden
        />
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles..."
          className={cn(
            "w-full rounded-[14px] border border-[var(--edge-strong)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] py-2.5 pr-3.5 pl-10 text-[15px] text-foreground shadow-[0_2px_0_var(--edge)] transition-all",
            "placeholder:text-foreground/55",
            "focus:outline-none focus:border-foreground/40 focus:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] focus:shadow-[0_3px_0_var(--edge-strong)]",
          )}
          autoComplete="off"
        />
      </div>

      {/* Blog Articles List */}
      <motion.div
        variants={STAGGER_CONTAINER}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-4 pt-2"
      >
        {!filtered.length ? (
          <p className="text-foreground/70 py-8 text-sm">
            No posts match that filter.
          </p>
        ) : (
          <AnimatePresence mode="popLayout">
            {filtered.map((post, index) => {
              const ArtIcon = CARD_ICONS[index % CARD_ICONS.length];
              return (
                <motion.div
                  key={post.slug}
                  variants={FADE_UP_VARIANT}
                  layout
                  whileHover={{ x: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="writing-card-shell"
                >
                  <Link href={`/blog/${post.slug}`} className="writing-card group">
                    <span className="writing-card-num" aria-hidden="true">
                      {String(index + 1)
                        .padStart(2, "0")
                        .split("")
                        .map((digit, digitIndex) => (
                          <span key={digitIndex}>{digit}</span>
                        ))}
                    </span>

                    <span className="writing-card-art" aria-hidden="true">
                      <span className="writing-card-icon">
                        <ArtIcon />
                      </span>
                    </span>

                    <span className="writing-card-body">
                      <span className="writing-card-title">{post.title}</span>
                      {post.summary ? (
                        <span className="writing-card-summary">{post.summary}</span>
                      ) : null}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </motion.div>
    </motion.section>
  );
}

