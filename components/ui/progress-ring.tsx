"use client";

import { motion } from "framer-motion";
import { clamp } from "@/lib/calculations";

export function ProgressRing({ value, color = "#3dd6c4", size = 138 }: { value: number; color?: string; size?: number }) {
  const stroke = 11;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = clamp(value);

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeLinecap="round"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - (progress / 100) * circumference }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ filter: `drop-shadow(0 0 16px ${color}66)` }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-2xl font-semibold">{Math.round(progress)}%</div>
        <div className="text-xs text-white/48">complete</div>
      </div>
    </div>
  );
}
