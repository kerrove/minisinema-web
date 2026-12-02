"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

import { revealEase, useMotionAllowed } from "@/shared/lib/motion";

export function HeroIntro({ children }: { children: ReactNode }) {
  const motionAllowed = useMotionAllowed();

  return (
    <>
      <m.span
        className="hero__edge"
        aria-hidden="true"
        initial={false}
        animate={motionAllowed ? { scaleY: [0.08, 1] } : { scaleY: 1 }}
        transition={{ duration: motionAllowed ? 0.7 : 0, ease: revealEase }}
      />
      <div className="hero__inner site-width">
        <m.div
          className="hero__copy"
          initial={false}
          animate={motionAllowed ? { opacity: [0.7, 1], y: [14, 0] } : { opacity: 1, y: 0 }}
          transition={{ duration: motionAllowed ? 0.62 : 0, delay: motionAllowed ? 0.1 : 0, ease: revealEase }}
        >
          {children}
        </m.div>
      </div>
    </>
  );
}
