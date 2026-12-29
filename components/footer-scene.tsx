"use client";

import React from "react";
import { motion } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { HandNote } from "./hand-note";
import { FooterEarth } from "./footer-earth";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandInstagram,
  IconMail,
} from "@tabler/icons-react";

const LINKS = [
  { label: "GitHub", href: "https://github.com/abnoox", Icon: IconBrandGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abnox/", Icon: IconBrandLinkedin },
  { label: "X / Twitter", href: "https://x.com/abn0xx", Icon: IconBrandX },
  { label: "Instagram", href: "https://www.instagram.com/abn0xx/", Icon: IconBrandInstagram },
];

export function FooterScene() {
  return (
    <motion.section
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="footer-scene"
    >
      <div className="hatch-strip stack-hatch shrink-0" aria-hidden="true" />

      <header className="work-header relative">
        <aside className="note-aside note-aside-right">
          <HandNote text="let's build together" rotate={-4} />
        </aside>
        <h2 className="font-pixel text-3xl leading-none font-semibold">
          Let&apos;s connect
        </h2>
      </header>

      <motion.div variants={FADE_UP_VARIANT} className="connect-body">
        <div className="connect-links">
          {LINKS.map(({ label, href, Icon }, index) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="connect-pill"
              style={
                {
                  "--pill-tilt": `${index % 2 === 0 ? -0.8 : 0.7}deg`,
                  "--pill-lift": `${index % 2 === 0 ? 1 : -1}px`,
                } as React.CSSProperties
              }
            >
              <Icon size={15} stroke={1.8} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <a href="mailto:abnox@proton.me" className="say-hello">
          <span className="say-hello-envelope" aria-hidden="true">
            <IconMail size={16} stroke={1.8} />
          </span>
          <span>Say hello · abnox@proton.me</span>
        </a>
      </motion.div>

      <div className="earth-stage">
        <div className="earth-parallax">
          <FooterEarth />
        </div>
      </div>
    </motion.section>
  );
}
