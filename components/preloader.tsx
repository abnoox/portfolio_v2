"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Signature } from "./signature";

export const Preloader = () => {
  const [isSlidingUp, setIsSlidingUp] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setIsSlidingUp(true);
    }, 1300);

    const timer2 = setTimeout(() => {
      setIsDone(true);
    }, 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (isDone) return null;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="signature-preloader"
          initial={{ y: "0%" }}
          animate={{ y: isSlidingUp ? "-100%" : "0%" }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 0.8,
            ease: [0.83, 0, 0.17, 1],
          }}
          className={`fixed inset-0 z-[99999] flex items-center justify-center p-6 bg-theme-bg text-foreground select-none shadow-2xl border-b border-foreground/10 ${
            isSlidingUp ? "pointer-events-none" : ""
          }`}
        >
          <Signature
            className="h-16 md:h-24 w-auto max-w-[85vw] text-foreground"
            duration={1.2}
            delay={0.1}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

