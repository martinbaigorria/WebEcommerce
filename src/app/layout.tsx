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
  title: "SaturnoPixel | Diseño Web, Tiendas Online y SEO en Argentina",
  description:
    "Creamos páginas web, e-commerce y sistemas a medida en Argentina. Diseño, desarrollo y SEO para conseguir más consultas y ventas.",
  keywords:
    "saturnopixel, saturno pixel, diseño web argentina, agencia web argentina, diseño web profesional, tienda online argentina, ecommerce con mercado pago, seo argentina, posicionamiento en google, desarrollo web a medida, sistemas para negocios",
  authors: [{ name: "SaturnoPixel", url: "https://saturnopixel.com" }],
  creator: "SaturnoPixel",
  publisher: "SaturnoPixel",
  metadataBase: new URL("https://saturnopixel.com"),
  alternates: {
    canonical: "https://saturnopixel.com",
    languages: {
      "es-AR": "https://saturnopixel.com",
      es: "https://saturnopixel.com",
    },
  },
  applicationName: "SaturnoPixel",
  category: "technology",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "SaturnoPixel | Diseño Web, Tiendas Online y SEO en Argentina",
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
    title: "SaturnoPixel | Diseño Web, Tiendas Online y SEO",
    description:
      "Webs, tiendas online y sistemas a medida para hacer crecer tu negocio.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const faqItems = [
    {
      question: "¿Cuánto tiempo tarda una web?",
      answer:
        "Una landing page tarda entre 5 y 10 días. Un e-commerce completo entre 2 y 4 semanas. Un sistema a medida varía según la complejidad.",
    },
    {
      question: "¿Qué necesito para empezar?",
      answer:
        "Solo una reunión para entender negocio, objetivos y cliente ideal. Con eso armamos una propuesta en 24 horas sin costo.",
    },
    {
      question: "¿Puedo pagar en pesos argentinos?",
      answer:
        "Sí. Los precios están en USD como referencia y aceptamos transferencias en ARS al cambio del día.",
    },
    {
      question: "¿El diseño es original o usan plantillas?",
      answer:
        "Todos los proyectos son diseño original y código limpio, adaptados al negocio de cada cliente.",
    },
    {
      question: "¿Qué pasa después de entregar el proyecto?",
      answer:
        "Incluimos soporte post-entrega según el plan y ofrecemos mantenimiento mensual para mejoras y actualizaciones.",
    },
    {
      question: "¿Trabajan con clientes de todo el país?",
      answer:
        "Sí, trabajamos de forma remota con clientes de toda Argentina y también del exterior.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://saturnopixel.com/#organization",
        name: "SaturnoPixel",
        alternateName: ["Saturno Pixel", "SaturnoPixel"],
        url: "https://saturnopixel.com",
        logo: "https://saturnopixel.com/icon.svg",
        email: "saturnopixel@gmail.com",
        telephone: "+54 9 11 6014-8890",
        sameAs: ["https://www.instagram.com/martindivv/"],
      },
      {
        "@type": "WebSite",
        "@id": "https://saturnopixel.com/#website",
        url: "https://saturnopixel.com",
        name: "SaturnoPixel",
        alternateName: "Saturno Pixel",
        inLanguage: "es-AR",
        publisher: { "@id": "https://saturnopixel.com/#organization" },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://saturnopixel.com/#service",
        name: "SaturnoPixel",
        description: "Agencia de diseño web, desarrollo de tiendas online y sistemas a medida en Argentina.",
        url: "https://saturnopixel.com",
        email: "saturnopixel@gmail.com",
        telephone: "+54 9 11 6014-8890",
        areaServed: "AR",
        priceRange: "$$$",
        sameAs: ["https://www.instagram.com/martindivv/"],
        serviceType: ["Diseño Web", "Tiendas Online", "Sistemas a Medida", "SEO", "Aplicaciones Web"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios de SaturnoPixel",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Diseño Web" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tiendas Online" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO y Posicionamiento" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sistemas a Medida" } },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://saturnopixel.com/#faq",
        mainEntity: faqItems.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <html lang="es-AR" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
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
