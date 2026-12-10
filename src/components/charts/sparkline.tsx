"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Sparkline({
  values,
  width = 320,
  height = 88,
  stroke = "rgb(var(--accent))",
  fill = true,
  strokeWidth = 2,
  className,
  animate = true,
}: {
  values: number[];
  width?: number;
  height?: number;
  stroke?: string;
  fill?: boolean;
  strokeWidth?: number;
  className?: string;
  animate?: boolean;
}) {
  const gradientId = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const pad = 5;

  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * width;
    const y = height - pad - ((value - min) / range) * (height - pad * 2);
    return [x, y] as const;
  });

  const line = points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  const last = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden
      preserveAspectRatio="none"
      role="presentation"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: stroke, stopOpacity: 0.24 }} />
          <stop offset="100%" style={{ stopColor: stroke, stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {fill && (
        <motion.path
          d={area}
          fill={`url(#${gradientId})`}
          initial={animate && !reduce ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        />
      )}
      <path
        d={line}
        fill="none"
        style={{ stroke, strokeWidth, strokeLinecap: "round", strokeLinejoin: "round" }}
        vectorEffect="non-scaling-stroke"
        {...(animate && !reduce
          ? {
              pathLength: 1,
              strokeDasharray: 1,
              className: "animate-draw-line",
            }
          : {})}
      />
      <motion.circle
        cx={last[0]}
        cy={last[1]}
        r={3}
        style={{ fill: stroke }}
        initial={animate && !reduce ? { scale: 0, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.2 }}
      />
    </svg>
  );
}
