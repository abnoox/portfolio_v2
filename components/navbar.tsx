"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { WavingPerson } from "./waving-person";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const links = [
  { title: "Home", href: "/" },
  { title: "Inspiration", href: "/inspiration" },
  { title: "Projects", href: "/projects" },
  { title: "Blog", href: "/blog" },
];

const NAV_TILTS = [-1.4, 0.9, -0.7, 1.1, -0.8];

function NavItem({
  link,
  active,
  index,
}: {
  link: { title: string; href: string };
  active: boolean;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const rotate = useSpring(0, { stiffness: 320, damping: 22, mass: 0.5 });
  const y = useSpring(0, { stiffness: 320, damping: 22, mass: 0.5 });
  const scale = useSpring(1, { stiffness: 420, damping: 26, mass: 0.6 });
  const [hovered, setHovered] = useState(false);
  const tilt = NAV_TILTS[index % NAV_TILTS.length];

  const reset = () => {
    rotate.set(0);
    y.set(0);
    scale.set(1);
    setHovered(false);
  };

  return (
    <Link
      href={link.href}
      aria-current={active ? "page" : undefined}
      onMouseEnter={() => {
        setHovered(true);
        scale.set(1.06);
      }}
      onMouseLeave={reset}
      onFocus={() => {
        setHovered(true);
        scale.set(1.06);
      }}
      onBlur={reset}
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType === "touch") return;
        const rect = event.currentTarget.getBoundingClientRect();
        const dx =
          (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const dy =
          (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        rotate.set(Math.max(-1, Math.min(1, dx)) * 5);
        y.set(Math.max(-1, Math.min(1, dy)) * -2);
      }}
      onPointerLeave={reset}
      onPointerDown={() => scale.set(0.94)}
      onPointerUp={() => scale.set(1.04)}
      onPointerCancel={() => scale.set(1)}
      className="nav-link nav-sticker relative inline-flex items-center justify-center font-pixel text-[11px] leading-none whitespace-nowrap outline-none focus-visible:ring-1 focus-visible:ring-foreground/40 sm:text-[13px]"
      style={{
        height: "1.5rem",
        padding: "0 0.34rem",
        borderRadius: "0.5rem",
        border: `1.5px solid ${active ? "#2f6fff" : "#52525b"}`,
        background: "#ffffff",
        color: active || hovered ? "#18181b" : "#3f3f46",
        fontWeight: 600,
        boxShadow: active
          ? "0 0 0 2.5px #ffffff, 0 2.5px 0 2.5px rgba(47,111,255,0.32), 0 3px 6px rgba(24,24,27,0.1)"
          : hovered
            ? "0 0 0 2.5px #ffffff, 0 3px 0 2.5px rgba(24,24,27,0.16), 0 5px 10px rgba(24,24,27,0.16)"
            : "0 0 0 2.5px #ffffff, 0 2.5px 0 2.5px rgba(24,24,27,0.16), 0 3px 6px rgba(24,24,27,0.1)",
        transform: `rotate(${tilt}deg) translateY(${hovered ? -2 : 0}px)`,
        transition: "transform 0.2s ease, box-shadow 0.2s ease, color 0.2s ease",
        touchAction: "manipulation",
      }}
    >
      <motion.span
        style={{ rotate, y, scale }}
        className="relative z-10 inline-flex items-center"
      >
        {link.title}
      </motion.span>
    </Link>
  );
}

export const Navbar = () => {
  const pathname = usePathname();
  const isBlogArticle = pathname?.startsWith("/blog/");
  if (isBlogArticle) return null;

  return (
    <header className="relative z-40 px-2 pt-[86px] md:pt-[80px]">
      <div className="nav-frame mx-auto flex h-12 max-w-[768px] items-center justify-between gap-2 border-x border-edge px-2 sm:gap-4">
        <span className="grid-cross left" aria-hidden="true" />
        <span className="grid-cross right" aria-hidden="true" />
        <span className="grid-cross left" aria-hidden="true" style={{ top: "auto", bottom: "-6px" }} />
        <span className="grid-cross right" aria-hidden="true" style={{ top: "auto", bottom: "-6px" }} />
        <Link
          href="/"
          aria-label="Home"
          className="group shrink-0 rounded-full transition-transform duration-300 ease-out active:scale-95"
        >
          <span
            className="font-pixel inline-flex size-[30px] -rotate-3 items-center justify-center rounded-full border-[1.5px] border-[#52525b] bg-white text-[11px] leading-none font-semibold text-[#18181b] transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:scale-105"
            style={{
              boxShadow:
                "0 0 0 2.5px #ffffff, 0 2.5px 0 2.5px rgba(24,24,27,0.16), 0 3px 6px rgba(24,24,27,0.1)",
            }}
          >
            <WavingPerson />
          </span>
        </Link>

        <div className="flex-1" />

        <nav className="flex items-center gap-1 sm:gap-2">
          {links.map((link, index) => (
            <NavItem
              key={link.href}
              link={link}
              index={index}
              active={isActivePath(pathname, link.href)}
            />
          ))}
        </nav>
      </div>
    </header>
  );
};
