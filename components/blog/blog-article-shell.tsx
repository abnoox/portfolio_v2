"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { format, parseISO } from "date-fns";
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
    <div className="relative flex min-h-screen flex-col bg-theme-bg">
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
          className="pointer-events-none fixed inset-0 z-[9999] border-b border-foreground/10 bg-theme-bg shadow-2xl"
        />
      )}

      {isExiting && (
        <motion.div
          key="blog-exit-curtain"
          initial={{ y: "-100%" }}
          animate={{ y: "0%" }}
          transition={{
            duration: 0.7,
            ease: [0.83, 0, 0.17, 1],
          }}
          className="pointer-events-none fixed inset-0 z-[9999] border-b border-foreground/10 bg-theme-bg shadow-2xl"
        />
      )}

      <div className="home-grid-column flex flex-1 flex-col">
        <div aria-hidden="true" className="h-[139px] shrink-0 border-x border-edge md:h-[133px]" />
        <div className="px-4 sm:px-6">
          <div className="hatch-strip stack-hatch border-y border-edge" aria-hidden="true" />
        </div>

        <div className="grid-section blog-article-grid flex flex-1 flex-col">
          <article className="relative px-4 pt-8 pb-0 sm:px-6">
          <div className="mb-5">
            <button
              onClick={handleBack}
              className="group inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-foreground/50 transition-colors hover:text-foreground"
            >
              <IconArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
              <span>back to all articles</span>
            </button>
          </div>

          <header className="work-header relative">
            <h1 className="font-pixel text-[26px] leading-snug font-semibold sm:text-3xl">
              {frontMatter.title}
            </h1>
          </header>

          {frontMatter.summary ? (
            <p className="pt-4 text-sm leading-relaxed text-foreground/70 md:text-base">
              {frontMatter.summary}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs text-foreground/50">
            <span>Abnox</span>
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
            <div className="blog-cover-frame mt-6">
              <img
                src={frontMatter.image}
                alt={frontMatter.title}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}

          <DottedSeparator className="my-8" />

            <div className="blog-prose">{children}</div>
          </article>

          <div className="pt-10 pb-10">
            <DottedSeparator />
          </div>
        </div>
      </div>
    </div>
  );
}
