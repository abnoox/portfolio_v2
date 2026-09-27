"use client";

import React from "react";
import { Subheading } from "./subheading";
import { Box } from "./box";
import {
  IconCode,
  IconBrandPython,
  IconGitBranch,
  IconBrandGithub,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";

export const Work = () => {
  const workItems = [
    {
      title: "Web & Mobile Development",
      description:
        "Building fast websites and mobile apps with modern tech stacks while using AI tools to code better.",
      skeleton: (
        <IconCode className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      boxClassName:
        "bg-linear-to-b from-blue-400 to-blue-600 ring-offset-blue-500",
    },
    {
      title: "Python & FastAPI",
      description:
        "Building clean APIs with FastAPI, working with data using Pandas and NumPy, and connecting databases.",
      skeleton: (
        <IconBrandPython className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      boxClassName:
        "bg-linear-to-b from-purple-400 to-purple-600 ring-offset-purple-500",
    },
    {
      title: "Workflow Agent (n8n)",
      description:
        "Building smart automated flows and connecting different daily tools together using n8n.",
      skeleton: (
        <IconGitBranch className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      boxClassName:
        "bg-linear-to-b from-emerald-400 to-emerald-600 ring-offset-emerald-500",
    },
    {
      title: "Open Source & Tech Exploration",
      description:
        "Building helpful developer tools, contributing to open source projects, and trying out new technologies.",
      skeleton: (
        <IconBrandGithub className="size-4 text-white drop-shadow-xl drop-shadow-black/40" />
      ),
      boxClassName:
        "bg-linear-to-b from-amber-400 to-amber-600 ring-offset-amber-500",
    },
  ];

  return (
    <motion.section
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <Subheading>Things I do</Subheading>
      <div className="mt-4 flex flex-col gap-4">
        {workItems.map((item) => (
          <motion.div
            key={item.title}
            variants={FADE_UP_VARIANT}
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="group flex flex-col transition-colors"
          >
            <div className="flex flex-row items-center gap-2">
              <Box className={item.boxClassName}>{item.skeleton}</Box>
              <p className="text-foreground font-medium text-balance group-hover:text-primary transition-colors">
                {item.title}
              </p>
            </div>
            <p className="text-foreground/70 mt-2 text-sm">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

