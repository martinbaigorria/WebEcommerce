import type { Metadata } from "next";
import SaturnoPage from "@/components/SaturnoPage";

export const metadata: Metadata = {
  title: "SaturnoPixel | Diseño Web y SEO en Argentina para PyMEs",
  description:
    "Agencia de diseño web y posicionamiento SEO en Argentina. Creamos landing pages, tiendas online y sistemas para conseguir más consultas y ventas.",
  alternates: {
    canonical: "https://saturnopixel.com",
  },
  openGraph: {
    title: "SaturnoPixel | Diseño Web y SEO en Argentina para PyMEs",
    description:
      "Landing pages, e-commerce y SEO para negocios en crecimiento. Estrategia, desarrollo y soporte en un solo equipo.",
    url: "https://saturnopixel.com",
  },
};

export default function Home() {
  return <SaturnoPage />;
}
