"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextHoverEffect = ({
  text,
  duration,
  className,
}: {
  text: string;
  duration?: number;
  className?: string;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: 800, cy: 105 });

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const svgRect = svgRef.current.getBoundingClientRect();
    if (svgRect.width === 0 || svgRect.height === 0) return;
    const cx = ((e.clientX - svgRect.left) / svgRect.width) * 1600;
    const cy = ((e.clientY - svgRect.top) / svgRect.height) * 210;
    setMaskPosition({
      cx: Math.round(cx),
      cy: Math.round(cy),
    });
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 1600 210"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={cn("select-none uppercase cursor-pointer pointer-events-auto w-full h-auto block", className)}
    >
      <defs>
        {/* White stroke gradient that blends smoothly toward the bottom */}
        <linearGradient id="whiteStrokeFade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.3)" />
          <stop offset="55%" stopColor="rgba(255, 255, 255, 0.16)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
        </linearGradient>

        {/* Brighter white stroke fade for hovered cursor area */}
        <linearGradient id="whiteStrokeHover" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.6)" />
          <stop offset="60%" stopColor="rgba(255, 255, 255, 0.25)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0.03)" />
        </linearGradient>

        {/* Cursor-revealed fill: subtle ice/slate highlight blending seamlessly into the #11283D bg */}
        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2="210"
        >
          <stop offset="0%" stopColor="rgba(184, 219, 217, 0.38)" />
          <stop offset="45%" stopColor="rgba(32, 71, 108, 0.72)" />
          <stop offset="85%" stopColor="rgba(17, 40, 61, 0.85)" />
          <stop offset="100%" stopColor="var(--background, #11283D)" />
        </linearGradient>

        <motion.radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="260"
          initial={{ cx: 800, cy: 105 }}
          animate={{ cx: maskPosition.cx, cy: maskPosition.cy }}
          transition={{ duration: duration ?? 0.08, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="45%" stopColor="rgba(255,255,255,0.75)" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="textMask">
          <rect
            x="0"
            y="0"
            width="1600"
            height="210"
            fill="url(#revealMask)"
          />
        </mask>
      </defs>

      {/* Resting state: white stroke only, no interior fill */}
      <text
        x="50%"
        y="55%"
        textAnchor="middle"
        dominantBaseline="central"
        textLength="1560"
        lengthAdjust="spacingAndGlyphs"
        fill="none"
        stroke="url(#whiteStrokeFade)"
        strokeWidth="1.5"
        className="font-heading font-black"
        style={{
          fontSize: 220,
          fontFamily: "var(--font-heading, 'Chubbo', sans-serif)",
          fontWeight: 900,
        }}
      >
        {text}
      </text>

      {/* Hover state: cursor spotlight fills the interior and blends into bg color */}
      <text
        x="50%"
        y="55%"
        textAnchor="middle"
        dominantBaseline="central"
        textLength="1560"
        lengthAdjust="spacingAndGlyphs"
        fill="url(#textGradient)"
        stroke={hovered ? "url(#whiteStrokeHover)" : "none"}
        strokeWidth="1.5"
        mask="url(#textMask)"
        style={{
          fontSize: 220,
          fontFamily: "var(--font-heading, 'Chubbo', sans-serif)",
          fontWeight: 900,
          opacity: hovered ? 1 : 0,
          transition: "opacity 220ms ease",
        }}
        className="font-heading font-black"
      >
        {text}
      </text>
    </svg>
  );
};

export const FooterBackgroundGradient = () => {
  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(184, 219, 217, 0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(184, 219, 217, 0.035) 1px, transparent 1px),
          radial-gradient(125% 125% at 50% 10%, transparent 45%, rgba(236, 179, 101, 0.05) 100%)
        `,
        backgroundSize: "48px 48px, 48px 48px, 100% 100%",
        maskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, black 40%, transparent 100%)",
      }}
    />
  );
};
