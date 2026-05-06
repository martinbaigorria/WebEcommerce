import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingCart, Truck, ShieldCheck, CreditCard, Zap } from "lucide-react";
import {
  getCatalogBySlug,
  type CatalogSlug,
  type Product,
} from "@/data/catalog";
import { ProductImageZoom } from "@/components/shop/ProductImageZoom";
import { getSupabaseAdmin } from "@/lib/supabase/client";

type ProductPageProps = {
  params: Promise<{ slug: string; productId: string }>;
};

type DbProductRow = {
  id: string;
  catalog_slug: string;
  name: string;
  description: string;
  price_ars: number;
  image_url: string;
  featured: boolean;
  payment_link?: string;
};

function mapDbProduct(row: DbProductRow): Product {
  return {
    id: row.id,
    catalogSlug: row.catalog_slug as CatalogSlug,
    name: row.name,
    description: row.description,
    priceArs: row.price_ars,
    image: row.image_url,
    featured: row.featured,
    paymentLink: row.payment_link,
  };
}

async function getProductFromDb(productId: string): Promise<Product | null> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .maybeSingle();

  if (error || !data) return null;
  return mapDbProduct(data as DbProductRow);
}

async function getSimilarFromDb(slug: CatalogSlug, productId: string): Promise<Product[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return [];

  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("catalog_slug", slug)
    .neq("id", productId)
    .order("created_at", { ascending: false })
    .limit(4);

  if (!data) return [];
  return (data as DbProductRow[]).map(mapDbProduct);
}

function formatArs(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug, productId } = await params;
  const section = getCatalogBySlug(slug);
  const product = await getProductFromDb(productId);

  if (!section || !product || product.catalogSlug !== section.slug) {
    return { title: "Producto no encontrado" };
  }

  return {
    title: `${product.name} | ${section.title}`,
    description: product.description,
    alternates: { canonical: `/catalogo/${slug}/${productId}` },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug, productId } = await params;
  const section = getCatalogBySlug(slug);
  const product = await getProductFromDb(productId);

  if (!section || !product || product.catalogSlug !== section.slug) {
    notFound();
  }

  const accentBySlug: Record<CatalogSlug, string> = {
    "herramientas-discapacidad": "#d97706",
    "arte-caballete-mosaico": "#0284c7",
    "obras-muralistas": "#16a34a",
  };

  const accent = accentBySlug[section.slug];
  const similarProducts = await getSimilarFromDb(section.slug, product.id);

  return (
    <main className="min-h-screen bg-background text-foreground pt-16 pb-20">
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="pt-10 pb-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground/50">
          <Link href="/" className="hover:text-muted-foreground transition-colors">Inicio</Link>
          <span>/</span>
          <Link href={`/catalogo/${section.slug}`} className="hover:text-muted-foreground transition-colors">
            Catálogo
          </Link>
          <span>/</span>
          <span className="text-muted-foreground">{product.name}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] items-start">
          <section className="space-y-4">
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <ProductImageZoom src={product.image} alt={product.name} />
            </div>
            <div className="rounded-xl border border-border bg-card/70 p-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Pieza de la línea {section.shortTitle.toLowerCase()}. Si querés una variación de tamaño, color o montaje,
                podés solicitar versión personalizada.
              </p>
            </div>
          </section>

          <aside className="rounded-2xl border border-border bg-card p-6 sm:p-7 space-y-5 sticky top-24">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground/70">{section.title}</p>
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">{product.name}</h1>
              {product.featured && (
                <span
                  className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide"
                  style={{ backgroundColor: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}
                >
                  Destacado
                </span>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground/70">Precio</p>
              <p className="text-3xl font-bold" style={{ color: accent }}>
                {formatArs(product.priceArs)}
              </p>
              <p className="text-xs text-muted-foreground/70">Hasta 6 cuotas sin interés según medio de pago</p>
            </div>

            <div className="rounded-xl border border-border bg-secondary/40 p-4">
              <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground/80">Descripción</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            <div className="grid gap-2 text-xs">
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 text-muted-foreground">
                <Truck size={14} /> Envío coordinado en todo el país
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 text-muted-foreground">
                <ShieldCheck size={14} /> Atención personalizada y seguimiento
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 text-muted-foreground">
                <CreditCard size={14} /> Transferencia, tarjeta y Mercado Pago
              </div>
            </div>

            <div className="grid gap-2">
              {product.paymentLink && (
                <Link
                  href={product.paymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: accent }}
                >
                  <Zap size={15} /> Comprar ahora
                </Link>
              )}
              <Link
                href="/carrito"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary/60 px-4 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                <ShoppingCart size={15} /> Ver carrito
              </Link>
            </div>

            <div className="pt-1">
              <Link
                href={`/catalogo/${section.slug}`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground/70 hover:text-foreground transition-colors"
              >
                <ArrowLeft size={14} /> Volver al catálogo
              </Link>
            </div>
          </aside>
        </div>

        {similarProducts.length > 0 && (
          <section className="mt-14 space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground/70">Recomendados</p>
                <h2 className="mt-1 text-xl sm:text-2xl font-bold text-foreground">Más artículos similares</h2>
                <p className="mt-1 text-sm text-muted-foreground">De la misma sección para seguir explorando.</p>
              </div>
              <Link
                href={`/catalogo/${section.slug}`}
                className="text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ color: accent }}
              >
                Ver todos
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {similarProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/catalogo/${section.slug}/${item.id}`}
                  className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-ring/40 transition-colors"
                >
                  <div className="relative aspect-square bg-secondary/20">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <p className="text-sm font-semibold leading-snug text-foreground line-clamp-2">{item.name}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
                    <p className="pt-1 text-base font-bold" style={{ color: accent }}>
                      {formatArs(item.priceArs)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
