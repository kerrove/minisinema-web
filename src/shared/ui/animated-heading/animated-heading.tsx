"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

import { revealEase, useMotionAllowed } from "@/shared/lib/motion";

const headings = { h1: m.h1, h2: m.h2, h3: m.h3 };

interface AnimatedHeadingProps {
  as: keyof typeof headings;
  id: string;
  children: ReactNode;
}

export function AnimatedHeading({ as, id, children }: AnimatedHeadingProps) {
  const Heading = headings[as];
  const motionAllowed = useMotionAllowed();

  return (
    <Heading
      id={id}
      initial={false}
      animate={{ x: 0, opacity: 1 }}
      whileInView={motionAllowed ? { x: [-64, 0], opacity: [0.2, 1] } : undefined}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: motionAllowed ? 0.72 : 0, ease: revealEase }}
    >
      {children}
    </Heading>
  );
}
