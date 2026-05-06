"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Accessibility,
  Paintbrush,
  Building2,
  Mail,
  Share2,
} from "lucide-react";
import {
  ARTIST_PROFILE,
  CATALOG_SECTIONS,
  type CatalogSlug,
  type Product,
} from "@/data/catalog";
import { ProductCard } from "@/components/shop/ProductCard";
import { HeroCardDeck } from "@/components/shop/HeroCardDeck";
import { MosaicBackground } from "@/components/shop/MosaicBackground";

// ─── Section theme config ────────────────────────────────────────────────────

type SectionConfig = {
  icon: React.ElementType;
  accent: string;
  borderColor: string;
  badgeClass: string;
};

const SECTION_CONFIG: Record<CatalogSlug, SectionConfig> = {
  "herramientas-discapacidad": {
    icon: Accessibility,
    accent: "#d97706",
    borderColor: "border-amber-300/40",
    badgeClass: "bg-amber-50 text-amber-700 border border-amber-300/60",
  },
  "arte-caballete-mosaico": {
    icon: Paintbrush,
    accent: "#0284c7",
    borderColor: "border-sky-300/40",
    badgeClass: "bg-sky-50 text-sky-700 border border-sky-300/60",
  },
  "obras-muralistas": {
    icon: Building2,
    accent: "#16a34a",
    borderColor: "border-emerald-300/40",
    badgeClass: "bg-emerald-50 text-emerald-700 border border-emerald-300/60",
  },
};

// ─── Portfolio gallery items ──────────────────────────────────────────────────

const PORTFOLIO_WORKS = [
  {
    id: "w1",
    title: "Mosaico de Luz",
    category: "Arte · Mosaico",
    description: "Composición en vidrio y cerámica, técnica mixta sobre bastidor",
    section: "arte-caballete-mosaico" as CatalogSlug,
    gradient: "from-violet-700 via-purple-800 to-indigo-950",
  },
  {
    id: "w2",
    title: "Mural Comunitario",
    category: "Muralismo",
    description: "Intervención de gran escala, técnica acrílica en pared exterior",
    section: "obras-muralistas" as CatalogSlug,
    gradient: "from-emerald-600 via-teal-800 to-cyan-950",
  },
  {
    id: "w3",
    title: "Serie Inclusión",
    category: "Inclusión y autonomía",
    description: "Obra en técnica mixta con textura de relieve y pigmentos naturales",
    section: "herramientas-discapacidad" as CatalogSlug,
    gradient: "from-amber-600 via-orange-800 to-red-950",
  },
];

const LOCAL_IMAGE_POOLS: Record<CatalogSlug, readonly string[]> = {
  "arte-caballete-mosaico": [
    "/mosaico/alicia.webp",
    "/mosaico/condor.webp",
    "/mosaico/disco.webp",
    "/mosaico/mundo.webp",
    "/mosaico/auto.webp",
  ],
  "obras-muralistas": [
    "/mosaico/disco.webp",
    "/mosaico/mundo.webp",
  ],
  "herramientas-discapacidad": [
    "/remanija/remanija-antes.webp",
    "/remanija/remanija-despues-01.webp",
    "/remanija/remanija-despues-02.webp",
  ],
};

function pickRandom<T>(arr: readonly T[]): T | null {
  if (!arr.length) return null;
  return arr[Math.floor(Math.random() * arr.length)] ?? null;
}

// ─── Animation helpers ────────────────────────────────────────────────────────

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: EASE },
});

const fadeUpInView = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: EASE },
});

const slideLeft = (delay = 0) => ({
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6, delay, ease: EASE },
});

const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.88 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, delay, ease: EASE },
});

const flipUp = (delay = 0) => ({
  initial: { opacity: 0, rotateX: 18, y: 24 },
  whileInView: { opacity: 1, rotateX: 0, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, delay, ease: EASE },
});

// ─── Component ────────────────────────────────────────────────────────────────

export function PortfolioHome({ featuredBySlug = {} }: { featuredBySlug?: Partial<Record<CatalogSlug, Product[]>> }) {
  const portfolioWorks = useMemo(
    () =>
      PORTFOLIO_WORKS.map((work) => {
        const dbPool = (featuredBySlug[work.section] ?? [])
          .map((p) => p.image)
          .filter(Boolean);
        const localPool = LOCAL_IMAGE_POOLS[work.section] ?? [];
        const pool = [...dbPool, ...localPool];

        return {
          ...work,
          image: pickRandom(pool),
        };
      }),
    [featuredBySlug],
  );

  return (
    <main className="min-h-screen text-foreground bg-background">

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section
        id="inicio"
        className="relative min-h-screen flex flex-col justify-center pt-20 pb-16 px-5 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 15% 20%, rgba(61,126,255,0.10) 0%, transparent 65%), radial-gradient(ellipse 55% 55% at 85% 85%, rgba(217,119,6,0.07) 0%, transparent 60%), #F8F5EF",
        }}
      >
        {/* Mosaic tile background */}
        <MosaicBackground />

        {/* Subtle glow blobs */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] rounded-full bg-[#3D7EFF]/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-0 w-[400px] h-[400px] rounded-full bg-amber-500/4 blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-6xl w-full">
          <div className="grid md:grid-cols-[1fr_auto] gap-12 items-center">

            {/* Left: copy */}
            <div className="max-w-2xl">
              <motion.div
                className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
                {...fadeUp(0)}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#3D7EFF] animate-pulse" />
                Portfolio artístico · Buenos Aires
              </motion.div>

              <motion.h1
                className="mt-5 text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[0.92] tracking-tight text-foreground"
                {...fadeUp(0.08)}
              >
                {ARTIST_PROFILE.name}
                <br />
                <span className="shimmer-text">transforma</span>
                <br />
                <span className="text-foreground/65">ideas en arte.</span>
              </motion.h1>

              <motion.p
                className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl"
                {...fadeUp(0.18)}
              >
                {ARTIST_PROFILE.statement}
              </motion.p>

              <motion.div className="mt-8 flex flex-wrap gap-3" {...fadeUp(0.28)}>
                <Link
                  href="#secciones"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3D7EFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5A94FF] transition-colors"
                >
                  Ver catálogos <ArrowRight size={15} />
                </Link>
                <Link
                  href="#portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground/70 hover:bg-secondary hover:text-foreground transition-all"
                >
                  Ver obras
                </Link>
              </motion.div>

              {/* Category pills */}
              <motion.div className="mt-9 flex flex-wrap gap-2" {...fadeUp(0.4)}>
                {[
                  { label: "Herramientas inclusivas", cls: "text-amber-700 border-amber-300/60 bg-amber-50" },
                  { label: "Arte en caballete y mosaico", cls: "text-sky-700 border-sky-300/60 bg-sky-50" },
                  { label: "Muralismo", cls: "text-emerald-700 border-emerald-300/60 bg-emerald-50" },
                ].map((p) => (
                  <span
                    key={p.label}
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium ${p.cls}`}
                  >
                    {p.label}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right: animated card deck */}
            <motion.div
              className="hidden md:block"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <HeroCardDeck />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <span className="text-[10px] tracking-[0.18em] uppercase">Deslizar</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>
      </section>

      {/* ══ PORTFOLIO GALLERY ═════════════════════════════════════════════════ */}
      <section id="portfolio" className="relative mx-auto max-w-6xl px-5 py-20" style={{ perspective: "1200px" }}>
        <motion.div {...slideLeft()}>
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/60">Obras seleccionadas</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">Portfolio</h2>
          <p className="mt-2 text-muted-foreground max-w-lg text-sm leading-relaxed">
            Selección de trabajos recientes en mosaico, caballete y muralismo. Cada pieza cuenta una historia.
          </p>
        </motion.div>

        <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {portfolioWorks.map((work, i) => (
            <motion.div
              key={work.id}
              className="group relative rounded-[22px] overflow-hidden h-64 cursor-pointer"
              {...flipUp(i * 0.1)}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.22, ease: EASE } }}
            >
              {work.image ? (
                <img
                  src={work.image}
                  alt={work.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : null}
              <div className={`absolute inset-0 bg-linear-to-br ${work.gradient}`} style={{ opacity: work.image ? 0.46 : 1 }} />
              <div className="absolute inset-0 bg-black/38 group-hover:bg-black/28 transition-colors duration-300" />
              {/* Mosaic grid texture inside cards — thematic reference */}
              <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[14px_14px]" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <p className="text-[10px] uppercase tracking-[0.15em] text-white/80 [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]">{work.category}</p>
                <h3 className="mt-1 text-lg font-bold text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.8)]">{work.title}</h3>
                <p className="mt-0.5 text-xs text-white/90 group-hover:text-white transition-colors [text-shadow:0_1px_10px_rgba(0,0,0,0.75)]">{work.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ CATALOG SECTIONS ══════════════════════════════════════════════════ */}
      <section id="secciones" className="mx-auto max-w-6xl px-5 pb-10 space-y-6">
        <motion.div {...slideLeft()}>
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/60">Catálogos</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">Productos y proyectos</h2>
          <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-lg">
            Tres líneas con identidad propia. Explorá, agregá al carrito o consultá directamente.
          </p>
        </motion.div>

        {CATALOG_SECTIONS.map((section, index) => {
          const cfg = SECTION_CONFIG[section.slug];
          const Icon = cfg.icon;
          const featured = (featuredBySlug[section.slug] ?? []).slice(0, 3);

          return (
            <motion.article
              key={section.slug}
              id={section.slug}
              className={`rounded-[26px] border ${cfg.borderColor} bg-card shadow-sm overflow-hidden`}
              style={{ boxShadow: `0 0 80px -20px ${cfg.accent}12` }}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            >
              {/* Accent top line */}
              <div
                className="h-[2px] w-full"
                style={{
                  background: `linear-gradient(to right, transparent, ${cfg.accent}60, transparent)`,
                }}
              />

              <div className="p-5 md:p-8">
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div className="space-y-2.5 max-w-xl">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${cfg.badgeClass}`}>
                      <Icon size={12} /> {section.shortTitle}
                    </span>
                    <h2 className="text-2xl md:text-[1.75rem] font-bold leading-tight text-foreground">{section.title}</h2>
                    <p className="text-muted-foreground text-sm leading-relaxed">{section.summary}</p>
                  </div>
                  <Link
                    href={`/catalogo/${section.slug}`}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:gap-3 shrink-0"
                    style={{
                      backgroundColor: `${cfg.accent}10`,
                      color: cfg.accent,
                      border: `1px solid ${cfg.accent}30`,
                    }}
                  >
                    Ver catálogo <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Products grid — staggered cascade */}
                <div className="mt-7 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {featured.map((product, pi) => (
                    <motion.div
                      key={product.id}
                      {...scaleIn(pi * 0.08)}
                    >
                      <ProductCard product={product} accent={cfg.accent} />
                    </motion.div>
                  ))}
                </div>

                {/* Sobre esta sección */}
                <motion.div
                  className="mt-5 rounded-2xl p-5"
                  style={{
                    backgroundColor: `${cfg.accent}06`,
                    border: `1px solid ${cfg.accent}18`,
                  }}
                  {...fadeUpInView(0.15)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="h-[3px] w-5 rounded-full"
                      style={{ backgroundColor: cfg.accent }}
                    />
                    <h3
                      className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: cfg.accent }}
                    >
                      Sobre esta sección
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{section.about}</p>
                </motion.div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* ══ CONTACT STRIP ═════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <motion.div
          className="rounded-[26px] border border-border bg-secondary/40 p-8 md:p-10 text-center"
          {...scaleIn()}
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/60">Contacto</p>
          <h2 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">¿Tenés un proyecto en mente?</h2>
          <p className="mt-3 text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
            Consultá por murales, encargos de arte o herramientas para inclusión. Respondemos en menos de 24 horas.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:contacto@ivan.art"
              className="inline-flex items-center gap-2 rounded-full bg-[#3D7EFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5A94FF] transition-colors"
            >
              <Mail size={15} /> Escribir un mensaje
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground/70 hover:bg-secondary hover:text-foreground transition-all"
            >
              <Share2 size={15} /> Instagram
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
