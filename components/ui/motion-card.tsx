"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

type MotionCardProps = HTMLMotionProps<"div"> & {
  delay?: number;
};

export function MotionCard({ className = "", delay = 0, children, ...props }: MotionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-[2rem] ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
