import type { Metadata } from "next";
import { PortfolioHome } from "@/components/shop/PortfolioHome";
import { getSupabaseAdmin } from "@/lib/supabase/client";
import { type CatalogSlug, type Product } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Portfolio Ivan | Arte, Inclusion y Catalogos",
  description:
    "Portfolio de Ivan con secciones de herramientas inclusivas, arte en caballete/mosaico y obras muralistas.",
  alternates: {
    canonical: "https://saturnopixel.com",
  },
  openGraph: {
    title: "Portfolio Ivan | Arte e Inclusion",
    description:
      "Una experiencia portfolio con catalogos, productos destacados y flujo de compra.",
    url: "https://saturnopixel.com",
  },
};

export default async function Home() {
  const supabase = getSupabaseAdmin();
  const featuredBySlug: Partial<Record<CatalogSlug, Product[]>> = {};

  if (supabase) {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("featured", true)
      .order("created_at", { ascending: false });

    if (data) {
      for (const row of data as Array<{
        id: string; catalog_slug: string; name: string; description: string;
        price_ars: number; image_url: string; featured: boolean; payment_link?: string;
      }>) {
        const slug = row.catalog_slug as CatalogSlug;
        if (!featuredBySlug[slug]) featuredBySlug[slug] = [];
        featuredBySlug[slug]!.push({
          id: row.id,
          catalogSlug: slug,
          name: row.name,
          description: row.description,
          priceArs: row.price_ars,
          image: row.image_url,
          featured: row.featured,
          paymentLink: row.payment_link,
        });
      }
    }
  }

  return <PortfolioHome featuredBySlug={featuredBySlug} />;
}
