"use client";

import React from "react";
import { motion } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { StickerWord } from "./sticker-word";
import { HandNote } from "./hand-note";

export const InspirationIntro = () => {
  return (
    <section className="grid-section">
      <aside className="note-aside note-aside-left">
        <HandNote text="bookmarks & craft" rotate={-4} />
      </aside>
      <header className="about-header">
        <h1 className="font-pixel text-3xl leading-none font-semibold">
          Inspiration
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
            A curated archive of standout{" "}
            <StickerWord kind="globe" delay={1}>
              websites
            </StickerWord>
            , digital craft, and exceptional design engineering.
          </motion.li>
          <motion.li variants={FADE_UP_VARIANT}>
            Things I discover across the internet that catch my attention for
            their typography, smooth{" "}
            <StickerWord kind="sparkle" delay={2}>
              interactions
            </StickerWord>
            , or creative{" "}
            <StickerWord kind="compass" delay={3}>
              direction
            </StickerWord>
            .
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
};
