"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SaturnoLogoProps {
  size?: number;
  showText?: boolean;
  textSize?: string;
}

export default function SaturnoLogo({
  size = 36,
  showText = true,
  textSize = "text-xl",
}: SaturnoLogoProps) {
  const reduced = useReducedMotion();

  const cx = size / 2;
  const cy = size / 2;
  const planetR = size * 0.28;
  const ringRx = size * 0.46;
  const ringRy = size * 0.13;

  return (
    <a href="#" className="flex items-center gap-2" aria-label="SaturnoPixel — inicio">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
        fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
        style={{ overflow: "visible" }}>
        <defs>
          <filter id="saturnGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="planetGrad" cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#7AB8FF" />
            <stop offset="40%" stopColor="#3D7EFF" />
            <stop offset="100%" stopColor="#0A1A4A" />
          </radialGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#3D7EFF" stopOpacity="0.1" />
            <stop offset="28%"  stopColor="#3D7EFF" stopOpacity="0.8" />
            <stop offset="50%"  stopColor="#A8D4FF" stopOpacity="1" />
            <stop offset="72%"  stopColor="#3D7EFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3D7EFF" stopOpacity="0.1" />
          </linearGradient>
          <clipPath id="ringBack">
            <rect x={0} y={0} width={size} height={cy} />
          </clipPath>
          <clipPath id="ringFront">
            <rect x={0} y={cy} width={size} height={cy} />
          </clipPath>
        </defs>

        {/* Ring back */}
        <ellipse cx={cx} cy={cy} rx={ringRx} ry={ringRy}
          stroke="url(#ringGrad)" strokeWidth={size * 0.052}
          fill="none" clipPath="url(#ringBack)" opacity={0.5} />

        {/* Moon back arc */}
        {!reduced && (
          <motion.g style={{ transformOrigin: `${cx}px ${cy}px` }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}>
            <circle cx={cx + ringRx * 0.88} cy={cy - ringRy * 0.3}
              r={size * 0.042} fill="#A8D4FF" opacity={0.8} />
          </motion.g>
        )}

        {/* Planet */}
        <motion.circle cx={cx} cy={cy} r={planetR}
          fill="url(#planetGrad)" filter="url(#saturnGlow)"
          animate={reduced ? {} : { scale: [1, 1.045, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />

        {/* Band */}
        <ellipse cx={cx} cy={cy + planetR * 0.12}
          rx={planetR * 0.86} ry={planetR * 0.18} fill="rgba(0,0,0,0.15)" />

        {/* Ring front */}
        <ellipse cx={cx} cy={cy} rx={ringRx} ry={ringRy}
          stroke="url(#ringGrad)" strokeWidth={size * 0.052}
          fill="none" clipPath="url(#ringFront)" />

        {/* Moon front arc */}
        {!reduced && (
          <motion.g style={{ transformOrigin: `${cx}px ${cy}px` }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}>
            <circle cx={cx + ringRx * 0.88} cy={cy + ringRy * 0.3}
              r={size * 0.042} fill="#A8D4FF" opacity={0.9} />
          </motion.g>
        )}
      </svg>

      {showText && (
        <span className={`${textSize} font-bold`} style={{ fontFamily: "var(--font-heading)" }}>
          <span style={{ color: "#3D7EFF" }}>Saturno</span>
          <span className="text-white">Pixel</span>
        </span>
      )}
    </a>
  );
}
