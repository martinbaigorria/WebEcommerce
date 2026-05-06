import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Accessibility,
  Paintbrush,
  Building2,
  ShoppingBag,
  Info,
} from "lucide-react";
import {
  CATALOG_SECTIONS,
  getCatalogBySlug,
  type CatalogSlug,
  type Product,
} from "@/data/catalog";
import { CatalogClient } from "@/components/shop/CatalogClient";
import { getSupabaseAdmin } from "@/lib/supabase/client";

async function fetchProductsBySlug(slug: string): Promise<Product[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return [];
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("catalog_slug", slug)
    .order("created_at", { ascending: false });
  if (!data) return [];
  return (data as Array<{
    id: string; catalog_slug: string; name: string; description: string;
    price_ars: number; image_url: string; featured: boolean; payment_link?: string;
  }>).map((r) => ({
    id: r.id,
    catalogSlug: r.catalog_slug as CatalogSlug,
    name: r.name,
    description: r.description,
    priceArs: r.price_ars,
    image: r.image_url,
    featured: r.featured,
    paymentLink: r.payment_link,
  }));
}

// ─── Section config ───────────────────────────────────────────────────────────

const SECTION_CONFIG: Record<
  CatalogSlug,
  { icon: React.ElementType; accent: string; bgAccent: string }
> = {
  "herramientas-discapacidad": {
    icon: Accessibility,
    accent: "#d97706",
    bgAccent: "rgba(217,119,6,0.07)",
  },
  "arte-caballete-mosaico": {
    icon: Paintbrush,
    accent: "#0284c7",
    bgAccent: "rgba(2,132,199,0.07)",
  },
  "obras-muralistas": {
    icon: Building2,
    accent: "#16a34a",
    bgAccent: "rgba(22,163,74,0.07)",
  },
};

// ─── Static params ────────────────────────────────────────────────────────────

type CatalogPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return CATALOG_SECTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: CatalogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const section = getCatalogBySlug(slug);
  if (!section) return { title: "Catálogo no encontrado" };
  return {
    title: `${section.title} | Ivan`,
    description: section.summary,
    alternates: { canonical: `/catalogo/${slug}` },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function CatalogPage({ params }: CatalogPageProps) {
  const { slug } = await params;
  const section = getCatalogBySlug(slug);
  if (!section) notFound();

  const products = await fetchProductsBySlug(section.slug);
  const cfg = SECTION_CONFIG[section.slug];
  const Icon = cfg.icon;

  return (
    <main className="min-h-screen text-foreground bg-background pt-16 pb-20">
      {/* Subtle accent top glow */}
      <div
        className="fixed inset-x-0 top-0 h-1 pointer-events-none z-40"
        style={{ background: `linear-gradient(to right, transparent, ${cfg.accent}80, transparent)` }}
      />

      <div className="relative mx-auto max-w-6xl px-5">

        {/* Breadcrumb */}
        <div className="pt-10 pb-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground/50">
          <Link href="/" className="hover:text-muted-foreground transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/#secciones" className="hover:text-muted-foreground transition-colors">Catálogos</Link>
          <span>/</span>
          <span className="text-muted-foreground">{section.shortTitle}</span>
        </div>

        {/* Page header */}
        <header className="max-w-2xl space-y-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium border"
            style={{
              backgroundColor: `${cfg.accent}10`,
              color: cfg.accent,
              borderColor: `${cfg.accent}28`,
            }}
          >
            <Icon size={12} /> Catálogo
          </span>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight text-foreground">{section.title}</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">{section.summary}</p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <span className="text-sm text-muted-foreground/60">
              <strong className="text-muted-foreground">{products.length}</strong>{" "}
              producto{products.length !== 1 ? "s" : ""}
            </span>
            <Link
              href="/carrito"
              className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-75"
              style={{ color: cfg.accent }}
            >
              <ShoppingBag size={13} /> Ver carrito
            </Link>
          </div>
        </header>

        {/* ── Sobre nosotros ── */}
        <section
          className="mt-8 rounded-2xl p-5 md:p-7 space-y-3"
          style={{
            backgroundColor: cfg.bgAccent,
            border: `1px solid ${cfg.accent}20`,
          }}
        >
          <div className="flex items-center gap-2">
            <Info size={14} style={{ color: cfg.accent }} />
            <h2
              className="text-[11px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: cfg.accent }}
            >
              Sobre nosotros
            </h2>
          </div>
          <div className="space-y-2.5">
            <p className="text-sm text-foreground/80 leading-relaxed font-medium">
              {section.about}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {section.aboutExtended}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/sobre-nosotros"
              className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-75"
              style={{ color: cfg.accent }}
            >
              Conocer más sobre Ivan →
            </Link>
            <a
              href="mailto:contacto@ivan.art"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            >
              Hacer una consulta →
            </a>
          </div>
        </section>

        {/* ── Products with search + filter ── */}
        <section className="mt-8">
          <CatalogClient
            section={section}
            products={products}
            accent={cfg.accent}
          />
        </section>

        {/* ── Footer CTA ── */}
        <div className="mt-12 rounded-[22px] border border-border bg-secondary/50 p-7 md:p-8 text-center">
          <p className="text-muted-foreground/60 text-sm">¿No encontrás lo que buscás?</p>
          <p className="mt-1 text-base font-semibold text-foreground">Consultá por encargos personalizados</p>
          <p className="mt-2 text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
            Podemos adaptar, conseguir o crear lo que necesitás. Escribinos con los detalles.
          </p>
          <a
            href="mailto:contacto@ivan.art"
            className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ backgroundColor: cfg.accent }}
          >
            Escribir consulta
          </a>
        </div>

        {/* Back link */}
        <div className="mt-8 flex justify-start">
          <Link
            href="/#secciones"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground/50 hover:text-muted-foreground transition-colors"
          >
            <ArrowLeft size={13} /> Volver al portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
