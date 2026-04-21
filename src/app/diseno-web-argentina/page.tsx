import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SaturnoPixel | Diseño Web en Argentina para PyMEs",
  description:
    "Servicio de diseño web profesional en Argentina. Creamos sitios rápidos, modernos y orientados a generar consultas y ventas para tu negocio.",
  alternates: {
    canonical: "https://saturnopixel.com/diseno-web-argentina.html",
  },
  openGraph: {
    title: "SaturnoPixel | Diseño Web en Argentina para PyMEs",
    description:
      "Diseño web a medida con estrategia de conversión y SEO desde el inicio.",
    url: "https://saturnopixel.com/diseno-web-argentina.html",
    type: "website",
  },
};

export default function DisenoWebArgentinaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Diseño Web en Argentina",
    provider: {
      "@type": "Organization",
      name: "SaturnoPixel",
      url: "https://saturnopixel.com",
    },
    areaServed: "AR",
    serviceType: "Diseño Web",
    url: "https://saturnopixel.com/diseno-web-argentina.html",
    description:
      "Diseño de sitios web profesionales para empresas y PyMEs en Argentina.",
  };

  return (
    <main className="min-h-screen bg-[#06080F] text-white px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto space-y-8">
        <p className="text-sm uppercase tracking-widest text-[#3D7EFF]">Servicio</p>
        <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Diseño web en Argentina para negocios que quieren vender más
        </h1>
        <p className="text-[#B9C3D9] text-lg leading-relaxed">
          Diseñamos sitios rápidos, claros y pensados para convertir visitas en clientes. Cada proyecto se construye a medida,
          con foco en objetivos comerciales, experiencia de usuario y posicionamiento orgánico.
        </p>

        <section className="grid gap-4 md:grid-cols-2">
          {[
            "Diseño original adaptado a tu marca",
            "Sitio optimizado para celulares y desktop",
            "Carga rápida y estructura SEO-friendly",
            "Integración con WhatsApp y formularios",
            "Soporte post-lanzamiento",
            "Implementación con Next.js y buenas prácticas",
          ].map((item) => (
            <div key={item} className="rounded-xl border border-[#1A2340] bg-[#0A0E1A] px-4 py-3 text-[#D2DBEE]">
              {item}
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20cotizar%20dise%C3%B1o%20web."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full font-semibold bg-[#3D7EFF] text-white"
          >
            Pedir presupuesto
          </a>
          <a href="/" className="px-6 py-3 rounded-full font-medium border border-[#2A365C] text-[#C9D3EA]">
            Volver al inicio
          </a>
        </div>
      </div>
    </main>
  );
}
