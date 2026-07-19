"use client";

import { motion } from "framer-motion";

/**
 * Abstract stadium-bowl illustration built from pure SVG primitives —
 * concentric arcs (tiers), radiating pulse lines (AI signal), and floating
 * data nodes. No external assets, no copyrighted imagery.
 */
export function StadiumHeroIllustration() {
  return (
    <svg
      viewBox="0 0 600 440"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Abstract illustration of an AI-connected stadium"
    >
      <defs>
        <radialGradient id="pulseGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bowlGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <circle cx="300" cy="260" r="150" fill="url(#pulseGradient)" />

      {/* Stadium bowl tiers, concentric ellipses */}
      {[150, 120, 90].map((rx, i) => (
        <ellipse
          key={rx}
          cx="300"
          cy="260"
          rx={rx}
          ry={rx * 0.55}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="2"
          opacity={0.5 - i * 0.1}
        />
      ))}

      {/* Field */}
      <ellipse cx="300" cy="260" rx="60" ry="33" fill="url(#bowlGradient)" />
      <ellipse
        cx="300"
        cy="260"
        rx="60"
        ry="33"
        fill="none"
        stroke="white"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      <line x1="300" y1="227" x2="300" y2="293" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="300" cy="260" r="10" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* Floating data nodes with pulse animation */}
      {[
        { cx: 150, cy: 140, delay: 0 },
        { cx: 460, cy: 160, delay: 0.4 },
        { cx: 120, cy: 320, delay: 0.8 },
        { cx: 480, cy: 340, delay: 1.2 },
        { cx: 300, cy: 90, delay: 1.6 },
      ].map((node, i) => (
        <g key={i}>
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="5"
            className="fill-primary"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: node.delay }}
          />
          <line
            x1={node.cx}
            y1={node.cy}
            x2="300"
            y2="260"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.35"
          />
        </g>
      ))}
    </svg>
  );
}
