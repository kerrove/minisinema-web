"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

import { revealEase, useMotionAllowed } from "@/shared/lib/motion";

export function ProjectPoster({ children }: { children: ReactNode }) {
  const motionAllowed = useMotionAllowed();

  return (
    <m.div
      className="project-frame__artwork"
      initial={false}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      whileInView={motionAllowed ? {
        clipPath: ["inset(0% 0% 10% 0%)", "inset(0% 0% 0% 0%)"],
        opacity: [0.78, 1],
      } : undefined}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: motionAllowed ? 0.56 : 0, ease: revealEase }}
    >
      {children}
    </m.div>
  );
}
