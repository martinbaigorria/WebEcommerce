"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Zap } from "lucide-react";
import type { Product } from "@/data/catalog";
import { useCart } from "@/components/shop/CartProvider";

type ProductCardProps = {
  product: Product;
  accent?: string;
};

function formatArs(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductCard({ product, accent = "#3D7EFF" }: ProductCardProps) {
  const { addToCart } = useCart();
  const detailHref = `/catalogo/${product.catalogSlug}/${product.id}`;
  const [expanded, setExpanded] = useState(false);
  const isLongDescription = product.description.length > 180;

  const isPlaceholder =
    product.image.startsWith("/") &&
    (product.image.endsWith(".svg") || product.image === "/file.svg" || product.image === "/globe.svg" ||
      product.image === "/window.svg" || product.image === "/next.svg" || product.image === "/vercel.svg");

  return (
    <motion.article
      className="group relative rounded-2xl border border-border bg-card overflow-hidden flex flex-col"
      style={{ boxShadow: `0 0 0 0 ${accent}00` }}
      whileHover={{
        y: -6,
        boxShadow: `0 20px 40px -12px ${accent}25`,
        borderColor: `${accent}35`,
      }}
      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Image area */}
      <div
        className="relative h-44 w-full overflow-hidden"
        style={{
          background: isPlaceholder
            ? `linear-gradient(135deg, ${accent}18 0%, ${accent}06 100%)`
            : undefined,
        }}
      >
        {isPlaceholder ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="h-16 w-16 rounded-2xl opacity-20 border-2"
              style={{ borderColor: accent, backgroundColor: `${accent}20` }}
            />
          </div>
        ) : (
          <Link href={detailHref} className="block h-full w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
        )}
        {product.featured && (
          <span
            className="absolute top-3 left-3 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
            style={{ backgroundColor: `${accent}22`, color: accent, border: `1px solid ${accent}35` }}
          >
            Destacado
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 space-y-2">
        <h3 className="font-semibold text-sm leading-snug text-foreground">
          <Link href={detailHref} className="hover:underline underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <div className="flex-1">
          <p
            className={`text-xs text-muted-foreground leading-relaxed ${expanded ? "" : "line-clamp-5"}`}
          >
            {product.description}
          </p>
          {isLongDescription && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-1 text-[11px] font-semibold text-foreground/70 hover:text-foreground transition-colors"
            >
              {expanded ? "Ver menos" : "Ver más"}
            </button>
          )}
        </div>

        <div className="pt-1">
          <p className="text-base font-bold" style={{ color: accent }}>
            {formatArs(product.priceArs)}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Link
            href={detailHref}
            className="inline-flex items-center justify-center rounded-xl px-3 py-2 text-xs font-semibold border border-border text-foreground/80 hover:text-foreground hover:bg-secondary transition-colors"
          >
            Ver detalle
          </Link>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: `${accent}12`, border: `1px solid ${accent}30`, color: accent }}
          >
            <ShoppingCart size={13} /> Agregar
          </button>
          {product.paymentLink && (
            <Link
              href={product.paymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-white transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: `${accent}`, color: "#fff" }}
            >
              <Zap size={13} /> Comprar
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
