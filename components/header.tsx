"use client";

import React from "react";
import { motion } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { StickerWord } from "./sticker-word";
import { HandNote } from "./hand-note";

export const Header = () => {
  return (
    <section id="about" className="grid-section">
      <aside className="note-aside note-aside-right">
        <HandNote text="in my own words" rotate={-4} />
      </aside>
      <header className="about-header">
        <h2 className="font-pixel text-3xl leading-none font-semibold">About</h2>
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
            I work at the intersection of design and engineering, turning{" "}
            <StickerWord kind="idea" delay={1}>
              ideas
            </StickerWord>{" "}
            into clean, fast, and usable{" "}
            <StickerWord kind="cursor" delay={2}>
              interfaces
            </StickerWord>
            .
          </motion.li>
          <motion.li variants={FADE_UP_VARIANT}>
            I pay attention to the details that often get overlooked — spacing,
            motion,{" "}
            <StickerWord kind="bolt" delay={3}>
              performance
            </StickerWord>
            , and overall usability. These small things make a noticeable
            difference in how a product feels.
          </motion.li>
          <motion.li variants={FADE_UP_VARIANT}>
            I enjoy the craft behind the pixels — a smooth{" "}
            <StickerWord kind="pencil" delay={4}>
              curve
            </StickerWord>
            , a precise grid, and motion that feels{" "}
            <StickerWord kind="preview" delay={5}>
              effortless
            </StickerWord>
            . Good design is in the details you feel before you notice them.
          </motion.li>
          <motion.li variants={FADE_UP_VARIANT}>
            I believe a great product is not just about{" "}
            <StickerWord kind="toggle" delay={6}>
              features
            </StickerWord>{" "}
            and functionality. Thoughtful design and professional presentation
            can turn a good product into something{" "}
            <StickerWord kind="trophy" delay={7}>
              remarkable
            </StickerWord>
            .
          </motion.li>
          <motion.li variants={FADE_UP_VARIANT}>
            I'm always curious about new{" "}
            <StickerWord kind="thought" delay={8}>
              ideas
            </StickerWord>{" "}
            and better ways to bring them to life.
            <br />
            Every project is a chance to learn, experiment, and build
            something memorable.
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
};
