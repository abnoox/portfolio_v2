"use client";

import { motion } from "motion/react";
import { STAGGER_CONTAINER } from "@/lib/motion-config";
import { Bookshelf, type BookshelfBook } from "@/components/motion/bookshelf";
import { HandNote } from "./hand-note";

const books: BookshelfBook[] = [
  {
    id: "interface-design",
    title: "Interface Design",
    color: "#eddc9b",
    textColor: "#1f1b14",
    thickness: 54,
    height: 284,
    foil: "#2f6fff",
    note: "Clear layouts, hierarchy and the little details that make a screen feel obvious.",
  },
  {
    id: "frontend-engineering",
    title: "Frontend Engineering",
    color: "#1f5849",
    textColor: "#f8f4e8",
    thickness: 44,
    height: 257,
    foil: "#f3e3a5",
    note: "Fast, accessible React interfaces built pixel-true from the design.",
  },
  {
    id: "motion-prototyping",
    title: "Motion & Prototyping",
    color: "#c65b39",
    textColor: "#fbf3e4",
    thickness: 50,
    height: 277,
    foil: "#f2d798",
    note: "Timing, easing and micro-interactions that make a product feel alive.",
  },
  {
    id: "design-systems",
    title: "Design Systems",
    color: "#2b57d4",
    textColor: "#f8f4ea",
    thickness: 41,
    height: 251,
    foil: "#f4e6ae",
    note: "Reusable components and visual rules that keep a product consistent.",
  },
  {
    id: "accessibility",
    title: "Accessibility",
    color: "#e8e1cf",
    textColor: "#1c1a16",
    thickness: 51,
    height: 281,
    foil: "#2f6fff",
    note: "Semantic markup, clear contrast and keyboard-friendly flows for everyone.",
  },
  {
    id: "creative-coding",
    title: "Creative Coding",
    color: "#4f355f",
    textColor: "#f7efe2",
    thickness: 46,
    height: 261,
    foil: "#f8d57a",
    note: "Small experiments with canvas, shaders and generative systems.",
  },
  {
    id: "brand-identity",
    title: "Brand & Identity",
    color: "#b7cfae",
    textColor: "#1c1a16",
    thickness: 42,
    height: 274,
    foil: "#1f5849",
    note: "Simple marks, type and voice that make a product feel like itself.",
  },
  {
    id: "open-source",
    title: "Open Source",
    color: "#3d5e72",
    textColor: "#f7f1e3",
    thickness: 52,
    height: 254,
    foil: "#f4e6ae",
    note: "Tools and lessons shared in the open, built with other makers.",
  },
  {
    id: "design-critique",
    title: "Design Critique",
    color: "#dfb18c",
    textColor: "#251b14",
    thickness: 45,
    height: 267,
    foil: "#8a3e26",
    note: "Honest feedback and clear reasoning that make the work stronger.",
  },
];

export const ThingsIDo = () => (
  <motion.section
    variants={STAGGER_CONTAINER}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: "some" }}
    className="work-section"
  >
    <header className="work-header relative">
      <aside className="note-aside">
        <HandNote text="out in the wild" rotate={-4} />
      </aside>
      <h2 className="font-pixel text-3xl leading-none font-semibold">
        Things I do
      </h2>
    </header>

    <div className="mt-6 flex w-full justify-center">
      <Bookshelf
        books={books}
        height={330}
        coverRatio={0.8}
        gap={4}
        openGap={16}
        className="max-w-full"
      />
    </div>
  </motion.section>
);
