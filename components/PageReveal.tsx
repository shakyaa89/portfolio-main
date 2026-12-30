"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface PageRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  direction?: "top" | "bottom" | "left" | "right";
}

export default function PageReveal({
  children,
  delay = 0,
  duration = 0.28,
  className,
  direction = "bottom",
}: PageRevealProps) {
  const reduceMotion = useReducedMotion();
  const offset = {
    top: { x: 0, y: -16 },
    bottom: { x: 0, y: 16 },
    left: { x: -16, y: 0 },
    right: { x: 16, y: 0 },
  }[direction];

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, ...offset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : duration, delay: reduceMotion ? 0 : delay, ease: [0.7, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
