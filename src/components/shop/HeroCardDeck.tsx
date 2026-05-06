"use client";

import Image from "next/image";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  animate,
} from "framer-motion";


// ─── Card data ────────────────────────────────────────────────────────────────

const CARD_IMAGE_POOLS = {
  mosaico: [
    "/mosaico/alicia.webp",
    "/mosaico/condor.webp",
    "/mosaico/disco.webp",
    "/mosaico/mundo.webp",
    "/mosaico/auto.webp",
  ],
  mural: [
    "/mosaico/disco.webp",
    "/mosaico/mundo.webp",
    "/mosaico/auto.webp",
  ],
  inclusion: [
    "/remanija/remanija-antes.webp",
    "/remanija/remanija-despues-01.webp",
    "/remanija/remanija-despues-02.webp",
  ],
} as const;

const BASE_CARDS = [
  {
    id: "mosaico",
    title: "Mosaico de Luz",
    category: "Arte · Mosaico",
    description: "Composición en vidrio y cerámica, técnica mixta sobre bastidor",
    year: "2024",
    imagePool: "mosaico" as keyof typeof CARD_IMAGE_POOLS,
    bg: ["#5b21b6", "#4c1d95", "#0f172a"] as const,
    glow: "124,58,237",
  },
  {
    id: "mural",
    title: "Mural Comunitario",
    category: "Muralismo",
    description: "Intervención de gran escala, técnica acrílica en pared exterior",
    year: "2024",
    imagePool: "mural" as keyof typeof CARD_IMAGE_POOLS,
    bg: ["#064e3b", "#0284c7", "#0c1a2e"] as const,
    glow: "5,150,105",
  },
  {
    id: "inclusion",
    title: "Serie Inclusión",
    category: "Arte · Caballete",
    description: "Obra en técnica mixta con textura de relieve y pigmentos naturales",
    year: "2023",
    imagePool: "inclusion" as keyof typeof CARD_IMAGE_POOLS,
    bg: ["#92400e", "#9f1239", "#1a0a0a"] as const,
    glow: "180,83,9",
  },
] as const;

type Card = (typeof BASE_CARDS)[number] & { image: string | null };

function pickRandom<T>(arr: T[]): T | null {
  if (!arr.length) return null;
  return arr[Math.floor(Math.random() * arr.length)] ?? null;
}

// ─── Stack position config ────────────────────────────────────────────────────

const STACK_POS = [
  // [0] front
  { rotate: -1.5, scale: 1,    tx: 0,  ty: 0,  z: 30, opacity: 1 },
  // [1] middle
  { rotate: 7,    scale: 0.91, tx: 32, ty: 20, z: 20, opacity: 0.68 },
  // [2] back
  { rotate: 15,   scale: 0.83, tx: 58, ty: 38, z: 10, opacity: 0.48 },
] as const;

const INTERVAL = 3800;

// ─── Noise SVG (unique per card to avoid filter id collision) ─────────────────

function NoiseSvg({ id }: { id: string }) {
  return (
    <svg
      aria-hidden
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.045, mixBlendMode: "overlay" }}
    >
      <filter id={`grain-${id}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#grain-${id})`} />
    </svg>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────

function ProgressBar({ running, duration }: { running: boolean; duration: number }) {
  const width = useMotionValue(0);
  const widthPct = useTransform(width, (v) => `${v}%`);

  useEffect(() => {
    if (!running) {
      width.set(0);
      return;
    }
    width.set(0);
    const ctrl = animate(width, 100, {
      duration: duration / 1000,
      ease: "linear",
    });
    return () => ctrl.stop();
  }, [running, duration, width]);

  return (
    <div className="w-full h-px bg-white/10 rounded-full overflow-hidden">
      <motion.div className="h-full bg-white/40 rounded-full" style={{ width: widthPct }} />
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function HeroCardDeck() {
  const cards: Card[] = useMemo(
    () =>
      BASE_CARDS.map((base) => {
        const pool = [...CARD_IMAGE_POOLS[base.imagePool]];
        return { ...base, image: pickRandom(pool) };
      }),
    [],
  );

  // topIndex = which card is at the front
  const [topIndex, setTopIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progKey, setProgKey] = useState(0);

  const deckRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring-smoothed 3D tilt
  const tiltX = useSpring(useTransform(mouseY, [-170, 170], [7, -7]), {
    stiffness: 120,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(mouseX, [-170, 170], [-7, 7]), {
    stiffness: 120,
    damping: 22,
  });

  // Cycle: back card → front (topIndex--)
  const cycleBack = useCallback(() => {
    setTopIndex((p) => (p - 1 + cards.length) % cards.length);
    setProgKey((k) => k + 1);
  }, [cards.length]);

  // Auto-play
  useEffect(() => {
    if (paused) return;
    const t = setInterval(cycleBack, INTERVAL);
    return () => clearInterval(t);
  }, [paused, cycleBack]);

  // Mouse tracking for tilt
  function onMouseMove(e: React.MouseEvent) {
    const r = deckRef.current?.getBoundingClientRect();
    if (!r) return;
    mouseX.set(e.clientX - r.left - r.width / 2);
    mouseY.set(e.clientY - r.top - r.height / 2);
  }

  function onMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setPaused(false);
  }

  // Build ordered array: [front, mid, back]
  const ordered: Array<{ card: Card; pos: (typeof STACK_POS)[number]; slot: number }> = [0, 1, 2].map((slot) => ({
    card: cards[(topIndex + slot) % cards.length],
    pos: STACK_POS[slot],
    slot,
  }));

  return (
    <div className="flex flex-col items-end gap-4 select-none">
      {/* 3-D perspective wrapper */}
      <div style={{ perspective: "900px" }}>
        <motion.div
          ref={deckRef}
          className="relative w-[320px] h-[430px] cursor-pointer"
          style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          onMouseEnter={() => setPaused(true)}
          onClick={cycleBack}
          title="Click para ver siguiente obra"
        >
          {/* Render back→front so front paints last */}
          {[...ordered].reverse().map(({ card, pos, slot }) => {
            const isFront = slot === 0;

            return (
              <motion.div
                key={card.id}
                className="absolute inset-0 rounded-[26px] overflow-hidden"
                animate={{
                  rotate: pos.rotate,
                  scale: pos.scale,
                  x: pos.tx,
                  y: pos.ty,
                  opacity: pos.opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 155,
                  damping: 19,
                  mass: 1.05,
                }}
                style={{
                  zIndex: pos.z,
                  background: `linear-gradient(150deg, ${card.bg[0]} 0%, ${card.bg[1]} 55%, ${card.bg[2]} 100%)`,
                  boxShadow: isFront
                    ? `0 28px 70px -12px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.13), 0 0 0 1px rgba(255,255,255,0.06), 0 0 55px -20px rgba(${card.glow},0.55)`
                    : `0 6px 20px -6px rgba(0,0,0,0.55)`,
                  filter: isFront ? "none" : slot === 1 ? "blur(0.6px)" : "blur(1.4px)",
                  willChange: "transform, opacity",
                }}
              >
                {card.image && (
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 500px"
                    className="object-cover"
                  />
                )}

                {/* Specular inner shine */}
                <div
                  className="absolute inset-0 rounded-[26px] pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(155deg, rgba(15,23,42,0.48) 0%, rgba(15,23,42,0.22) 42%, rgba(15,23,42,0.88) 100%), linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)",
                    boxShadow: "inset 0 -1px 0 rgba(0,0,0,0.25)",
                  }}
                />

                {/* Color glow blob */}
                <div
                  className="absolute -top-14 -right-14 w-52 h-52 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, rgba(${card.glow},0.5) 0%, transparent 70%)`,
                    filter: "blur(22px)",
                    opacity: 0.45,
                  }}
                />
                <div
                  className="absolute -bottom-16 -left-10 w-44 h-44 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, rgba(${card.glow},0.3) 0%, transparent 70%)`,
                    filter: "blur(30px)",
                    opacity: 0.3,
                  }}
                />

                {/* Film grain (no grid) */}
                <NoiseSvg id={card.id} />

                {/* Front card content */}
                {isFront && (
                  <motion.div
                    key={`txt-${card.id}`}
                    className="absolute inset-0 flex flex-col justify-end p-6"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
                  >
                    {/* Year badge */}
                    <span className="self-start mb-3 rounded-full border border-white/30 bg-black/45 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium text-white/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
                      {card.year}
                    </span>

                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/85 mb-1.5 font-medium [text-shadow:0_1px_7px_rgba(0,0,0,0.7)]">
                      {card.category}
                    </p>
                    <h3 className="text-[1.3rem] font-bold leading-tight tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[0.82rem] text-white/92 leading-snug [text-shadow:0_1px_10px_rgba(0,0,0,0.78)]">
                      {card.description}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* ── Controls row ── */}
      <div className="flex items-center gap-3 pr-0.5">
        {/* Progress bar */}
        <div className="w-24">
          <ProgressBar key={progKey} running={!paused} duration={INTERVAL} />
        </div>

        {/* Dot indicators */}
        <div className="flex gap-1.5 items-center">
          {cards.map((_, i) => {
            const isActive = i === topIndex;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Obra ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setTopIndex(i);
                  setProgKey((k) => k + 1);
                }}
              >
                <motion.div
                  className="rounded-full bg-white"
                  animate={{ width: isActive ? 20 : 6, opacity: isActive ? 0.85 : 0.28 }}
                  style={{ height: 6 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
