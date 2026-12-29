"use client";

import React from "react";
import { motion, useReducedMotion, useSpring, type Variants } from "motion/react";
import { STAGGER_CONTAINER } from "@/lib/motion-config";
import { HandNote } from "./hand-note";

export interface QuoteProps {
  kicker?: string;
  quote?: string;
  author?: string;
}

const RECEIPT_VARIANT: Variants = {
  hidden: { opacity: 0, y: 42, rotate: -4, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      duration: 0.62,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const LEAN_SPRING = { stiffness: 340, damping: 24, mass: 0.55 };

export function Quote({
  kicker = "Creed",
  quote = "If you don't give up, you still have a chance. Giving up is the greatest failure.",
  author = "Jack Ma, Alibaba Founder",
}: QuoteProps) {
  const reduceMotion = useReducedMotion();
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
    if (reduceMotion || event.pointerType === "touch" || event.buttons > 0) return;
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
      leanRotate.set(Math.max(-1, Math.min(1, dx)) * 3);
    });
  };

  return (
    <motion.section
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="flex flex-col"
    >
      <div className="hatch-strip stack-hatch shrink-0" aria-hidden="true" />

      <header className="work-header relative">
        <aside className="note-aside note-aside-right">
          <HandNote text="words I live by" rotate={-4} />
        </aside>
        <h2 className="font-pixel text-3xl leading-none font-semibold">
          {kicker}
        </h2>
      </header>

      <motion.figure
        variants={RECEIPT_VARIANT}
        className="creed-receipt-wrap"
        style={{ touchAction: "pan-y" }}
        drag={!reduceMotion}
        dragSnapToOrigin
        dragMomentum={false}
        dragElastic={0.32}
        whileHover={reduceMotion ? undefined : { scale: 1.015 }}
        whileDrag={{
          scale: 1.045,
          rotate: 1.6,
          cursor: "grabbing",
          transition: { type: "spring", stiffness: 420, damping: 28 },
        }}
      >
        <motion.div
          className="creed-receipt-lean"
          style={{ x: leanX, y: leanY, rotate: leanRotate }}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetLean}
        >
          <div className="creed-receipt">
            <div className="creed-receipt-content">
            <div className="creed-stamp" aria-hidden="true">
              <span>Receipt&nbsp;&nbsp;&nbsp;#0610</span>
              <span>29 DEC 2026&nbsp;&nbsp;&nbsp;06:10AM</span>
            </div>

            <div className="creed-rule" aria-hidden="true" />

            <div className="creed-kicker" aria-hidden="true">
              <span>Creed</span>
              <span>Note to self</span>
            </div>

            <div className="creed-rule" aria-hidden="true" />

            <blockquote className="creed-quote">
              <p>&ldquo;{quote}&rdquo;</p>
            </blockquote>

            <div className="creed-rule" aria-hidden="true" />

            <div className="creed-totals" aria-hidden="true">
              <div>
                <span>Total</span>
                <span>1 lesson</span>
              </div>
            </div>

            <div className="creed-rule" aria-hidden="true" />

            <figcaption className="creed-author">{author}</figcaption>

            <p className="creed-thanks" aria-hidden="true">
              Thank you for reading.
              <br />
              See you next time!
            </p>

            <div className="creed-code" aria-hidden="true">
              <span className="creed-code-brand">abnox</span>
              <span className="creed-barcode" />
              <span className="creed-code-id">ABX-261229-0610</span>
            </div>
            </div>
          </div>
        </motion.div>
      </motion.figure>
    </motion.section>
  );
}
