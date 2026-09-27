"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { format, parseISO } from "date-fns";
import Container from "@/components/container";
import { DottedSeparator } from "@/components/separator";
import { motion } from "motion/react";
import { IconArrowLeft } from "@tabler/icons-react";

export type BlogArticleFrontMatter = {
  title: string;
  publishedAt: string;
  summary?: string;
  image?: string;
  readingTime?: { text: string };
};

type BlogArticleShellProps = {
  frontMatter: BlogArticleFrontMatter;
  children: React.ReactNode;
};

export function BlogArticleShell({
  frontMatter,
  children,
}: BlogArticleShellProps) {
  const router = useRouter();
  const [isEntering, setIsEntering] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      router.push("/blog");
    }, 550);
  };

  const dateLabel = format(parseISO(frontMatter.publishedAt), "MMMM d, yyyy");

  return (
    <div className="relative min-h-screen bg-theme-bg">
      {/* 1. Entrance Curtain: Slides from top to bottom, unveiling the article page */}
      {isEntering && (
        <motion.div
          key="blog-enter-curtain"
          initial={{ y: "0%" }}
          animate={{ y: "100%" }}
          transition={{
            duration: 0.85,
            ease: [0.83, 0, 0.17, 1],
          }}
          onAnimationComplete={() => setIsEntering(false)}
          className="fixed inset-0 z-[9999] pointer-events-none bg-theme-bg shadow-2xl border-b border-foreground/10"
        />
      )}

      {/* 2. Exit Curtain: Slides from top to bottom when going back to the blog list */}
      {isExiting && (
        <motion.div
          key="blog-exit-curtain"
          initial={{ y: "-100%" }}
          animate={{ y: "0%" }}
          transition={{
            duration: 0.7,
            ease: [0.83, 0, 0.17, 1],
          }}
          className="fixed inset-0 z-[9999] pointer-events-none bg-theme-bg shadow-2xl border-b border-foreground/10"
        />
      )}

      <Container>
        <article className="pt-8 md:pt-10">
          {/* Top Back Link */}
          <div className="mb-6">
            <button
              onClick={handleBack}
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-foreground/50 hover:text-foreground transition-colors cursor-pointer"
            >
              <IconArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
              <span>back to all articles</span>
            </button>
          </div>

          <h1 className="text-foreground text-xl md:text-2xl font-semibold tracking-tight leading-snug">
            {frontMatter.title}
          </h1>

          {frontMatter.summary ? (
            <p className="text-foreground/70 pt-3 text-sm md:text-base leading-relaxed">
              {frontMatter.summary}
            </p>
          ) : null}

          <div className="text-foreground/50 mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs">
            <span>1xcoder</span>
            <span aria-hidden className="text-foreground/30">
              ·
            </span>
            <time dateTime={frontMatter.publishedAt}>{dateLabel}</time>
            {frontMatter.readingTime?.text ? (
              <>
                <span aria-hidden className="text-foreground/30">
                  ·
                </span>
                <span>{frontMatter.readingTime.text}</span>
              </>
            ) : null}
          </div>

          {frontMatter.image ? (
            <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 shadow-md dark:border-neutral-800 dark:bg-neutral-900">
              <img
                src={frontMatter.image}
                alt={frontMatter.title}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}

          <DottedSeparator className="my-8" />

          <div className="prose prose-neutral prose-headings:scroll-mt-24 prose-a:text-primary prose-a:no-underline hover:prose-a:underline max-w-none">
            {children}
          </div>

          <DottedSeparator className="mt-12 mb-6" />

          <div className="pb-12">
            <button
              onClick={handleBack}
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-foreground/50 hover:text-foreground transition-colors cursor-pointer"
            >
              <IconArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
              <span>back to all articles</span>
            </button>
          </div>
        </article>
      </Container>
    </div>
  );
}
