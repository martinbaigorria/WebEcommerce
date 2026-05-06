import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Heart, Sparkles } from "lucide-react";
import { ARTIST_PROFILE, ARTIST_TIMELINE, GALLERY_ITEMS, CATALOG_SECTIONS } from "@/data/catalog";
import { GalleryGrid } from "@/components/shop/GalleryGrid";
import { TimelineSection } from "@/components/shop/TimelineSection";
import { MosaicBackground } from "@/components/shop/MosaicBackground";

export const metadata: Metadata = {
  title: "Sobre Nosotros | Ivan — Artista Visual Buenos Aires",
  description:
    "La historia de Ivan: artista visual, muralista y creador de herramientas para la inclusión. Un camino de superación, arte y transformación en Buenos Aires.",
  alternates: { canonical: "/sobre-nosotros" },
};

// ─── Values ──────────────────────────────────────────────────────────────────

const VALUES = [
  {
    icon: "🎨",
    title: "Arte auténtico",
    description:
      "Cada obra nace de una vivencia real. No hay estética sin contenido, ni técnica sin verdad detrás.",
    accent: "#3D7EFF",
  },
  {
    icon: "♿",
    title: "Inclusión genuina",
    description:
      "Las herramientas que ofrecemos fueron elegidas desde el acompañamiento real, no desde el supuesto.",
    accent: "#d97706",
  },
  {
    icon: "🧱",
    title: "Espacios que hablan",
    description:
      "Los murales transforman lugares. Un espacio con identidad es un espacio con dignidad.",
    accent: "#16a34a",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SobreNosotrosPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground pt-16 overflow-hidden">

      {/* Mosaico de punta a punta — fixed cubre todo el viewport al hacer scroll */}
      <MosaicBackground fixed fullCoverage cols={22} rows={16} />

      {/* Capa de fondo semitransparente para legibilidad del contenido */}
      <div className="fixed inset-0 pointer-events-none bg-background/70" />

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-14 sm:py-20 lg:py-28 px-4 sm:px-6"
        style={{
          background:
            "radial-gradient(ellipse 75% 50% at 25% 30%, rgba(61,126,255,0.08) 0%, transparent 65%), radial-gradient(ellipse 50% 50% at 80% 70%, rgba(217,119,6,0.05) 0%, transparent 60%)",
        }}
      >
        <div className="relative mx-auto max-w-4xl text-center space-y-4 sm:space-y-5">
          {/* Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <Heart size={11} className="text-saturn" /> Nuestra historia
          </div>

          {/* Heading — fluid scale so it never wraps awkwardly */}
          <h1
            className="font-bold leading-tight tracking-tight text-foreground"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}
          >
            Sobre <span className="shimmer-text">{ARTIST_PROFILE.name}</span>
          </h1>

          {/* Location */}
          <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={13} /> {ARTIST_PROFILE.location}
          </div>

          {/* Bio */}
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto px-2 sm:px-0">
            {ARTIST_PROFILE.bio}
          </p>

          <div className="pt-1">
            <Link
              href="/conoce-a-ivan"
              className="inline-flex items-center gap-2 rounded-full bg-saturn px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5A94FF] transition-colors"
            >
              Conoce a Ivan <ArrowRight size={14} />
            </Link>
          </div>

          {/* Role badges */}
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {[
              { label: "Artista visual", cls: "text-sky-700 border-sky-300/60 bg-sky-50" },
              { label: "Muralista",      cls: "text-emerald-700 border-emerald-300/60 bg-emerald-50" },
              { label: "Mosaiquista",    cls: "text-amber-700 border-amber-300/60 bg-amber-50" },
              { label: "Inclusión",      cls: "text-violet-700 border-violet-300/60 bg-violet-50" },
            ].map((tag) => (
              <span
                key={tag.label}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${tag.cls}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ REMANIJA TOOLS ═══════════════════════════════════════════════ */}
      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="rounded-[22px] border border-border bg-card/80 backdrop-blur-sm shadow-sm p-6 sm:p-8 space-y-5">
          {/* Header */}
          <div className="space-y-3">
            <div className="inline-flex items-baseline gap-2 rounded-full border border-border bg-secondary/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              <span className="text-lg">🛠️</span> Proyecto destacado
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">REMANIJA TOOLS</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Herramientas adaptadas para la inclusion: un soporte para pinzas de mosaico que permite a personas con discapacidades motoras de cualquier origen realizar el oficio de mosaico artistico.
            </p>
          </div>

          {/* Grid de contenido */}
          <div className="grid gap-4 sm:grid-cols-2 mt-6">
            {/* Que es */}
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Que es</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Es un soporte elaborado mediante tecnologia de impresion 3D, disenado y desarrollado por el Ing. Aeroespacial Ignacio TERYDA y el Artista Musivo Ivan A. TERYDA.
              </p>
            </div>

            {/* Origen */}
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Origen</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                La iniciativa surgio ante la discapacidad motora por Paralisis Cerebral, durante los estudios en la Tecnicatura Superior en Mosaico Artistico de la Escuela de Ceramica Rogelio Yrurtia de Mar del Plata.
              </p>
            </div>

            {/* Desarrollo */}
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Desarrollo</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                El proceso creativo comenzo de manera artesanal y se perfecciono con la practica, siguiendo la premisa de adaptar tecnicas y herramientas para alcanzar la misma calidad y objetivos que cualquier profesional del oficio.
              </p>
            </div>

            {/* Reconocimiento */}
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Reconocimiento</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Fue presentada en el X Encuentro Internacional de Mosaico organizado por la Artista Musiva Fernanda Jaton. Luego avanzo a una etapa formal de estandarizacion e industrializacion, con diseno aprobado por la Secretaria de Industria y patentado como Modelo y Diseno Industrial en el IMPI.
              </p>
            </div>

            {/* Alcance */}
            <div className="space-y-2 sm:col-span-2">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Alcance y aplicaciones</h3>
              <ul className="text-sm text-muted-foreground space-y-1 leading-relaxed">
                <li>✓ Puede ser utilizada por personas con discapacidad motora y tambien por quienes presentan artrosis, tendinitis, disminucion de fuerza o secuelas de accidentes en manos y brazos.</li>
                <li>✓ Funciona tambien como alternativa preventiva para reducir el estres motriz del uso de pinzas convencionales y facilitar el trabajo en adultos mayores.</li>
                <li>✓ Es de facil traslado y se adapta a distintos tipos y espesores de materiales: mosaico, azulejo y mosaico veneciano, entre otros.</li>
                <li>✓ Compatible con pinza de alicatar de accion compuesta, pinza de azulejista, pinza pico de pato y algunos modelos de pinza de mosaico veneciano.</li>
                <li>✓ Cuenta con base solida y estable, con posibilidad de ajuste a la mesa de trabajo cuando es necesario.</li>
              </ul>
            </div>
          </div>

          {/* Visión y CTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 sm:p-5 space-y-3 mt-2">
            <p className="text-xs uppercase tracking-wider font-semibold text-primary/80">Nuestra visión</p>
            <p className="text-sm text-foreground leading-relaxed">
              REMANIJA TOOLS busca difundir una vision integradora: si una persona con discapacidad pudo lograrlo, otras tambien pueden desarrollar sus inquietudes y profesionalizarse. La verdadera inclusion es generar igualdad de oportunidades laborales e inspirar a profesionales de otros oficios a adaptar herramientas y tecnicas.
            </p>
            <Link
              href="/catalogo/herramientas-discapacidad"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
            >
              Ver en catálogo <ArrowRight size={14} />
            </Link>

            {/* Firma */}
            <div className="border-t border-border pt-4">
              <p className="text-xs font-semibold text-foreground mt-2">Tec/Prof. Iván A. TERYDA</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ANTES Y DESPUÉS ════════════════════════════════════════════════ */}
      <section className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-10 sm:mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/60">Transformación</p>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">Antes y Después</h2>
          <p className="mt-3 text-muted-foreground text-sm max-w-2xl leading-relaxed">
            Cómo REMANIJA TOOLS cambió la forma de trabajar en el mosaico artístico.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 items-center">
          {/* ANTES */}
          <div className="space-y-4">
            <div className="rounded-2xl border-2 border-red-200/40 overflow-hidden bg-red-50/30 aspect-square flex items-center justify-center">
              <img
                src="/remanija/remanija-antes.webp"
                alt="Pinza tradicional - antes de REMANIJA TOOLS"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider font-bold text-red-600">❌ Antes</p>
              <h3 className="font-semibold text-foreground">Pinza tradicional</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Uso con pinzas convencionales sin soporte adaptado, con mayor exigencia motriz y menor estabilidad para sostener tecnica y continuidad de trabajo.
              </p>
            </div>
          </div>

          {/* DESPUÉS */}
          <div className="space-y-4">
            <div className="rounded-2xl border-2 border-emerald-200/40 overflow-hidden bg-emerald-50/30 aspect-square flex items-center justify-center">
              <img
                src="/remanija/remanija-despues-01.webp"
                alt="REMANIJA TOOLS - adaptador en acción"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider font-bold text-emerald-600">✅ Después</p>
              <h3 className="font-semibold text-foreground">REMANIJA TOOLS</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Soporte/adaptacion que permite trabajar con pinzas de mosaico en condiciones de mayor autonomia y accesibilidad, sosteniendo calidad de ejecucion en personas con distintas limitaciones motoras.
              </p>
            </div>
          </div>
        </div>

        {/* Galería de detalles */}
        <div className="mt-10 sm:mt-12">
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground/70 mb-4">Detalles del adaptador</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border overflow-hidden bg-card/50 aspect-video flex items-center justify-center">
              <img
                src="/remanija/remanija-despues-02.webp"
                alt="Detalle de REMANIJA TOOLS"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl border border-border bg-card/50 p-5 space-y-3 flex flex-col justify-center">
              <h4 className="font-semibold text-foreground">Componentes</h4>
              <ul className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                <li>• Soporte principal impreso en 3D para adaptar pinzas de mosaico.</li>
                <li>• Base solida y estable, con opcion de fijacion a mesa de trabajo.</li>
                <li>• Compatibilidad con pinza de alicatar compuesta, azulejista, pico de pato y algunos modelos venecianos.</li>
                <li>• Adaptable a distintos espesores y materiales: mosaico, azulejo y veneciano.</li>
                <li>• Diseno transportable para uso en taller, estudio o espacios de formacion.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ MOSAICO ═══════════════════════════════════════════════════════ */}
      <section className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="rounded-[22px] border border-border bg-card/85 backdrop-blur-sm shadow-sm p-6 sm:p-8 md:p-10 space-y-6">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/70">Obras en mosaico</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">Fichas descriptivas</h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              Esta sección corresponde a las obras artísticas en mosaico, como Alicia y Cóndor.
              REMANIJA TOOLS se mantiene como parte de la historia de inclusión y no como obra de catálogo.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-border bg-background/70 p-5 sm:p-6 space-y-4">
              <p className="text-xs uppercase tracking-wider font-semibold text-saturn">Obra: Alicia</p>
              <div className="rounded-xl overflow-hidden border border-border bg-secondary/20">
                <img
                  src="/mosaico/alicia.webp"
                  alt="Obra Alicia en mosaico de Ivan Alexis TERYDA"
                  className="w-full aspect-3/4 object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-foreground">Cuánto tiempo es para siempre? .... A veces es solo un segundo</h3>
              <div className="grid gap-1 text-sm text-muted-foreground leading-relaxed">
                <p><span className="font-semibold text-foreground">Nombre:</span> Iván Alexis TERYDA</p>
                <p><span className="font-semibold text-foreground">Título:</span> Cuánto tiempo es para siempre? .... A veces es solo un segundo</p>
                <p><span className="font-semibold text-foreground">Técnica:</span> Mosaico</p>
                <p><span className="font-semibold text-foreground">Materiales:</span> Azulejos, reloj, naipes, alambre</p>
                <p><span className="font-semibold text-foreground">Dimensiones:</span> 70 cm x 50 cm</p>
                <p><span className="font-semibold text-foreground">Fecha:</span> septiembre 2025</p>
              </div>
              <div className="rounded-xl border border-border bg-card/70 p-4">
                <p className="text-xs uppercase tracking-wider font-semibold text-primary/80">Memoria descriptiva</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Esta obra representa la importancia del transcurrir del tiempo y lo efimero de los momentos.
                </p>
                <details className="mt-3 group">
                  <summary className="cursor-pointer text-xs font-semibold text-primary/80 list-none inline-flex items-center gap-1.5">
                    <span className="group-open:hidden">Ver mas</span>
                    <span className="hidden group-open:inline">Ver menos</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    En el cuento Alicia en el pais de las Maravillas, ella le hace esa pregunta al Conejo Blanco, y
                    el le contesta: a veces solo es un segundo. En cuestion de segundos una oruga puede convertirse en
                    mariposa y no volver a ser la misma. Asi es en la vida: el reloj corre para todos y, si nosotros
                    no evolucionamos de oruga a mariposa, el tiempo se nos escurrira.
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Y entonces, como cuando una baraja de naipes concluye la partida o las agujas del reloj tocan las
                    12, llega a su fin este juego llamado Vida. Por ese motivo, es fundamental valorar cada segundo,
                    porque no sabemos cuando se nos va a caer la ultima aguja de nuestro propio reloj. Como dijo el
                    poeta Horacio: Carpe diem, Tempus fugit.
                  </p>
                </details>
              </div>
              <div className="pt-1">
                <Link
                  href="/catalogo/arte-caballete-mosaico"
                  className="inline-flex items-center gap-2 rounded-full bg-saturn px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5A94FF] transition-colors"
                >
                  Ir al catalogo de la seccion <ArrowRight size={14} />
                </Link>
              </div>
            </article>

            <article className="rounded-2xl border border-border bg-background/70 p-5 sm:p-6 space-y-4">
              <p className="text-xs uppercase tracking-wider font-semibold text-saturn">Obra: Cóndor</p>
              <div className="rounded-xl overflow-hidden border border-border bg-secondary/20">
                <img
                  src="/mosaico/condor.webp"
                  alt="Obra Condor en mosaico de Ivan Alexis TERYDA"
                  className="w-full aspect-3/4 object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-foreground">Cóndor</h3>
              <div className="grid gap-1 text-sm text-muted-foreground leading-relaxed">
                <p><span className="font-semibold text-foreground">Nombre:</span> Iván Alexis TERYDA</p>
                <p><span className="font-semibold text-foreground">Título:</span> En viaje buscando el cielo un cóndor va / Como mi ser, resucitará / Buscando la luz</p>
                <p><span className="font-semibold text-foreground">Técnica:</span> Mosaico</p>
                <p><span className="font-semibold text-foreground">Evento:</span> II Muestra Internacional de Mosaico del Jardín Botánico, Córdoba Capital, Argentina</p>
                <p><span className="font-semibold text-foreground">Fecha:</span> Agosto 2025</p>
              </div>
              <div className="rounded-xl border border-border bg-card/70 p-4">
                <p className="text-xs uppercase tracking-wider font-semibold text-primary/80">Memoria descriptiva</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  El titulo toma un fragmento de la cancion Guanuqueando de Ricardo Vilca y resume el sentido de la obra:
                  seguir la luz para resurgir.
                </p>
                <details className="mt-3 group">
                  <summary className="cursor-pointer text-xs font-semibold text-primary/80 list-none inline-flex items-center gap-1.5">
                    <span className="group-open:hidden">Ver mas</span>
                    <span className="hidden group-open:inline">Ver menos</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Obra realizada para la II Muestra Internacional de Mosaico del Jardin Botanico, Cordoba Capital,
                    Argentina (agosto 2025). El nombre de la muestra, Resurgir y Renacer en Fragmentos, sugiere la
                    transformacion de materiales para generar obras, pero en este caso tambien habla de mi propio
                    resurgir y renacer.
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    En enero de 2025 participe en un evento musivo en El Calafate y viajamos al Glaciar Perito Moreno.
                    Conversando con una colega sobre lo dificil que habia sido 2024 para ambos, recorde que ese mismo
                    dia, un ano antes, estaba internado en FLENI enfrentando el miedo mas grande de mi vida.
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    En ese instante aparecio por la ventanilla un majestuoso condor andino volando hacia el sol. Lo
                    entendi como un mensaje y una inspiracion para tomar mis fragmentos y resurgir: como el condor,
                    hay que seguir la luz y esperar siempre algo mejor.
                  </p>
                </details>
              </div>
              <div className="pt-1">
                <Link
                  href="/catalogo/arte-caballete-mosaico"
                  className="inline-flex items-center gap-2 rounded-full bg-saturn px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5A94FF] transition-colors"
                >
                  Ir al catalogo de la seccion <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground">Mas obras de mosaico</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-2xl border border-border bg-background/70 overflow-hidden">
                <img
                  src="/mosaico/disco.webp"
                  alt="Obra Surcos imperfectos"
                  className="w-full aspect-square object-cover"
                />
                <div className="p-4 space-y-2">
                  <h4 className="font-semibold text-foreground">Surcos imperfectos</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Obra con la que participe en MAM, Muestra de Arte Musivo.
                  </p>
                  <Link
                    href="/catalogo/arte-caballete-mosaico"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                  >
                    Ir al catalogo <ArrowRight size={14} />
                  </Link>
                </div>
              </article>

              <article className="rounded-2xl border border-border bg-background/70 overflow-hidden">
                <img
                  src="/mosaico/mundo.webp"
                  alt="Obra El mundo gira al reves"
                  className="w-full aspect-square object-cover"
                />
                <div className="p-4 space-y-2">
                  <h4 className="font-semibold text-foreground">El mundo gira al reves</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    El mundo gira al reves, mientras miras esos ojos de videotape. Obra con la cual participe en Noche de los Museos en Palacio Barolo 2025.
                  </p>
                  <Link
                    href="/catalogo/arte-caballete-mosaico"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                  >
                    Ir al catalogo <ArrowRight size={14} />
                  </Link>
                </div>
              </article>

              <article className="rounded-2xl border border-border bg-background/70 overflow-hidden">
                <img
                  src="/mosaico/auto.webp"
                  alt="Obra Proyecto Auto"
                  className="w-full aspect-square object-cover"
                />
                <div className="p-4 space-y-2">
                  <h4 className="font-semibold text-foreground">Proyecto Auto</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Proyecto nacido de una locura a raiz de una frustracion por falta de espacio para desarrollarme en el ambito artistico. A partir de esta obra comenzaron nuevas convocatorias.
                  </p>
                  <Link
                    href="/catalogo/arte-caballete-mosaico"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                  >
                    Ir al catalogo <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TIMELINE ══════════════════════════════════════════════════════════ */}
      <section className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 sm:mb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/60">Historia de vida</p>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">El camino hasta acá</h2>
          <p className="mt-2 text-muted-foreground text-sm max-w-xl leading-relaxed">
            Una historia de superación, arte y compromiso con las personas. Cada etapa dejó algo que hoy está en lo que hacemos.
          </p>
        </div>
        <TimelineSection items={ARTIST_TIMELINE} />
      </section>
      {/* ══ VALUES ════════════════════════════════════════════════════════════ */}
      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/60">Lo que nos mueve</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">Valores</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-border bg-card shadow-sm p-5 sm:p-6 space-y-3 hover:border-saturn/40 transition-colors"
            >
              <div
                className="text-2xl h-11 w-11 sm:h-12 sm:w-12 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${v.accent}15`, border: `1px solid ${v.accent}30` }}
              >
                {v.icon}
              </div>
              <h3 className="font-semibold text-foreground">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ GALLERY ═══════════════════════════════════════════════════════════ */}
      <section className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/60">Obras</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">Galería de imágenes</h2>
          <p className="mt-2 text-muted-foreground text-sm max-w-xl leading-relaxed">
            Una selección de trabajos a lo largo del tiempo. Mosaico, caballete y muralismo en espacios de Buenos Aires.
          </p>
        </div>
        <GalleryGrid items={GALLERY_ITEMS} />
      </section>

      {/* ══ CATALOG SECTIONS ══════════════════════════════════════════════════ */}
      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground/60">Lo que hacemos</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">Nuestros catálogos</h2>
          <p className="mt-2 text-muted-foreground text-sm max-w-xl leading-relaxed">
            Todo lo que ofrecemos nace de lo que vivimos. Explorá las tres líneas.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOG_SECTIONS.map((section) => (
            <Link
              key={section.slug}
              href={`/catalogo/${section.slug}`}
              className="group rounded-2xl border border-border bg-card shadow-sm p-5 space-y-3 hover:shadow-md transition-all"
              style={{ borderColor: `${section.accent}30` }}
            >
              <div
                className="h-1.5 w-8 rounded-full"
                style={{ backgroundColor: section.accent }}
              />
              <h3 className="font-semibold text-sm leading-snug text-foreground">{section.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{section.summary}</p>
              <div
                className="inline-flex items-center gap-1.5 text-xs font-medium group-hover:gap-2.5 transition-all"
                style={{ color: section.accent }}
              >
                Ver catálogo <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══ CTA ═══════════════════════════════════════════════════════════════ */}
      <section className="relative mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16 text-center">
        <div className="rounded-[22px] border border-border bg-card shadow-sm p-6 sm:p-8 md:p-10 space-y-4">
          <Sparkles size={24} className="text-saturn mx-auto" />
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">¿Querés ser parte?</h2>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto">
            Si te identificás con lo que hacemos —ya sea arte, inclusión o transformación de espacios— escribinos. Siempre hay algo nuevo en camino.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 pt-1">
            <a
              href="mailto:contacto@ivan.art"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-saturn px-6 py-3 text-sm font-semibold text-white hover:bg-[#5A94FF] transition-colors"
            >
              Escribir mensaje
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground/70 hover:bg-secondary hover:text-foreground transition-all"
            >
              Ver portfolio <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
