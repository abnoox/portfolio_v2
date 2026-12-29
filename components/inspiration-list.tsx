"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { IconSearch } from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

export type InspirationItem = {
  title: string;
  description: string;
  href: string;
  domain: string;
  category?: string;
  iconBg?: string;
  fallbackText?: string;
};

export const InspirationList = ({ items }: { items: InspirationItem[] }) => {
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      return (
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.domain.toLowerCase().includes(query.toLowerCase())
      );
    });
  }, [items, query]);

  return (
    <div className="flex flex-col gap-6">
      {/* Search Bar */}
      <div className="relative w-full">
        <IconSearch
          className="text-foreground/65 pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search links..."
          className={cn(
            "w-full rounded-[14px] border border-[var(--edge-strong)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] py-2.5 pr-3.5 pl-10 text-[15px] text-foreground shadow-[0_2px_0_var(--edge)] transition-all",
            "placeholder:text-foreground/55",
            "focus:outline-none focus:border-foreground/40 focus:bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] focus:shadow-[0_3px_0_var(--edge-strong)]",
          )}
          autoComplete="off"
        />
      </div>

      {/* Items List */}
      <motion.div
        variants={STAGGER_CONTAINER}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-3.5 pt-2"
      >
        {filteredItems.length === 0 ? (
          <p className="text-foreground/50 py-8 text-sm">
            No links found matching your search.
          </p>
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.href}
                variants={FADE_UP_VARIANT}
                layout
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3.5 rounded-[14px] border-[1.5px] border-[#18181b] bg-[#edebe5] bg-[url('/receipts/pocket.webp')] bg-[length:100%_100%] bg-center bg-no-repeat px-4 py-3 shadow-[0_0_0_2.5px_#ffffff,0_2.5px_0_2.5px_rgba(24,24,27,0.16),0_3px_6px_rgba(24,24,27,0.1)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_0_2.5px_#ffffff,0_3px_0_2.5px_rgba(24,24,27,0.16),0_5px_10px_rgba(24,24,27,0.16)]"
                >
                  {/* Favicon / Icon Box */}
                  <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-black/15 bg-neutral-100 shadow-[0_1px_0_rgba(24,24,27,0.12)]">
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${item.domain}&sz=64`}
                      alt={item.title}
                      className="size-4 object-contain"
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.style.display = "none";
                        const parent = target.parentElement;
                        if (parent && !parent.querySelector(".fallback-text")) {
                          const span = document.createElement("span");
                          span.className = "fallback-text text-[10px] font-bold text-foreground uppercase";
                          span.innerText = item.fallbackText || item.title.slice(0, 2);
                          parent.appendChild(span);
                        }
                      }}
                    />
                  </div>

                  {/* Title / Description */}
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="font-pixel text-[17px] font-bold leading-snug text-[#18181b]">
                      {item.title}
                    </span>
                    <span className="truncate text-[14px] font-normal leading-relaxed text-[#52525b]">
                      {item.description}
                    </span>
                  </div>

                  {/* Right: Clean Monospace Domain */}
                  <div className="shrink-0 pl-2">
                    <span className="font-mono text-xs font-medium text-[#52525b] transition-colors group-hover:text-[#18181b]">
                      {item.domain}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  );
};
