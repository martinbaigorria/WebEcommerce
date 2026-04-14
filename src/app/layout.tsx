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
  title: "Diseño Web, Tiendas Online y SEO en Argentina | SaturnoPixel",
  description:
    "Creamos páginas web, e-commerce y sistemas a medida en Argentina. Diseño, desarrollo y SEO para conseguir más consultas y ventas.",
  keywords:
    "diseño web argentina, agencia web argentina, diseño web profesional, tienda online argentina, ecommerce con mercado pago, seo argentina, posicionamiento en google, desarrollo web a medida, sistemas para negocios",
  authors: [{ name: "SaturnoPixel", url: "https://saturnopixel.com" }],
  creator: "SaturnoPixel",
  publisher: "SaturnoPixel",
  metadataBase: new URL("https://saturnopixel.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Diseño Web, Tiendas Online y SEO en Argentina | SaturnoPixel",
    description:
      "Webs, tiendas online y sistemas a medida para conseguir más consultas y ventas.",
    type: "website",
    locale: "es_AR",
    siteName: "SaturnoPixel",
    url: "https://saturnopixel.com",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SaturnoPixel | Diseño Web y SEO en Argentina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SaturnoPixel | Diseño Web y SEO",
    description:
      "Webs, tiendas online y sistemas a medida para hacer crecer tu negocio.",
    images: ["/opengraph-image"],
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
        telephone: "+54 9 11 6014-8890",
        areaServed: "AR",
        priceRange: "$$$",
        sameAs: ["https://www.instagram.com/martindivv/"],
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
