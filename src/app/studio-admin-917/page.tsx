"use client";

import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CATALOG_SECTIONS, type CatalogSlug } from "@/data/catalog";
import { getSupabaseClient } from "@/lib/supabase/client";
import { ImageUploadWebp } from "@/components/shop/ImageUploadWebp";
import {
  Lock,
  Eye,
  EyeOff,
  LayoutDashboard,
  ArrowRight,
  Home,
  Plus,
  Trash2,
  Star,
  Package,
  UploadCloud,
  Loader2,
  LogOut,
  BarChart3,
  ExternalLink,
  AlertTriangle,
  Link2,
  Pencil,
  Save,
  X,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type FormState = {
  name: string;
  description: string;
  priceArs: string;
  paymentLink: string;
  catalogSlug: CatalogSlug;
  featured: boolean;
};

type DbProduct = {
  id: string;
  name: string;
  description: string;
  price_ars: number;
  image_url: string;
  catalog_slug: string;
  featured: boolean;
  payment_link?: string;
};

type ProductFilters = {
  query: string;
  catalog: "all" | CatalogSlug;
  featured: "all" | "featured" | "not-featured";
  paymentLink: "all" | "valid" | "invalid";
  sort: "newest" | "oldest" | "price-asc" | "price-desc" | "name-asc";
};

type EditState = {
  id: string;
  name: string;
  description: string;
  priceArs: string;
  paymentLink: string;
  catalogSlug: CatalogSlug;
  featured: boolean;
};

type ToastItem = {
  id: number;
  kind: "success" | "error";
  message: string;
};

const INITIAL_FORM: FormState = {
  name: "",
  description: "",
  priceArs: "",
  paymentLink: "",
  catalogSlug: "herramientas-discapacidad",
  featured: true,
};

const SESSION_KEY = "ivan_admin_authed";
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? "admin2024";
const MERCADO_PAGO_HOSTS = ["mercadopago.com", "mercadopago.com.ar", "mpago.la"];
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const TOAST_MS = 3200;

type Tab = "summary" | "upload" | "products" | "analytics";

function isMercadoPagoLink(value: string) {
  try {
    const url = new URL(value);
    return MERCADO_PAGO_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`));
  } catch {
    return false;
  }
}

function formatArs(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function HiddenAdminPage() {
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<Tab>("summary");

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploading, setUploading] = useState(false);

  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [supabaseError, setSupabaseError] = useState("");
  const [filters, setFilters] = useState<ProductFilters>({
    query: "",
    catalog: "all",
    featured: "all",
    paymentLink: "all",
    sort: "newest",
  });
  const [editing, setEditing] = useState<EditState | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const supabase = useMemo(() => getSupabaseClient(), []);
  const productsWithPaymentLink = useMemo(
    () => products.filter((p) => Boolean(p.payment_link && isMercadoPagoLink(p.payment_link))),
    [products],
  );
  const productsWithoutPaymentLink = useMemo(
    () => products.filter((p) => !p.payment_link || !isMercadoPagoLink(p.payment_link)),
    [products],
  );
  const catalogAnalytics = useMemo(
    () =>
      CATALOG_SECTIONS.map((section) => {
        const catalogProducts = products.filter((p) => p.catalog_slug === section.slug);
        return {
          slug: section.slug,
          shortTitle: section.shortTitle,
          accent: section.accent,
          total: catalogProducts.length,
          featured: catalogProducts.filter((p) => p.featured).length,
          linked: catalogProducts.filter((p) => p.payment_link && isMercadoPagoLink(p.payment_link)).length,
        };
      }),
    [products],
  );
  const filteredProducts = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    const prepared = products.filter((product) => {
      if (query) {
        const haystack = `${product.name} ${product.description} ${product.catalog_slug}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (filters.catalog !== "all" && product.catalog_slug !== filters.catalog) {
        return false;
      }

      if (filters.featured === "featured" && !product.featured) return false;
      if (filters.featured === "not-featured" && product.featured) return false;

      const hasValidLink = Boolean(product.payment_link && isMercadoPagoLink(product.payment_link));
      if (filters.paymentLink === "valid" && !hasValidLink) return false;
      if (filters.paymentLink === "invalid" && hasValidLink) return false;

      return true;
    });

    prepared.sort((a, b) => {
      switch (filters.sort) {
        case "oldest":
          return a.id.localeCompare(b.id);
        case "price-asc":
          return a.price_ars - b.price_ars;
        case "price-desc":
          return b.price_ars - a.price_ars;
        case "name-asc":
          return a.name.localeCompare(b.name, "es", { sensitivity: "base" });
        case "newest":
        default:
          return b.id.localeCompare(a.id);
      }
    });

    return prepared;
  }, [products, filters]);
  const isCreatePaymentLinkValid = useMemo(() => {
    const link = form.paymentLink.trim();
    if (!link) return null;
    return isMercadoPagoLink(link);
  }, [form.paymentLink]);
  const isEditPaymentLinkValid = useMemo(() => {
    if (!editing) return null;
    const link = editing.paymentLink.trim();
    if (!link) return null;
    return isMercadoPagoLink(link);
  }, [editing]);

  function pushToast(kind: ToastItem["kind"], message: string) {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, kind, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, TOAST_MS);
  }

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === "1") setAuthed(true);
  }, []);

  useEffect(() => {
    if (authed) void loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [tab]);

  async function loadProducts() {
    if (!supabase) {
      setProducts([]);
      setSupabaseError("Supabase no está configurado o la URL no es válida en .env.local.");
      return;
    }

    setLoadingProducts(true);
    setSupabaseError("");

    try {
      const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });

      if (error) {
        const reason = error.message ?? "";
        if (/Failed to fetch|ERR_NAME_NOT_RESOLVED|fetch/i.test(reason)) {
          setSupabaseError(`No se pudo resolver el host de Supabase (${SUPABASE_URL}). Verificá NEXT_PUBLIC_SUPABASE_URL.`);
        } else {
          setSupabaseError("No se pudieron cargar productos desde Supabase.");
        }
        setProducts([]);
        return;
      }

      setProducts((data as DbProduct[]) ?? []);
    } catch {
      setProducts([]);
      setSupabaseError(`No se pudo conectar con Supabase (${SUPABASE_URL}). Revisá DNS o la URL del proyecto.`);
    } finally {
      setLoadingProducts(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
      setAuthError("");
    } else {
      setAuthError("Contraseña incorrecta.");
    }
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
    setPasswordInput("");
  }

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!imageFile) { setUploadStatus("Cargá una imagen en formato WebP"); return; }
    if (!form.paymentLink.trim()) { setUploadStatus("Cada producto necesita un link de pago de Mercado Pago"); return; }
    if (!isMercadoPagoLink(form.paymentLink.trim())) { setUploadStatus("El link de pago debe ser de Mercado Pago o mpago.la"); return; }

    setUploading(true);
    setUploadStatus("Subiendo producto...");
    try {
      const fd = new FormData();
      fd.append("image", imageFile);
      fd.append("name", form.name);
      fd.append("description", form.description);
      fd.append("price_ars", String(Number(form.priceArs)));
      fd.append("payment_link", form.paymentLink.trim());
      fd.append("catalog_slug", form.catalogSlug);
      fd.append("featured", String(form.featured));

      const res = await fetch("/api/admin/products", { method: "POST", body: fd });
      const body = await res.json() as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Error desconocido");

      setUploadStatus("✓ Producto cargado correctamente");
      setForm(INITIAL_FORM);
      setImageFile(null);
      setPreview("");
      pushToast("success", "Producto creado correctamente.");
      void loadProducts();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error desconocido";
      setUploadStatus(`Error: ${msg}`);
      pushToast("error", "No se pudo crear el producto.");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar este producto?")) return;

    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok) {
      const body = await res.json() as { error?: string };
      pushToast("error", `No se pudo eliminar: ${body.error ?? res.statusText}`);
      return;
    }

    setProducts((prev) => prev.filter((p) => p.id !== id));
    pushToast("success", "Producto eliminado.");
  }

  async function handleToggleFeatured(product: DbProduct) {
    const newVal = !product.featured;

    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(product.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: newVal }),
    });
    if (!res.ok) {
      pushToast("error", "No se pudo actualizar destacado.");
      return;
    }

    setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, featured: newVal } : p)));
    pushToast("success", newVal ? "Marcado como destacado." : "Quitado de destacados.");
  }

  function startEdit(product: DbProduct) {
    setTab("products");
    setEditing({
      id: product.id,
      name: product.name,
      description: product.description,
      priceArs: String(product.price_ars),
      paymentLink: product.payment_link ?? "",
      catalogSlug: product.catalog_slug as CatalogSlug,
      featured: product.featured,
    });
  }

  function resetEdit() {
    setEditing(null);
    setSavingEdit(false);
  }

  async function saveEdit() {
    if (!supabase || !editing) return;

    if (!editing.name.trim() || !editing.description.trim() || Number(editing.priceArs) <= 0) {
      pushToast("error", "Completá nombre, descripción y precio válido.");
      return;
    }

    if (editing.paymentLink.trim() && !isMercadoPagoLink(editing.paymentLink.trim())) {
      pushToast("error", "Si cargás link, debe ser de Mercado Pago o mpago.la.");
      return;
    }

    setSavingEdit(true);
    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(editing.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editing.name.trim(),
        description: editing.description.trim(),
        price_ars: Number(editing.priceArs),
        payment_link: editing.paymentLink.trim(),
        catalog_slug: editing.catalogSlug,
        featured: editing.featured,
      }),
    });

    if (!res.ok) {
      const body = await res.json() as { error?: string };
      setSavingEdit(false);
      pushToast("error", `No se pudo guardar: ${body.error ?? res.statusText}`);
      return;
    }

    setProducts((prev) =>
      prev.map((p) =>
        p.id === editing.id
          ? {
              ...p,
              name: editing.name.trim(),
              description: editing.description.trim(),
              price_ars: Number(editing.priceArs),
              payment_link: editing.paymentLink.trim() || undefined,
              catalog_slug: editing.catalogSlug,
              featured: editing.featured,
            }
          : p,
      ),
    );

    resetEdit();
    pushToast("success", "Producto actualizado correctamente.");
  }

  // ── Login screen ──────────────────────────────────────────────────────────

  if (!authed) {
    return (
      <main className="min-h-screen bg-[#0c1020] text-white flex items-center justify-center px-5 pt-16">
        <div className="w-full max-w-sm">
          <div className="rounded-3xl border border-white/10 bg-white/4 p-7 space-y-6 shadow-2xl">
            <div className="text-center space-y-1">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/6 border border-white/10">
                <Lock size={18} className="text-white/60" />
              </div>
              <h1 className="text-lg font-bold mt-3">Panel de administración</h1>
              <p className="text-xs text-white/40">Acceso restringido</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-3">
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={passwordInput}
                  onChange={(e) => { setPasswordInput(e.target.value); setAuthError(""); }}
                  placeholder="Contraseña"
                  autoFocus
                  className="w-full rounded-xl border border-white/12 bg-black/40 px-4 py-2.5 pr-10 text-sm placeholder:text-white/25 focus:border-saturn/50 focus:outline-none focus:ring-1 focus:ring-saturn/20 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                  tabIndex={-1}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {authError && <p className="text-xs text-red-400">{authError}</p>}
              <button
                type="submit"
                className="w-full rounded-xl bg-saturn py-2.5 text-sm font-semibold text-white hover:bg-[#5A94FF] transition-colors"
              >
                Ingresar
              </button>
            </form>

            <p className="text-[10px] text-white/20 text-center">
              Configurá la contraseña en <code className="font-mono">NEXT_PUBLIC_ADMIN_PASSWORD</code>
            </p>
          </div>
        </div>
      </main>
    );
  }

  // ── Admin dashboard ───────────────────────────────────────────────────────

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="fixed top-4 right-4 z-80 space-y-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`rounded-xl border px-3 py-2 text-sm shadow-lg backdrop-blur pointer-events-auto ${toast.kind === "success" ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-rose-300 bg-rose-50 text-rose-800"}`}
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div className="flex min-h-screen">

        {/* ── Sidebar ── */}
        <aside className="hidden md:flex flex-col w-64 shrink-0 border-r border-border bg-card/80 backdrop-blur sticky top-0 h-screen overflow-y-auto">
          {/* Logo */}
          <div className="flex items-center gap-3 px-5 h-16 border-b border-border shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-saturn/15 text-saturn border border-saturn/30 shrink-0">
              <Package size={16} />
            </div>
            <div className="leading-tight min-w-0">
              <p className="text-sm font-semibold truncate">Ivan</p>
              <p className="text-[11px] text-muted-foreground">Administrador</p>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {[
              { id: "summary" as Tab, label: "Resumen", icon: LayoutDashboard },
              { id: "analytics" as Tab, label: "Analíticas", icon: BarChart3 },
              { id: "upload" as Tab, label: "Cargar producto", icon: UploadCloud },
              { id: "products" as Tab, label: "Productos", icon: Package },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                  tab === id
                    ? "bg-primary/10 text-primary font-semibold border border-primary/30"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Icon size={15} className="shrink-0" /> {label}
              </button>
            ))}
          </nav>

          {/* Bottom actions */}
          <div className="p-3 space-y-2 border-t border-border shrink-0">
            <Link
              href="/"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm text-primary hover:bg-primary/15 transition-colors"
            >
              <Home size={14} /> Volver al inicio
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <LogOut size={14} /> Salir
            </button>
          </div>
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0 overflow-x-hidden">
          {/* Mobile header */}
          <div className="md:hidden flex items-center justify-between px-5 h-16 border-b border-border bg-card/90 backdrop-blur sticky top-0 z-10">
            <p className="text-sm font-semibold">Admin · Ivan</p>
            <div className="flex gap-2">
              <Link href="/" className="px-3 py-1.5 rounded-lg text-xs bg-primary/10 text-primary border border-primary/30">
                Inicio
              </Link>
              <button onClick={handleLogout} className="px-3 py-1.5 rounded-lg text-xs border border-border text-muted-foreground">
                Salir
              </button>
            </div>
          </div>

          {/* Mobile tab bar */}
          <div className="md:hidden flex gap-1 px-4 py-3 border-b border-border bg-background overflow-x-auto">
            {[
              { id: "summary" as Tab, label: "Resumen", icon: LayoutDashboard },
              { id: "analytics" as Tab, label: "Analíticas", icon: BarChart3 },
              { id: "upload" as Tab, label: "Cargar", icon: UploadCloud },
              { id: "products" as Tab, label: "Productos", icon: Package },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-all shrink-0 ${
                  tab === id
                    ? "bg-primary/10 text-primary border border-primary/30 font-medium"
                    : "text-muted-foreground hover:text-foreground border border-transparent"
                }`}
              >
                <Icon size={12} /> {label}
              </button>
            ))}
          </div>

          <div className="px-5 md:px-8 py-7 space-y-6 max-w-7xl">
            {/* Page header */}
            <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Panel de administración</h1>
                <p className="mt-0.5 text-muted-foreground text-sm">Gestión de catálogos, productos y destacados</p>
              </div>
              <Link
                href="/"
                className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground hover:bg-secondary transition-colors"
              >
                <Home size={13} /> Ir al inicio
              </Link>
            </header>

            {supabaseError && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800 flex items-start gap-2">
                <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                <span>{supabaseError}</span>
              </div>
            )}

            {tab === "summary" && (
              <>
                {/* KPI cards */}
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                  {[
                    { label: "Productos totales", value: products.length, color: "#3D7EFF" },
                    { label: "Destacados", value: products.filter((p) => p.featured).length, color: "#f59e0b" },
                    { label: "Links MP activos", value: productsWithPaymentLink.length, color: "#22c55e" },
                    { label: "Catálogos", value: CATALOG_SECTIONS.length, color: "#a78bfa" },
                  ].map((card) => (
                    <article key={card.label} className="rounded-2xl border border-border bg-card p-4">
                      <div
                        className="h-8 w-8 rounded-full border"
                        style={{ backgroundColor: `${card.color}1e`, borderColor: `${card.color}38` }}
                      />
                      <p className="mt-3 text-3xl font-bold">{card.value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{card.label}</p>
                    </article>
                  ))}
                </div>

                {/* Quick actions */}
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                  {[
                    { title: "Cargar producto", subtitle: "Alta rápida", onClick: () => setTab("upload"), color: "#3D7EFF" },
                    { title: "Ver productos", subtitle: "Gestión completa", onClick: () => setTab("products"), color: "#a78bfa" },
                    { title: "Analíticas", subtitle: "Cobertura", onClick: () => setTab("analytics"), color: "#f59e0b" },
                    { title: "Actualizar", subtitle: "Refrescar listado", onClick: () => void loadProducts(), color: "#22c55e" },
                  ].map((q) => (
                    <button
                      key={q.title}
                      type="button"
                      onClick={q.onClick}
                      className="rounded-2xl border border-border bg-card p-4 text-left hover:bg-secondary transition-colors"
                    >
                      <p className="text-base font-semibold" style={{ color: q.color }}>{q.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{q.subtitle}</p>
                      <p className="mt-2 text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                        Abrir <ArrowRight size={11} />
                      </p>
                    </button>
                  ))}
                </div>

                {/* Warning */}
                {productsWithoutPaymentLink.length > 0 && (
                  <div className="rounded-xl border border-amber-400/40 bg-amber-50 px-4 py-3 text-sm text-amber-800 flex items-center gap-2">
                    <AlertTriangle size={15} className="shrink-0" />
                    {productsWithoutPaymentLink.length} producto(s) sin link válido de Mercado Pago.
                  </div>
                )}

                <div className="rounded-2xl border border-border bg-card p-5 md:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-semibold">Productos recientes</h2>
                    <button type="button" onClick={() => setTab("products")} className="text-sm text-primary hover:opacity-80">
                      Ver todos →
                    </button>
                  </div>
                  {products.length === 0 ? (
                    <p className="text-sm text-muted-foreground mt-6">Todavía no hay productos cargados.</p>
                  ) : (
                    <div className="mt-4 space-y-2">
                      {products.slice(0, 5).map((product) => (
                        <div key={product.id} className="rounded-xl border border-border bg-background p-3 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{product.name}</p>
                            <p className="text-xs text-muted-foreground truncate">
                              {CATALOG_SECTIONS.find((s) => s.slug === product.catalog_slug)?.shortTitle ?? product.catalog_slug}
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-primary whitespace-nowrap">
                            {formatArs(product.price_ars)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ── Tab: Upload ── */}
            {tab === "upload" && (
              <div className="rounded-2xl border border-border bg-card p-5 md:p-7">
                <h2 className="text-sm font-semibold text-muted-foreground mb-5 flex items-center gap-2">
                  <Plus size={14} /> Nuevo producto
                </h2>
                <form onSubmit={handleUpload} className="space-y-4">
                  <input
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    required
                    placeholder="Nombre del producto"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                  />
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    required
                    placeholder="Descripción"
                    rows={3}
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none resize-none"
                  />
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      value={form.priceArs}
                      onChange={(e) => setForm((p) => ({ ...p, priceArs: e.target.value }))}
                      required
                      type="number"
                      min={1}
                      placeholder="Precio en ARS"
                      className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none"
                    />
                    <select
                      value={form.catalogSlug}
                      onChange={(e) => setForm((p) => ({ ...p, catalogSlug: e.target.value as CatalogSlug }))}
                      className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary/40 focus:outline-none"
                    >
                      {CATALOG_SECTIONS.map((s) => (
                        <option key={s.slug} value={s.slug}>{s.shortTitle}</option>
                      ))}
                    </select>
                  </div>
                  <input
                    value={form.paymentLink}
                    onChange={(e) => setForm((p) => ({ ...p, paymentLink: e.target.value }))}
                    required
                    placeholder="Link de pago Mercado Pago (obligatorio)"
                    className={`w-full rounded-xl border bg-background px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none ${isCreatePaymentLinkValid === false ? "border-rose-300" : "border-border"}`}
                  />
                  {isCreatePaymentLinkValid === false ? (
                    <p className="text-xs text-rose-700">El link no parece ser de Mercado Pago (mercadopago.com o mpago.la).</p>
                  ) : (
                    <p className="text-xs text-muted-foreground">Acepta links de Mercado Pago y mpago.la.</p>
                  )}
                  <label className="inline-flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                      className="rounded border-border accent-saturn"
                    />
                    Destacar en homepage
                  </label>

                  <ImageUploadWebp
                    onReady={(file, objectUrl) => { setImageFile(file); setPreview(objectUrl); }}
                  />

                  {preview && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={preview} alt="Vista previa" className="rounded-xl border border-border max-h-48 object-cover" />
                  )}

                  <button
                    type="submit"
                    disabled={uploading}
                    className="inline-flex items-center gap-2 rounded-full bg-saturn px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#5A94FF] disabled:opacity-60 transition-colors"
                  >
                    {uploading ? <><Loader2 size={14} className="animate-spin" /> Subiendo...</> : <><UploadCloud size={14} /> Guardar producto</>}
                  </button>

                  {uploadStatus && (
                    <p className={`text-sm ${uploadStatus.startsWith("✓") ? "text-emerald-600" : "text-muted-foreground"}`}>
                      {uploadStatus}
                    </p>
                  )}
                </form>
              </div>
            )}

            {/* ── Tab: Products ── */}
            {tab === "products" && (
              <div className="rounded-2xl border border-border bg-card p-5 md:p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                    <Package size={14} /> Productos cargados
                  </h2>
                  <button
                    type="button"
                    onClick={() => void loadProducts()}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    Actualizar
                  </button>
                </div>

                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
                  <input
                    value={filters.query}
                    onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
                    placeholder="Buscar por nombre, descripción o catálogo"
                    className="xl:col-span-2 rounded-xl border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground"
                  />
                  <select
                    value={filters.catalog}
                    onChange={(e) => setFilters((prev) => ({ ...prev, catalog: e.target.value as ProductFilters["catalog"] }))}
                    className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
                  >
                    <option value="all">Todos los catálogos</option>
                    {CATALOG_SECTIONS.map((section) => (
                      <option key={section.slug} value={section.slug}>{section.shortTitle}</option>
                    ))}
                  </select>
                  <select
                    value={filters.featured}
                    onChange={(e) => setFilters((prev) => ({ ...prev, featured: e.target.value as ProductFilters["featured"] }))}
                    className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
                  >
                    <option value="all">Todos</option>
                    <option value="featured">Solo destacados</option>
                    <option value="not-featured">No destacados</option>
                  </select>
                  <select
                    value={filters.paymentLink}
                    onChange={(e) => setFilters((prev) => ({ ...prev, paymentLink: e.target.value as ProductFilters["paymentLink"] }))}
                    className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
                  >
                    <option value="all">Links MP: todos</option>
                    <option value="valid">Links MP válidos</option>
                    <option value="invalid">Links MP inválidos</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-muted-foreground">
                    Mostrando {filteredProducts.length} de {products.length} productos.
                  </p>
                  <select
                    value={filters.sort}
                    onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value as ProductFilters["sort"] }))}
                    className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
                  >
                    <option value="newest">Orden: más nuevos</option>
                    <option value="oldest">Orden: más viejos</option>
                    <option value="price-asc">Precio: menor a mayor</option>
                    <option value="price-desc">Precio: mayor a menor</option>
                    <option value="name-asc">Nombre: A-Z</option>
                  </select>
                </div>

                {!supabase && (
                  <p className="text-sm text-amber-800 rounded-xl border border-amber-400/40 bg-amber-50 px-4 py-3">
                    Supabase no está configurado. Agregá las variables en <code className="font-mono">.env.local</code>
                  </p>
                )}

                {loadingProducts ? (
                  <div className="flex items-center justify-center py-10">
                    <Loader2 size={20} className="animate-spin text-muted-foreground" />
                  </div>
                ) : supabaseError ? (
                  <p className="text-sm text-rose-800 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3">
                    {supabaseError}
                  </p>
                ) : filteredProducts.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">No hay productos cargados aún.</p>
                ) : (
                  <div className="space-y-2">
                    {filteredProducts.map((product) => (
                      <div key={product.id} className="space-y-2">
                        <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                          <div className="relative h-11 w-11 shrink-0 rounded-lg overflow-hidden bg-card border border-border">
                            {product.image_url ? (
                              <Image src={product.image_url} alt={product.name} fill sizes="44px" className="object-cover" />
                            ) : (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Package size={13} className="text-muted-foreground" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{product.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {formatArs(product.price_ars)} · {CATALOG_SECTIONS.find((s) => s.slug === product.catalog_slug)?.shortTitle ?? product.catalog_slug}
                            </p>
                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] mt-1 ${product.payment_link && isMercadoPagoLink(product.payment_link) ? "bg-emerald-500/12 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                              <Link2 size={9} /> {product.payment_link && isMercadoPagoLink(product.payment_link) ? "Link MP OK" : "Sin link MP"}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            {product.payment_link && isMercadoPagoLink(product.payment_link) && (
                              <Link href={product.payment_link} target="_blank" rel="noopener noreferrer"
                                className="p-1.5 rounded-lg text-primary hover:bg-primary/10 transition-colors" aria-label="Abrir link">
                                <ExternalLink size={13} />
                              </Link>
                            )}
                            <button type="button" onClick={() => startEdit(product)} aria-label="Editar"
                                className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                              <Pencil size={13} />
                            </button>
                            <button type="button" onClick={() => void handleToggleFeatured(product)} aria-label="Toggle destacado"
                                className={`p-1.5 rounded-lg transition-colors ${product.featured ? "text-amber-700 bg-amber-100" : "text-muted-foreground hover:text-foreground"}`}>
                              <Star size={13} />
                            </button>
                            <button type="button" onClick={() => void handleDelete(product.id)} aria-label="Eliminar"
                                className="p-1.5 rounded-lg text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                        {editing?.id === product.id && (
                          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 md:p-5 space-y-3">
                            <div className="flex items-center justify-between">
                              <h3 className="text-sm font-semibold text-primary">Editar producto</h3>
                              <button
                                type="button"
                                onClick={resetEdit}
                                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-background"
                                aria-label="Cerrar edición"
                              >
                                <X size={14} />
                              </button>
                            </div>

                            <div className="grid gap-3 md:grid-cols-2">
                              <input
                                value={editing.name}
                                onChange={(e) => setEditing((prev) => (prev ? { ...prev, name: e.target.value } : prev))}
                                placeholder="Nombre"
                                className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
                              />
                              <input
                                value={editing.priceArs}
                                type="number"
                                min={1}
                                onChange={(e) => setEditing((prev) => (prev ? { ...prev, priceArs: e.target.value } : prev))}
                                placeholder="Precio"
                                className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
                              />
                              <select
                                value={editing.catalogSlug}
                                onChange={(e) => setEditing((prev) => (prev ? { ...prev, catalogSlug: e.target.value as CatalogSlug } : prev))}
                                className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
                              >
                                {CATALOG_SECTIONS.map((section) => (
                                  <option key={section.slug} value={section.slug}>{section.shortTitle}</option>
                                ))}
                              </select>
                              <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                                <input
                                  type="checkbox"
                                  checked={editing.featured}
                                  onChange={(e) => setEditing((prev) => (prev ? { ...prev, featured: e.target.checked } : prev))}
                                  className="rounded border-border accent-saturn"
                                />
                                Producto destacado
                              </label>
                              <textarea
                                value={editing.description}
                                onChange={(e) => setEditing((prev) => (prev ? { ...prev, description: e.target.value } : prev))}
                                rows={3}
                                placeholder="Descripción"
                                className="md:col-span-2 rounded-xl border border-border bg-background px-3 py-2 text-sm resize-none"
                              />
                              <input
                                value={editing.paymentLink}
                                onChange={(e) => setEditing((prev) => (prev ? { ...prev, paymentLink: e.target.value } : prev))}
                                placeholder="Link Mercado Pago (opcional)"
                                className={`md:col-span-2 rounded-xl border bg-background px-3 py-2 text-sm ${isEditPaymentLinkValid === false ? "border-rose-300" : "border-border"}`}
                              />
                            </div>

                            {isEditPaymentLinkValid === false && (
                              <p className="text-xs text-rose-700">Si cargás link, debe pertenecer a mercadopago.com, mercadopago.com.ar o mpago.la.</p>
                            )}

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => void saveEdit()}
                                disabled={savingEdit}
                                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                              >
                                {savingEdit ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                                Guardar cambios
                              </button>
                              <button
                                type="button"
                                onClick={resetEdit}
                                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-muted-foreground hover:bg-secondary"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

              </div>
            )}

            {/* ── Tab: Analytics ── */}
            {tab === "analytics" && (
              <div className="rounded-2xl border border-border bg-card p-5 md:p-7 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">Analíticas</h2>
                    <p className="text-sm text-muted-foreground">Estado de catálogos, destacados y links de pago.</p>
                  </div>
                  <button type="button" onClick={() => void loadProducts()} className="text-sm text-primary hover:opacity-80">
                    Actualizar
                  </button>
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  {[
                    {
                      label: "Cobertura Mercado Pago",
                      value: `${products.length === 0 ? 0 : Math.round((productsWithPaymentLink.length / products.length) * 100)}%`,
                      sub: `${productsWithPaymentLink.length} de ${products.length} con link válido.`,
                    },
                    {
                      label: "Productos destacados",
                      value: products.filter((p) => p.featured).length,
                      sub: "Listos para la homepage.",
                    },
                    {
                      label: "Links faltantes",
                      value: productsWithoutPaymentLink.length,
                      sub: "Productos sin checkout directo.",
                    },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-border bg-background p-4">
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                      <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">{stat.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  {catalogAnalytics.map((catalog) => (
                    <article key={catalog.slug} className="rounded-xl border border-border bg-background p-4">
                      <p className="text-base font-semibold" style={{ color: catalog.accent }}>{catalog.shortTitle}</p>
                      <div className="mt-3 space-y-2 text-sm">
                        {[
                          { label: "Total", value: catalog.total },
                          { label: "Destacados", value: catalog.featured },
                          { label: "Con link MP", value: catalog.linked },
                        ].map((row) => (
                          <div key={row.label} className="flex items-center justify-between text-muted-foreground">
                            <span>{row.label}</span>
                            <strong className="text-foreground">{row.value}</strong>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <p className="text-[11px] text-muted-foreground pb-2">Panel oculto · /studio-admin-917</p>
          </div>
        </div>
      </div>
    </main>
  );
}
