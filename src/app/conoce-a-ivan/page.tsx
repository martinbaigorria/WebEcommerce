import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Heart, Sparkles } from "lucide-react";
import { MosaicBackground } from "@/components/shop/MosaicBackground";

export const metadata: Metadata = {
  title: "Conoce a Ivan | Historia completa",
  description:
    "Historia completa de Ivan A. TERYDA: mosaiquista, muralista, tecnico superior en mosaico artistico y creador de REMANIJA TOOLS.",
  alternates: { canonical: "/conoce-a-ivan" },
};

const JOURNEY = [
  {
    title: "Infancia y primeros pasos",
    text:
      "Soy Ivan A. TERYDA. Naci con Paralisis Cerebral y afeccion motora, pero nunca permiti que eso definiera mis limites. A los 8 anos comence a estudiar ceramica con el profesor Antonio Auriti Primavera. En ese momento mi movilidad era mucho mas limitada que hoy, y aun asi el trabajo artistico me ayudo a mejorar en coordinacion, autonomia y confianza.",
  },
  {
    title: "Formacion artistica",
    text:
      "Despues ingrese a la escuela polivalente de arte en Mar del Plata: por la manana cursaba la secundaria y por la tarde talleres de ceramica, vitraux, grabado y dibujo. Con el tiempo descubri que mi vocacion era el mosaico artistico. Por eso entre en la Tecnicatura Superior en Mosaico Artistico de la Escuela de Ceramica Rogelio Yrurtia, unica institucion del pais con titulo habilitante en esta disciplina.",
  },
  {
    title: "El oficio adaptado",
    text:
      "Durante la tecnicatura tuve un gran maestro, Juan Carlos Giovinazzo, de quien aprendi una leccion central: no decir \"no puedo\", sino adaptar el oficio a mis necesidades motoras para llegar al objetivo. Desde entonces perfeccione mis metodos de trabajo, mi movilidad en el taller y la manera de adaptar herramientas para sostener calidad profesional.",
  },
  {
    title: "Romper barreras en muralismo",
    text:
      "Al inicio participe como ayudante en encuentros de muralismo y mosaico. Muchas veces no me daban lugar como artista principal por prejuicios sobre mi discapacidad. Frente a eso decidi demostrar capacidad con hechos y cree una obra emblematica: Magical Mystery Fusca, un auto intervenido en mosaico. Esa obra marco un antes y un despues y abrio nuevas convocatorias.",
  },
  {
    title: "Trayectoria internacional",
    text:
      "A partir de ese proceso fui invitado a eventos en Honduras, Bolivia, Colombia, Uruguay, Estados Unidos, Peru, Espana y en distintas provincias de Argentina. Tambien comence a participar en exposiciones de mosaico de caballete, primero por seleccion y luego por invitacion.",
  },
  {
    title: "REMANIJA TOOLS e inclusion laboral",
    text:
      "Con esa experiencia nacio REMANIJA TOOLS: una herramienta adaptada para trabajar mosaico con mayor autonomia. El objetivo no es solo facilitar mi oficio, sino mostrar que otras personas con discapacidad tambien pueden desarrollarse en el arte y en cualquier trabajo. Creo que la verdadera inclusion se logra con accesibilidad real en el mundo laboral.",
  },
];

export default function ConoceAIvanPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground pt-16 pb-20 overflow-hidden">
      <MosaicBackground fixed fullCoverage cols={22} rows={16} />
      <div className="fixed inset-0 pointer-events-none bg-background/70" />

      <section className="relative py-14 sm:py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <Heart size={11} className="text-saturn" /> Conoce a Ivan
          </div>
          <h1 className="font-bold leading-tight tracking-tight" style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}>
            La historia completa de <span className="shimmer-text">Ivan A. TERYDA</span>
          </h1>
          <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={13} /> Mar del Plata, Buenos Aires, Argentina
          </p>
          <p className="mx-auto max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            Mosaiquista, muralista y tecnico superior en mosaico artistico. Artista con discapacidad motora,
            dedicado a transformar barreras en procesos creativos y oportunidades reales de inclusion.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/sobre-nosotros"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground/75 hover:bg-secondary hover:text-foreground transition-colors"
            >
              <ArrowLeft size={14} /> Volver
            </Link>
            <Link
              href="/catalogo/herramientas-discapacidad"
              className="inline-flex items-center gap-2 rounded-full bg-saturn px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5A94FF] transition-colors"
            >
              Ver proyecto REMANIJA TOOLS <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 space-y-5">
        {JOURNEY.map((item, i) => (
          <article key={item.title} className="rounded-2xl border border-border bg-card/85 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground/70">
              <Sparkles size={11} className="text-saturn" /> Capitulo {i + 1}
            </div>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-foreground">{item.title}</h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">{item.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
