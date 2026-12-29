"use client";

import React from "react";
import { motion } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { StickerWord } from "@/components/sticker-word";
import { HandNote } from "@/components/hand-note";

export const WritingIntro = () => {
  return (
    <section className="grid-section">
      <aside className="note-aside note-aside-left">
        <HandNote text="from the notebook" rotate={-4} />
      </aside>
      <header className="about-header">
        <h1 className="font-pixel text-3xl leading-none font-semibold">
          Writing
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
            Notes on design engineering, interface{" "}
            <StickerWord kind="notebook" delay={1}>
              craft
            </StickerWord>
            , and the small decisions that make a product feel considered.
          </motion.li>
          <motion.li variants={FADE_UP_VARIANT}>
            <StickerWord kind="quill" delay={2}>
              Essays
            </StickerWord>{" "}
            on grids, motion, tokens, accessibility, design systems, and
            prototyping in code.
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
};
