"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  /** Direction: up (default), left, right, or none */
  direction?: "up" | "left" | "right" | "none";
}

/**
 * FadeIn — wraps children in a scroll-triggered fade+slide animation.
 * Used throughout the portfolio for section reveals.
 */
export default function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Trigger when 15% of the element is in view, only once
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const initialY = direction === "up" ? 28 : 0;
  const initialX =
    direction === "left" ? -28 : direction === "right" ? 28 : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: initialY, x: initialX }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
