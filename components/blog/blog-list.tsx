"use client";

import React from "react";
import Link from "next/link";
import { HandNote } from "../hand-note";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import {
  IconVectorBezier,
  IconLayoutGrid,
  IconWaveSine,
} from "@tabler/icons-react";

type HomeBlogPost = {
  slug: string;
  title: string;
  publishedAt: string;
  summary?: string;
  image?: string;
};

const CARD_ART = [
  { Icon: IconVectorBezier, accent: "#2f6fff" },
  { Icon: IconLayoutGrid, accent: "#2f6fff" },
  { Icon: IconWaveSine, accent: "#2f6fff" },
];

const LEAN_SPRING = { stiffness: 340, damping: 24, mass: 0.55 };

const NUM_DX = [-4, 4, 0, 5, -5, 2, -2, 3];
const ART_TILTS = [-5.2, 4.1, -3.3, 6.0, -4.4, 2.6, -6.2, 3.7];
const ART_DY = [4, -5, 2, -4, 3, -2, 5, -3];
const ART_DX = [-3, 3, -1, 4, -4, 2, 0, -2];
const ARROW_DX = [4, -5, 2, 5, -4, 0, -2, 3];
const NUM_TILTS = [-6.5, 5.2, -2.4, 7.1, -5.8, 3.2, -6.9, 4.3];
const NUM_DY = [6, -6, 3, 7, -5, 1, -3, 5];
const ARROW_TILTS = [6.2, -5.5, 2.8, -7.4, 4.6, -3.9, 7.8, -2.1];
const ARROW_DY = [-6, 6, 3, -7, 5, -1, 4, -3];

function WritingCard({ post, index }: { post: HomeBlogPost; index: number }) {
  const reduceMotion = useReducedMotion();
  const art = CARD_ART[index % CARD_ART.length];
  const ArtIcon = art.Icon;
  const leanX = useSpring(0, LEAN_SPRING);
  const leanY = useSpring(0, LEAN_SPRING);
  const leanRotate = useSpring(0, LEAN_SPRING);
  const rectRef = React.useRef<DOMRect | null>(null);
  const frameRef = React.useRef(0);
  const pointRef = React.useRef<{ x: number; y: number } | null>(null);

  const resetLean = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    pointRef.current = null;
    rectRef.current = null;
    leanX.set(0);
    leanY.set(0);
    leanRotate.set(0);
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    rectRef.current = event.currentTarget.getBoundingClientRect();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    if (!rectRef.current) rectRef.current = event.currentTarget.getBoundingClientRect();
    pointRef.current = { x: event.clientX, y: event.clientY };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const rect = rectRef.current;
      const point = pointRef.current;
      if (!rect || !point) return;
      const dx = (point.x - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (point.y - (rect.top + rect.height / 2)) / (rect.height / 2);
      leanX.set(Math.max(-1, Math.min(1, dx)) * 5);
      leanY.set(Math.max(-1, Math.min(1, dy)) * 4);
      leanRotate.set(Math.max(-1, Math.min(1, dx)) * 2.5);
    });
  };

  return (
    <motion.div variants={FADE_UP_VARIANT} className="writing-card-shell">
      <motion.div
        className="writing-card-tilt"
        style={{ x: leanX, y: leanY, rotate: leanRotate }}
        whileHover={reduceMotion ? undefined : { scale: 1.025 }}
        transition={{ type: "spring", visualDuration: 0.4, bounce: 0.35 }}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetLean}
      >
      <Link
        href={`/blog/${post.slug}`}
        className="writing-card group"
        style={{ "--art-accent": art.accent, "--num-tilt": `${NUM_TILTS[index % NUM_TILTS.length]}deg`, "--num-dy": `${NUM_DY[index % NUM_DY.length]}px`, "--num-dx": `${NUM_DX[index % NUM_DX.length]}px`, "--arrow-tilt": `${ARROW_TILTS[index % ARROW_TILTS.length]}deg`, "--arrow-dy": `${ARROW_DY[index % ARROW_DY.length]}px`, "--arrow-dx": `${ARROW_DX[index % ARROW_DX.length]}px`, "--art-tilt": `${ART_TILTS[index % ART_TILTS.length]}deg`, "--art-dy": `${ART_DY[index % ART_DY.length]}px`, "--art-dx": `${ART_DX[index % ART_DX.length]}px` } as React.CSSProperties}
      >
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

        <span className="writing-card-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </span>
      </Link>
      </motion.div>
    </motion.div>
  );
}

export const BlogList = ({ posts }: { posts: Array<HomeBlogPost> }) => {
  return (
    <motion.section
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
      className="writing-section flex flex-col"
    >
      <div className="hatch-strip stack-hatch shrink-0" aria-hidden="true" />

      <header className="work-header relative">
        <aside className="note-aside">
          <HandNote text="from the notebook" rotate={-4} />
        </aside>
        <h2 className="font-pixel text-3xl leading-none font-semibold">
          Writing
        </h2>
      </header>

      <div className="writing-list mt-4 flex flex-col gap-4">
        {posts.slice(0, 3).map((post, index) => (
          <WritingCard key={post.slug} post={post} index={index} />
        ))}
      </div>

      <div className="mt-5 flex justify-end">
        <Link href="/blog" className="writing-all-link group">
          <span>all articles</span>
          <span className="writing-all-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.section>
  );
};
