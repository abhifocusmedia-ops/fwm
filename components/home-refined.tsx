"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useSpring } from "framer-motion";





// Decorative vector motifs: independent of layout and interactive content.
const homeArtPaths = {
  about: Array.from(
    { length: 7 },
    (_, i) =>
      `M-40 ${270 + i * 24} C120 ${40 + i * 18} 310 ${-60 + i * 28} 455 ${120 + i * 24} S650 ${280 + i * 12} 820 ${30 + i * 22}`,
  ),
  services: Array.from(
    { length: 7 },
    (_, i) =>
      `M${35 + i * 30} -30 C${-90 + i * 30} 160 ${115 + i * 30} 285 ${320 + i * 30} 225 S${610 + i * 26} 145 ${780 + i * 20} 390`,
  ),
  work: Array.from(
    { length: 6 },
    (_, i) =>
      `M-50 ${330 + i * 25} L${220 + i * 32} ${30 + i * 16} Q${250 + i * 32} ${-4 + i * 16} ${280 + i * 32} ${30 + i * 16} L${690 + i * 24} 480`,
  ),
  approach: Array.from({ length: 7 }, (_, i) => {
    const r = 75 + i * 32;
    return `M400 ${230 - r} L${400 + r} 230 L400 ${230 + r} L${400 - r} 230 Z`;
  }),
};

function SectionVector({
  variant,
  placement,
}: {
  variant: keyof typeof homeArtPaths;
  placement: "top" | "bottom";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Start just inside the viewport and allow the artwork to draw across a longer scroll range.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 15%"],
  });
  const firstTarget = useTransform(scrollYProgress, [0.08, 0.85], [0, 1]);
  const secondTarget = useTransform(scrollYProgress, [0.25, 1], [0, 1]);
  // A slow, non-overshooting spring makes the drawing visible even on quick scrolls.
  const first = useSpring(firstTarget, {
    stiffness: 18,
    damping: 12,
    mass: 1.2,
    restDelta: 0.001,
  });
  const second = useSpring(secondTarget, {
    stiffness: 15,
    damping: 12,
    mass: 1.2,
    restDelta: 0.001,
  });
  return (
    <div
      ref={ref}
      className={`home-vector home-vector-${placement}`}
      aria-hidden="true"
    >
      <motion.svg viewBox="0 0 800 460" focusable="false">
        {homeArtPaths[variant].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={i % 3 === 0 ? 2.4 : 1.45}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            style={
              reduce ? undefined : { pathLength: i % 2 === 0 ? first : second }
            }
          />
        ))}
      </motion.svg>
    </div>
  );
}

export function HomeArtSection({
  variant,
  children,
}: {
  variant: keyof typeof homeArtPaths;
  children: React.ReactNode;
}) {
  return (
    <div className={`home-art-section home-art-${variant}`}>
      {variant !== "work" && (
        <>
          <SectionVector variant={variant} placement="top" />
          <SectionVector variant={variant} placement="bottom" />
        </>
      )}
      {children}
    </div>
  );
}
