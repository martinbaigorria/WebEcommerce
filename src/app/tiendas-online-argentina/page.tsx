import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SaturnoPixel | Tiendas Online en Argentina con Mercado Pago",
  description:
    "Creamos tiendas online en Argentina con catálogo, carrito, pagos y panel de administración. E-commerce pensado para vender todos los días.",
  alternates: {
    canonical: "https://saturnopixel.com/tiendas-online-argentina.html",
  },
  openGraph: {
    title: "SaturnoPixel | Tiendas Online en Argentina con Mercado Pago",
    description:
      "E-commerce a medida con foco en conversión, velocidad y escalabilidad.",
    url: "https://saturnopixel.com/tiendas-online-argentina.html",
    type: "website",
  },
};

export default function TiendasOnlineArgentinaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Desarrollo de Tiendas Online en Argentina",
    provider: {
      "@type": "Organization",
      name: "SaturnoPixel",
      url: "https://saturnopixel.com",
    },
    areaServed: "AR",
    serviceType: "Desarrollo de Tiendas Online",
    url: "https://saturnopixel.com/tiendas-online-argentina.html",
    description:
      "Creación de e-commerce con catálogo, pagos online y gestión de pedidos.",
  };

  return (
    <main className="min-h-screen bg-[#06080F] text-white px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto space-y-8">
        <p className="text-sm uppercase tracking-widest text-[#3D7EFF]">E-commerce</p>
        <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Tiendas online en Argentina para vender 24/7
        </h1>
        <p className="text-[#B9C3D9] text-lg leading-relaxed">
          Diseñamos y desarrollamos tiendas online con una experiencia de compra simple y rápida. Integramos pagos,
          logística y panel de administración para que puedas escalar sin depender de plataformas limitadas.
        </p>

        <section className="grid gap-4 md:grid-cols-2">
          {[
            "Integración con Mercado Pago y medios de pago",
            "Gestión de catálogo y stock",
            "Panel para pedidos y clientes",
            "Optimización SEO para categorías y productos",
            "Automatización de consultas comerciales",
            "Soporte para evolución del e-commerce",
          ].map((item) => (
            <div key={item} className="rounded-xl border border-[#1A2340] bg-[#0A0E1A] px-4 py-3 text-[#D2DBEE]">
              {item}
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20una%20tienda%20online%20para%20mi%20negocio."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full font-semibold bg-[#3D7EFF] text-white"
          >
            Solicitar propuesta
          </a>
          <a href="/" className="px-6 py-3 rounded-full font-medium border border-[#2A365C] text-[#C9D3EA]">
            Volver al inicio
          </a>
        </div>
      </div>
    </main>
  );
}
