import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import { CartProvider } from "@/components/shop/CartProvider";
import { ConditionalNavbar } from "@/components/shop/ConditionalNavbar";
import { SiteFooter } from "@/components/shop/SiteFooter";
import "./globals.css";

// ─── Fonts ─────────────────────────────────────────────────────────────────────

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

// ─── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Ivan | Arte, Inclusión y Murales — Buenos Aires",
  description:
    "Portfolio de Ivan: artista visual especializado en mosaico, caballete y muralismo. Herramientas para personas con discapacidad, arte original y proyectos murales en Buenos Aires.",
  keywords:
    "ivan artista, arte buenos aires, mosaico, muralismo, herramientas inclusivas, discapacidad, caballete, arte original, encargo mural",
  authors: [{ name: "Ivan" }],
  creator: "Ivan",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  alternates: {
    canonical: "/",
    languages: { "es-AR": "/", es: "/" },
  },
  openGraph: {
    title: "Ivan | Arte, Inclusión y Murales",
    description:
      "Portfolio artístico con catálogos de herramientas inclusivas, arte en caballete/mosaico y obras muralistas. Buenos Aires.",
    type: "website",
    locale: "es_AR",
    siteName: "Ivan Arte",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ivan | Arte, Inclusión y Murales",
    description: "Portfolio artístico y catálogos con envío. Buenos Aires.",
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

// ─── Structured data ───────────────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "/#artist",
      name: "Ivan",
      jobTitle: "Artista visual",
      description:
        "Artista visual especializado en mosaico, caballete y muralismo. Venta de herramientas para personas con discapacidad.",
      address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
    },
    {
      "@type": "Store",
      "@id": "/#store",
      name: "Ivan Arte",
      description: "Catálogos de arte, herramientas inclusivas y proyectos murales.",
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      areaServed: "AR",
      currenciesAccepted: "ARS",
      paymentAccepted: "Mercado Pago",
    },
  ],
};

// ─── Layout ────────────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="antialiased noise-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CartProvider>
          <ConditionalNavbar />
          {children}
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
