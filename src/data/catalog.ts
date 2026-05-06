// ─── Catalog slugs ────────────────────────────────────────────────────────────

export type CatalogSlug =
  | "herramientas-discapacidad"
  | "arte-caballete-mosaico"
  | "obras-muralistas";

// ─── Catalog section ─────────────────────────────────────────────────────────

export type CatalogSection = {
  slug: CatalogSlug;
  title: string;
  shortTitle: string;
  summary: string;
  about: string;
  aboutExtended: string;
  heroImage: string;
  accent: string;
};

// ─── Product ─────────────────────────────────────────────────────────────────

export type Product = {
  id: string;
  catalogSlug: CatalogSlug;
  name: string;
  description: string;
  priceArs: number;
  image: string;
  featured: boolean;
  paymentLink?: string;
};

// ─── Artist timeline item ─────────────────────────────────────────────────────

export type TimelineItem = {
  id: string;
  period: string;
  title: string;
  description: string;
  accent: string;
};

// ─── Gallery item ────────────────────────────────────────────────────────────

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  technique: string;
  year: string;
  image: string;
  gradient: string;
  size?: "normal" | "wide" | "tall";
};

// ─── Data ─────────────────────────────────────────────────────────────────────

export const CATALOG_SECTIONS: CatalogSection[] = [
  {
    slug: "herramientas-discapacidad",
    title: "Herramientas para Personas con Discapacidad",
    shortTitle: "Inclusión y autonomía",
    summary:
      "Linea de herramientas adaptadas desde experiencia real para inclusion laboral y autonomia en el oficio del mosaico.",
    about:
      "Esta linea nace del proyecto REMANIJA TOOLS: una adaptacion para pinzas de mosaico desarrollada desde la experiencia directa de discapacidad motora y trabajo profesional en mosaico artistico.",
    aboutExtended:
      "REMANIJA TOOLS fue disenada y desarrollada por el Ing. Aeroespacial Ignacio TERYDA y el Artista Musivo Ivan A. TERYDA. La iniciativa surgio durante la Tecnicatura Superior en Mosaico Artistico de la Escuela Rogelio Yrurtia de Mar del Plata, ante la necesidad de adaptar tecnicas y herramientas para sostener la misma calidad de obra pese a limitaciones motoras. El desarrollo comenzo de forma artesanal, se perfecciono con la practica, fue presentado en el X Encuentro Internacional de Mosaico y luego avanzo a una etapa formal de estandarizacion e industrializacion, con diseno aprobado por la Secretaria de Industria y patentado en IMPI como Modelo y Diseno Industrial.",
    heroImage: "/globe.svg",
    accent: "#f59e0b",
  },
  {
    slug: "arte-caballete-mosaico",
    title: "Arte en Caballete y Mosaico",
    shortTitle: "Piezas con textura",
    summary:
      "Obras originales con técnica mixta, mosaico y composición de caballete para interiores y colecciones.",
    about:
      "Cada obra combina sensibilidad matérica, color y narrativa visual. Son piezas pensadas para espacios que buscan identidad.",
    aboutExtended:
      "El mosaico y la pintura en caballete son para mí formas de diálogo. Cada pieza es única e irrepetible: el vidrio roto que se convierte en luz, el trazo que encuentra su lugar en el lienzo. Esta línea reúne obras disponibles para adquirir y también acepta encargos personalizados. ¿Tenés un espacio particular, una paleta preferida, algo que querés contar en imágenes? Hablemos y lo creamos juntos.",
    heroImage: "/window.svg",
    accent: "#0ea5e9",
  },
  {
    slug: "obras-muralistas",
    title: "Arte y Obras Muralistas",
    shortTitle: "Murales con identidad",
    summary:
      "Diseño y ejecución de murales artísticos para fachadas, interiores comerciales y espacios culturales.",
    about:
      "Los murales son intervenciones de gran escala que transforman espacios y cuentan historias. Se trabaja por concepto, boceto y producción final.",
    aboutExtended:
      "Un mural no decora: habla. Cada intervención empieza con una conversación profunda sobre el lugar, la gente y la historia que ese espacio quiere contar. Trabajé en locales comerciales, escuelas, espacios culturales y fachadas barriales. El proceso incluye relevamiento del sitio, propuesta conceptual con boceto, aprobación del cliente y ejecución. El resultado es una obra que permanece y que la comunidad hace suya.",
    heroImage: "/next.svg",
    accent: "#22c55e",
  },
];

export const PRODUCTS: Product[] = [];

export const ARTIST_PROFILE = {
  name: "Ivan A. TERYDA",
  role: "Mosaiquista, muralista y tecnico superior en mosaico artistico",
  location: "Mar del Plata, Buenos Aires, Argentina",
  statement:
    "Mi trabajo une mosaico artistico, muralismo e inclusion laboral, demostrando que adaptar el oficio tambien es una forma de crear arte.",
  bio: "Soy Ivan A. TERYDA, mosaiquista y muralista, tecnico superior en mosaico artistico egresado de la Escuela de Ceramica Rogelio Yrurtia de Mar del Plata. Convivo con Paralisis Cerebral y afeccion motora desde nacimiento, y el arte fue mi camino de autonomia, salud y crecimiento. Me forme adaptando tecnicas y herramientas a mis necesidades motoras, y ese recorrido me llevo a proyectos como Magical Mystery Fusca y REMANIJA TOOLS. Hoy mi trabajo une arte e inclusion para demostrar que la verdadera accesibilidad tambien debe ser laboral.",
};

// ─── Artist timeline ──────────────────────────────────────────────────────────

export const ARTIST_TIMELINE: TimelineItem[] = [
  {
    id: "t1",
    period: "Los primeros años",
    title: "Descubriendo el color",
    description:
      "Crecí en un barrio humilde de Buenos Aires. Desde chico me perdía en los colores: manchas en paredes, el grafiti del vecino, la luz que cambiaba las cosas. No teníamos mucho, pero había creatividad por todos lados. Dibujaba en cualquier papel que encontraba.",
    accent: "#3D7EFF",
  },
  {
    id: "t2",
    period: "La adolescencia",
    title: "Arte como refugio y herramienta",
    description:
      "Los años difíciles me enseñaron que crear era una forma de no rendirse. Empecé a trabajar con materiales reciclados, a aprender técnica por mi cuenta y con talleres barriales. El arte me dio un lugar cuando muchas puertas estaban cerradas.",
    accent: "#f59e0b",
  },
  {
    id: "t3",
    period: "El encuentro con la inclusión",
    title: "Arte que acompaña vidas",
    description:
      "Empecé a trabajar como asistente en talleres con personas con discapacidad. Ver cómo el arte y las herramientas adecuadas cambian la vida de alguien fue un punto de quiebre. Empecé a seleccionar y adaptar productos que realmente funcionaban. No como caridad: como reconocimiento de que todos merecemos autonomía.",
    accent: "#22c55e",
  },
  {
    id: "t4",
    period: "El mosaico y el caballete",
    title: "Encontrando el lenguaje propio",
    description:
      "Me formé en técnicas de mosaico y pintura en caballete. Descubrí que trabajar con fragmentos —vidrios rotos, piezas sueltas— era una metáfora perfecta de lo que vivía y lo que quería contar. Cada obra es una recomposición. Nada se tira, todo tiene lugar.",
    accent: "#0ea5e9",
  },
  {
    id: "t5",
    period: "Los murales",
    title: "Transformar espacios colectivos",
    description:
      "Mi primer mural lo hice sin que nadie me lo pidiera. Una pared gris en mi barrio. La gente se detuvo a mirar y eso me cambió todo. Desde entonces fui creciendo: locales, escuelas, espacios culturales. Un mural no decora: le devuelve dignidad a un lugar y a las personas que lo habitan.",
    accent: "#a855f7",
  },
  {
    id: "t6",
    period: "Hoy",
    title: "Un portfolio que es también un proyecto de vida",
    description:
      "Hoy junto todo lo que aprendí en este espacio: arte que se puede comprar y también arte que transforma. Herramientas que dan autonomía. Murales que cuentan historias verdaderas. Sigo aprendiendo, sigo creciendo. Y sigo creyendo que el arte bien hecho puede cambiar algo en el mundo.",
    accent: "#3D7EFF",
  },
];

// ─── Gallery items ────────────────────────────────────────────────────────────

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Alicia",
    category: "Mosaico",
    technique: "Azulejos, reloj, naipes y alambre",
    year: "2025",
    image: "/mosaico/alicia.webp",
    gradient: "from-violet-700 via-purple-800 to-indigo-950",
    size: "wide",
  },
  {
    id: "g2",
    title: "Proyecto Auto",
    category: "Mosaico",
    technique: "Mosaico artístico sobre superficie intervenida",
    year: "2025",
    image: "/mosaico/auto.webp",
    gradient: "from-emerald-600 via-teal-700 to-cyan-950",
    size: "tall",
  },
  {
    id: "g3",
    title: "Cóndor",
    category: "Mosaico",
    technique: "Mosaico figurativo",
    year: "2025",
    image: "/mosaico/condor.webp",
    gradient: "from-amber-600 via-orange-700 to-red-950",
  },
  {
    id: "g4",
    title: "Surcos imperfectos",
    category: "Mosaico",
    technique: "Obra presentada en MAM, Muestra de Arte Musivo",
    year: "2025",
    image: "/mosaico/disco.webp",
    gradient: "from-sky-600 via-blue-700 to-indigo-950",
  },
  {
    id: "g5",
    title: "El mundo gira al revés",
    category: "Mosaico",
    technique: "Obra presentada en Noche de los Museos 2025",
    year: "2025",
    image: "/mosaico/mundo.webp",
    gradient: "from-rose-600 via-pink-700 to-fuchsia-950",
    size: "wide",
  },
  {
    id: "g6",
    title: "REMANIJA TOOLS · Antes",
    category: "Herramientas",
    technique: "Etapa previa del adaptador",
    year: "Proceso",
    image: "/remanija/remanija-antes.webp",
    gradient: "from-yellow-600 via-amber-700 to-orange-950",
  },
  {
    id: "g7",
    title: "REMANIJA TOOLS · Después 01",
    category: "Herramientas",
    technique: "Modelo funcional para mosaico",
    year: "Proceso",
    image: "/remanija/remanija-despues-01.webp",
    gradient: "from-cyan-600 via-teal-700 to-emerald-950",
    size: "tall",
  },
  {
    id: "g8",
    title: "REMANIJA TOOLS · Después 02",
    category: "Herramientas",
    technique: "Detalle del sistema adaptado",
    year: "Proceso",
    image: "/remanija/remanija-despues-02.webp",
    gradient: "from-indigo-600 via-violet-700 to-purple-950",
  },
];

// ─── Helper functions ─────────────────────────────────────────────────────────

export function getCatalogBySlug(slug: string): CatalogSection | undefined {
  return CATALOG_SECTIONS.find((s) => s.slug === slug);
}

export function getProductsByCatalog(slug: CatalogSlug): Product[] {
  return PRODUCTS.filter((p) => p.catalogSlug === slug);
}

export function getProductById(productId: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === productId);
}

export function getFeaturedByCatalog(slug: CatalogSlug, limit = 3): Product[] {
  return PRODUCTS.filter((p) => p.catalogSlug === slug && p.featured).slice(0, limit);
}
