"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IconContrast } from "@tabler/icons-react";
import { TaglineTicker } from "./tagline-ticker";
import { VerifiedSticker } from "./verified-sticker";
import { HandNote } from "./hand-note";

export const ProfileSection = () => {
  const [glitching, setGlitching] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const triggerGlitch = () => {
    setGlitching(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setGlitching(false), 620);
  };

  return (
    <section className="grid-section relative">
      <aside className="note-aside">
        <HandNote text="that's me" rotate={-4} />
      </aside>
      <span className="grid-cross left" aria-hidden="true" />
      <span className="grid-cross right" aria-hidden="true" />
      <div className="flex">
        <div className="mt-1 w-[35%] shrink-0 p-2 sm:mt-1.5 sm:w-auto sm:shrink-0 sm:p-5">
          <div className="aspect-square h-auto w-full rounded-[12px] border border-edge p-[4px] transition duration-300 hover:brightness-90 sm:size-32">
            <div
              className="avatar-glitch relative aspect-square h-auto w-full overflow-hidden rounded-[8px]"
              data-glitching={glitching}
            >
              <div className="avatar-glitch__trigger h-full w-full">
                <button
                  type="button"
                  onClick={triggerGlitch}
                  className="relative block aspect-square h-auto w-full cursor-pointer overflow-hidden rounded-[8px]"
                  aria-label="Abdullah Ramzan's avatar"
                >
                  <Image
                    src="/logo.jpg"
                    alt=""
                    fill
                    sizes="128px"
                    priority
                    className="select-none rounded-[8px] object-cover"
                  />
                </button>
              </div>
              <span
                aria-hidden="true"
                className="avatar-glitch__scanlines pointer-events-none absolute inset-0 rounded-[8px]"
              />
              <span
                aria-hidden="true"
                className="avatar-glitch__rgb pointer-events-none absolute inset-0 rounded-[8px]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-1 pr-2 pl-2 sm:pr-4 sm:pl-4">
          <div className="flex items-center">
            <button
              type="button"
              onClick={triggerGlitch}
              aria-label="Toggle pfp"
              className="inline-flex size-[1.35rem] shrink-0 -rotate-1 cursor-pointer items-center justify-center rounded-[0.5rem] outline-none transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:rotate-0 hover:scale-105 active:scale-95 focus-visible:ring-1 focus-visible:ring-foreground/40"
              style={{
                border: "1.5px solid #52525b",
                background: "#ffffff",
                color: "#3f3f46",
                boxShadow:
                  "0 0 0 2.5px #ffffff, 0 2.5px 0 2.5px rgba(24,24,27,0.16), 0 3px 6px rgba(24,24,27,0.1)",
              }}
            >
              <IconContrast className="size-3" stroke={1.8} />
            </button>
          </div>

          <div className="flex items-center gap-2 pt-2 pb-2">
            <h1 className="font-pixel text-xl leading-none sm:text-3xl">
              Abdullah Ramzan
            </h1>
            <VerifiedSticker />
          </div>

          <TaglineTicker />

          <span className="flex min-h-4 items-center gap-1.5 font-pixel text-xs text-neutral-500 dark:text-neutral-300">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current/50" />
            <span>Idle · Currently building</span>
          </span>
        </div>
      </div>
    </section>
  );
};
