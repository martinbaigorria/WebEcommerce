import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SaturnoPixel | Diseño Web, Tiendas Online y Sistemas a Medida — Argentina",
  description:
    "Agencia de diseño web y desarrollo de sistemas en Argentina. Webs profesionales, e-commerce con Mercado Pago y apps a medida que generan resultados reales. Consultá sin cargo.",
  keywords:
    "diseño web argentina, agencia web argentina, desarrollo web profesional, tienda online mercado pago, ecommerce argentina, sistemas a medida, SEO posicionamiento google, aplicaciones web, páginas web profesionales argentina",
  authors: [{ name: "SaturnoPixel" }],
  metadataBase: new URL("https://saturnopixel.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "SaturnoPixel | Diseño Web, Tiendas Online y Sistemas — Argentina",
    description:
      "Webs, tiendas online y sistemas a medida que hacen crecer tu negocio. SEO incluido. Resultados reales.",
    type: "website",
    locale: "es_AR",
    siteName: "SaturnoPixel",
    url: "https://saturnopixel.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaturnoPixel | Agencia Web Argentina",
    description:
      "Webs, tiendas online y sistemas a medida. SEO incluido. Resultados reales.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://saturnopixel.com/#business",
        name: "SaturnoPixel",
        description: "Agencia de diseño web, desarrollo de tiendas online y sistemas a medida en Argentina.",
        url: "https://saturnopixel.com",
        email: "saturnopixel@gmail.com",
        telephone: "+5491130716211",
        areaServed: "AR",
        priceRange: "$$$",
        sameAs: ["https://instagram.com/saturnopixel"],
        serviceType: ["Diseño Web", "Tiendas Online", "Sistemas a Medida", "SEO", "Aplicaciones Web"],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "¿Cuánto tarda una web?", acceptedAnswer: { "@type": "Answer", text: "Una landing page tarda entre 5 y 10 días. Un e-commerce completo entre 2 y 4 semanas." } },
          { "@type": "Question", name: "¿Cuánto cuesta una página web en Argentina?", acceptedAnswer: { "@type": "Answer", text: "Una landing page profesional parte desde $250 USD. Un e-commerce completo desde $550 USD. Aceptamos pagos en ARS al cambio del día." } },
          { "@type": "Question", name: "¿Hacen tiendas online con Mercado Pago?", acceptedAnswer: { "@type": "Answer", text: "Sí, integramos Mercado Pago, panel de administración propio y catálogo ilimitado sin comisiones extra." } },
        ],
      },
    ],
  };

  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${dmSans.variable}`}
    >
      <body className="antialiased noise-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
