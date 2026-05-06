"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ArrowRight, PackageOpen } from "lucide-react";
import { useCart } from "@/components/shop/CartProvider";
import { MosaicBackground } from "@/components/shop/MosaicBackground";

function formatArs(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function CarritoPage() {
  const { detailedItems, total, addToCart, removeFromCart, clearCart } = useCart();
  const isEmpty = detailedItems.length === 0;

  return (
    <main className="relative min-h-screen bg-background text-foreground pt-16 overflow-hidden">
      <MosaicBackground fixed fullCoverage cols={22} rows={16} />
      <div className="fixed inset-0 pointer-events-none bg-background/70" />

      <div className="relative mx-auto max-w-5xl px-5 py-10">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mb-3"
            >
              <ArrowLeft size={13} /> Seguir comprando
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
              <ShoppingBag size={22} className="text-saturn" />
              Tu carrito
            </h1>
            {!isEmpty && (
              <p className="mt-1 text-sm text-muted-foreground">
                {detailedItems.reduce((s, i) => s + i.quantity, 0)} producto(s) seleccionado(s)
              </p>
            )}
          </div>
          {!isEmpty && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-red-500 transition-colors"
            >
              <Trash2 size={13} /> Vaciar
            </button>
          )}
        </div>

        {/* Empty state */}
        {isEmpty ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="h-16 w-16 rounded-2xl border border-border bg-secondary flex items-center justify-center mb-4">
              <PackageOpen size={24} className="text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground/70">El carrito está vacío</h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              Explorá los catálogos y agregá los productos que te interesen.
            </p>
            <Link
              href="/#secciones"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-saturn px-6 py-2.5 text-sm font-semibold text-white hover:bg-saturn-light transition-colors"
            >
              Ver catálogos <ArrowRight size={14} />
            </Link>
          </motion.div>
        ) : (
          <div className="mt-8 grid md:grid-cols-[1fr_320px] gap-6">
            {/* ── Product list ── */}
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {detailedItems.map(({ product, quantity }) => {
                  const isPlaceholder =
                    product.image.startsWith("/") && product.image.endsWith(".svg");

                  return (
                    <motion.article
                      key={product.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.22 }}
                      className="flex gap-4 rounded-2xl border border-border bg-white/70 backdrop-blur-sm p-4"
                    >
                      {/* Thumbnail */}
                      <div className="relative h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-secondary border border-border">
                        {isPlaceholder ? (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="h-6 w-6 rounded-lg bg-saturn/20 border border-saturn/30" />
                          </div>
                        ) : (
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold leading-snug truncate">{product.name}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{product.description}</p>
                        <p className="mt-1.5 text-sm font-bold text-saturn">
                          {formatArs(product.priceArs * quantity)}
                        </p>
                      </div>

                      {/* Qty controls */}
                      <div className="flex flex-col items-end justify-between gap-2 shrink-0">
                        <div className="flex items-center gap-2 rounded-xl border border-border bg-secondary px-2 py-1">
                          <button
                            type="button"
                            aria-label="Quitar uno"
                            onClick={() => removeFromCart(product.id)}
                            className="h-6 w-6 flex items-center justify-center rounded-lg hover:bg-red-100 hover:text-red-500 transition-colors text-muted-foreground"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-semibold min-w-5 text-center text-foreground">{quantity}</span>
                          <button
                            type="button"
                            aria-label="Agregar uno"
                            onClick={() => addToCart(product)}
                            className="h-6 w-6 flex items-center justify-center rounded-lg hover:bg-saturn/10 hover:text-saturn transition-colors text-muted-foreground"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground">{formatArs(product.priceArs)} c/u</p>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* ── Order summary ── */}
            <aside className="space-y-4">
              <div className="rounded-2xl border border-border bg-white/70 backdrop-blur-sm p-5 space-y-4 sticky top-20">
                <h2 className="font-semibold text-sm text-foreground">Resumen del pedido</h2>

                {/* Line items */}
                <div className="space-y-2">
                  {detailedItems.map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between text-xs text-muted-foreground">
                      <span className="truncate mr-2">{product.name} ×{quantity}</span>
                      <span className="shrink-0">{formatArs(product.priceArs * quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm text-muted-foreground">Subtotal</span>
                    <span className="font-bold text-lg text-saturn">{formatArs(total)}</span>
                  </div>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Envío y coordinación de entrega se acuerdan tras el pago.
                  </p>
                </div>

                <Link
                  href="/checkout"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00a650] px-4 py-3 text-sm font-semibold text-white hover:bg-[#00bf5c] transition-colors"
                >
                  Pagar con Mercado Pago <ArrowRight size={15} />
                </Link>

                <Link
                  href="/#secciones"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
                >
                  <ArrowLeft size={13} /> Seguir comprando
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
