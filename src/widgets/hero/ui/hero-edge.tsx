"use client";

import * as m from "framer-motion/m";

import { revealEase, useMotionAllowed } from "@/shared/lib/motion";

export function HeroEdge() {
  const motionAllowed = useMotionAllowed();

  return (
    <m.span
      className="hero__edge"
      aria-hidden="true"
      initial={false}
      animate={motionAllowed ? { scaleY: [0.08, 1] } : { scaleY: 1 }}
      transition={{ duration: motionAllowed ? 0.7 : 0, ease: revealEase }}
    />
  );
}
