"use client";

import { motion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"div"> & { from?: "up" | "down" | "left" | "right"; delay?: number };

const offsets = { up: { y: 40 }, down: { y: -40 }, left: { x: -40 }, right: { x: 40 } };

export function Reveal({ from = "up", delay = 0, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
