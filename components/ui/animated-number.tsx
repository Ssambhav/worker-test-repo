"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

export function AnimatedNumber({
  value,
  formatter = (input) => Math.round(input).toLocaleString("en-IN"),
  className,
}: {
  value: number;
  formatter?: (value: number) => string;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);
  const displayRef = useRef(0);

  useEffect(() => {
    const controls = animate(displayRef.current, value, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (latest) => {
        displayRef.current = latest;
        setDisplay(latest);
      },
    });
    return () => controls.stop();
  }, [value]);

  return <span className={className}>{formatter(display)}</span>;
}
