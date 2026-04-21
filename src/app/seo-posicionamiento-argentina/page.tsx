import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SaturnoPixel | Posicionamiento SEO en Argentina para Negocios",
  description:
    "Servicio de posicionamiento SEO en Argentina. Mejoramos visibilidad en Google con estrategia técnica, contenidos y optimización on-page.",
  alternates: {
    canonical: "https://saturnopixel.com/seo-posicionamiento-argentina.html",
  },
  openGraph: {
    title: "SaturnoPixel | Posicionamiento SEO en Argentina para Negocios",
    description:
      "SEO técnico y de contenido para aumentar tráfico orgánico y consultas reales.",
    url: "https://saturnopixel.com/seo-posicionamiento-argentina.html",
    type: "website",
  },
};

export default function SeoPosicionamientoArgentinaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Posicionamiento SEO en Argentina",
    provider: {
      "@type": "Organization",
      name: "SaturnoPixel",
      url: "https://saturnopixel.com",
    },
    areaServed: "AR",
    serviceType: "SEO",
    url: "https://saturnopixel.com/seo-posicionamiento-argentina.html",
    description:
      "Optimización SEO para mejorar rankings y captar clientes desde Google.",
  };

  return (
    <main className="min-h-screen bg-[#06080F] text-white px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto space-y-8">
        <p className="text-sm uppercase tracking-widest text-saturn">SEO</p>
        <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Posicionamiento SEO en Argentina para aparecer y convertir
        </h1>
        <p className="text-[#B9C3D9] text-lg leading-relaxed">
          Trabajamos SEO técnico, arquitectura de contenidos y optimización de páginas para que tu negocio gane
          visibilidad sostenida en Google. El objetivo no es solo tráfico: son consultas comerciales calificadas.
        </p>

        <section className="grid gap-4 md:grid-cols-2">
          {[
            "Auditoría SEO técnica y priorización de mejoras",
            "Optimización de titles, metas, headings y enlazado",
            "Estrategia de keywords por intención de búsqueda",
            "Creación de landing pages SEO por servicio",
            "Monitoreo con Search Console y métricas de negocio",
            "Plan de contenidos para crecer mes a mes",
          ].map((item) => (
            <div key={item} className="rounded-xl border border-[#1A2340] bg-[#0A0E1A] px-4 py-3 text-[#D2DBEE]">
              {item}
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20mejorar%20el%20SEO%20de%20mi%20web."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full font-semibold bg-saturn text-white"
          >
            Pedir auditoría SEO
          </a>
          <Link href="/" className="px-6 py-3 rounded-full font-medium border border-[#2A365C] text-[#C9D3EA]">
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
