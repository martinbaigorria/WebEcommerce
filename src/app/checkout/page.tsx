"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, Loader2, ShieldCheck, User, Mail, Phone, FileText } from "lucide-react";
import { useCart } from "@/components/shop/CartProvider";
import { MosaicBackground } from "@/components/shop/MosaicBackground";

function formatArs(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

type FormData = {
  name: string;
  email: string;
  phone: string;
  notes: string;
};

export default function CheckoutPage() {
  const router = useRouter();
  const { detailedItems, total, clearCart } = useCart();
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "", notes: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isEmpty = detailedItems.length === 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Nombre y email son obligatorios.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: detailedItems.map(({ product, quantity }) => ({
            id: product.id,
            title: product.name,
            unit_price: product.priceArs,
            quantity,
          })),
          customer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
          },
          notes: form.notes,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({})) as { error?: string };
        throw new Error(data.error ?? "Error al crear el pago");
      }

      const data = await res.json() as { checkoutUrl: string };
      clearCart();
      window.location.href = data.checkoutUrl;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "No se pudo conectar con Mercado Pago.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // Redirect to cart client-side only (avoids SSR location error)
  useEffect(() => {
    if (isEmpty) router.replace("/carrito");
  }, [isEmpty, router]);

  if (isEmpty) return null;

  return (
    <main className="relative min-h-screen bg-background text-foreground pt-16 overflow-hidden">
      <MosaicBackground fixed fullCoverage cols={22} rows={16} />
      <div className="fixed inset-0 pointer-events-none bg-background/70" />

      <div className="relative mx-auto max-w-5xl px-5 py-10">
        {/* Header */}
        <Link
          href="/carrito"
          className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft size={13} /> Volver al carrito
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
          <CreditCard size={22} className="text-saturn" />
          Finalizar compra
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Completá tus datos para continuar al pago seguro.</p>

        <div className="mt-8 grid md:grid-cols-[1fr_300px] gap-6">
          {/* ── Customer form ── */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="rounded-2xl border border-border bg-white/70 backdrop-blur-sm p-5 md:p-6 space-y-4">
              <h2 className="text-sm font-semibold text-foreground">Datos de contacto</h2>

              <div className="space-y-3">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                    <User size={11} /> Nombre y apellido *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre completo"
                    className="w-full rounded-xl border border-border bg-white/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-saturn/50 focus:outline-none focus:ring-1 focus:ring-saturn/30 transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                    <Mail size={11} /> Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className="w-full rounded-xl border border-border bg-white/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-saturn/50 focus:outline-none focus:ring-1 focus:ring-saturn/30 transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                    <Phone size={11} /> Teléfono
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+54 11 XXXX-XXXX"
                    className="w-full rounded-xl border border-border bg-white/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-saturn/50 focus:outline-none focus:ring-1 focus:ring-saturn/30 transition-colors"
                  />
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label htmlFor="notes" className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                    <FileText size={11} /> Notas adicionales
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Dirección de entrega, consultas, detalles del encargo..."
                    className="w-full rounded-xl border border-border bg-white/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-saturn/50 focus:outline-none focus:ring-1 focus:ring-saturn/30 transition-colors resize-none"
                  />
                </div>
              </div>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-600 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00a650] px-4 py-3.5 text-sm font-semibold text-white hover:bg-[#00bf5c] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <><Loader2 size={16} className="animate-spin" /> Procesando...</>
              ) : (
                <><CreditCard size={16} /> Pagar con Mercado Pago</>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
              <ShieldCheck size={12} />
              Pago 100% seguro a través de Mercado Pago
            </div>
          </form>

          {/* ── Order summary ── */}
          <aside>
            <div className="rounded-2xl border border-border bg-white/70 backdrop-blur-sm p-5 space-y-4 sticky top-20">
              <h2 className="text-sm font-semibold text-foreground">Tu pedido</h2>
              <div className="space-y-2">
                {detailedItems.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between text-xs">
                    <span className="text-muted-foreground truncate mr-2">
                      {product.name}
                      <span className="text-muted-foreground/60"> ×{quantity}</span>
                    </span>
                    <span className="text-foreground/75 shrink-0">{formatArs(product.priceArs * quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 flex justify-between items-baseline">
                <span className="text-xs text-muted-foreground">Total</span>
                <span className="font-bold text-lg text-saturn">{formatArs(total)}</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                El envío se coordina con el vendedor luego de confirmar el pago.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
