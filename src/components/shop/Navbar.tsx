"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Menu,
  X,
  Palette,
  Accessibility,
  Paintbrush,
  Building2,
  ChevronDown,
  User,
  Shield,
} from "lucide-react";
import { useCart } from "@/components/shop/CartProvider";

const ADMIN_UNLOCK_KEY = "ivan_admin_nav_unlock";

// ─── Catalog sub-menu items ───────────────────────────────────────────────────

const CATALOG_ITEMS = [
  {
    slug: "herramientas-discapacidad",
    label: "Herramientas",
    description: "Inclusión y autonomía",
    icon: Accessibility,
    accent: "#f59e0b",
  },
  {
    slug: "arte-caballete-mosaico",
    label: "Arte",
    description: "Mosaico y caballete",
    icon: Paintbrush,
    accent: "#0ea5e9",
  },
  {
    slug: "obras-muralistas",
    label: "Murales",
    description: "Proyectos y encargos",
    icon: Building2,
    accent: "#22c55e",
  },
] as const;

// ─── Nav items ────────────────────────────────────────────────────────────────

const STATIC_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Sobre nosotros", href: "/sobre-nosotros", icon: User },
] as const;

// ─── Component ────────────────────────────────────────────────────────────────

export function Navbar() {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const tapCountRef = useRef(0);
  const catalogRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const unlockAdminShortcut = () => {
    if (adminUnlocked) {
      return;
    }
    tapCountRef.current += 1;
    if (tapCountRef.current >= 5) {
      setAdminUnlocked(true);
      tapCountRef.current = 0;
      sessionStorage.setItem(ADMIN_UNLOCK_KEY, "1");
    }
  };

  // Scroll listener
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setAdminUnlocked(sessionStorage.getItem(ADMIN_UNLOCK_KEY) === "1");
  }, []);

  // Close on route change
  useEffect(() => {
    setMenuOpen(false);
    setCatalogOpen(false);
  }, [pathname]);

  // Close catalog dropdown on outside click
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (catalogRef.current && !catalogRef.current.contains(e.target as Node)) {
        setCatalogOpen(false);
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const isSolid = scrolled || menuOpen || catalogOpen;

  return (
    <>
      <motion.header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isSolid ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 transition-transform duration-200 group-hover:scale-105">
              <defs>
                <clipPath id="logo-clip">
                  <rect width="32" height="32" rx="8"/>
                </clipPath>
              </defs>
              <rect width="32" height="32" rx="8" fill="#EFE9DF"/>
              <g clipPath="url(#logo-clip)">
                <rect x="1" y="1" width="9" height="9" rx="1.5" fill="#C4A87A"/>
                <rect x="12" y="1" width="9" height="9" rx="1.5" fill="#3D7EFF"/>
                <rect x="23" y="1" width="9" height="9" rx="1.5" fill="#A8715A"/>
                <rect x="1" y="12" width="9" height="9" rx="1.5" fill="#7B9BB8"/>
                <rect x="12" y="12" width="9" height="9" rx="1.5" fill="#8BA48A"/>
                <rect x="23" y="12" width="9" height="9" rx="1.5" fill="#CCA868"/>
                <rect x="1" y="23" width="9" height="9" rx="1.5" fill="#78A890"/>
                <rect x="12" y="23" width="9" height="9" rx="1.5" fill="#B8887A"/>
                <rect x="23" y="23" width="9" height="9" rx="1.5" fill="#3D7EFF" fillOpacity="0.55"/>
              </g>
            </svg>
            <div className="flex flex-col leading-none">
              <span
                className="text-sm font-bold tracking-tight"
                role="button"
                tabIndex={0}
                aria-label="Desbloquear acceso admin"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  unlockAdminShortcut();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    unlockAdminShortcut();
                  }
                }}
              >
                Ivan
              </span>
              <span className="text-[10px] text-muted-foreground/60 tracking-wide">Arte &amp; Diseño</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {STATIC_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm rounded-lg transition-all duration-200 ${
                  pathname === link.href
                    ? "text-foreground bg-secondary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Catálogos dropdown */}
            <div className="relative" ref={catalogRef}>
              <button
                type="button"
                onClick={() => setCatalogOpen((v) => !v)}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm rounded-lg transition-all duration-200 ${
                  pathname.startsWith("/catalogo")
                    ? "text-foreground bg-secondary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                }`}
              >
                Catálogos
                <motion.span
                  animate={{ rotate: catalogOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={13} className="text-muted-foreground/60" />
                </motion.span>
              </button>

              <AnimatePresence>
                {catalogOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute left-0 top-full mt-2 z-50 w-64 rounded-2xl border border-border bg-popover/98 backdrop-blur-xl p-2 shadow-xl"
                  >
                    {CATALOG_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.slug}
                          href={`/catalogo/${item.slug}`}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all hover:bg-white/6 group"
                        >
                          <div
                            className="h-8 w-8 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                            style={{
                              backgroundColor: `${item.accent}15`,
                              border: `1px solid ${item.accent}25`,
                            }}
                          >
                            <Icon size={14} style={{ color: item.accent }} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground/85 group-hover:text-foreground transition-colors leading-none">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-muted-foreground/60 mt-0.5">{item.description}</p>
                          </div>
                        </Link>
                      );
                    })}
                    <div className="border-t border-border mt-1 pt-1">
                      <Link
                        href="/#secciones"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors"
                      >
                        Ver todos en el portfolio →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <AnimatePresence>
              {adminUnlocked && (
                <motion.div
                  initial={{ opacity: 0, x: 8, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href="/studio-admin-917"
                    className="relative flex items-center gap-2 rounded-xl border border-saturn/40 bg-saturn/10 px-3 py-2 text-sm font-medium text-saturn hover:bg-saturn/15 transition-all duration-200"
                  >
                    <Shield size={14} />
                    <span className="hidden sm:inline">Admin</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            <Link
              href="/carrito"
              aria-label={`Carrito (${count} productos)`}
              className="relative flex items-center gap-2 rounded-xl border border-border bg-secondary px-4 py-2 text-sm font-medium hover:bg-muted hover:border-border transition-all duration-200"
            >
              <ShoppingCart size={15} />
              <span className="hidden sm:inline text-muted-foreground">Carrito</span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute -top-1.5 -right-1.5 h-5 min-w-5 flex items-center justify-center rounded-full bg-saturn text-white text-[10px] font-bold px-1"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl border border-border bg-secondary hover:bg-muted transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  {menuOpen ? <X size={16} /> : <Menu size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="md:hidden border-t border-border overflow-hidden"
            >
              <nav className="px-5 py-4 space-y-1">
                {STATIC_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-3 py-2.5 text-sm rounded-lg transition-all ${
                      pathname === link.href
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Catalog section */}
                <div className="pt-2">
                  <p className="px-3 pb-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/50">
                    Catálogos
                  </p>
                  {CATALOG_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.slug}
                        href={`/catalogo/${item.slug}`}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/70 rounded-lg transition-all"
                      >
                        <Icon size={14} style={{ color: item.accent }} />
                        {item.label}
                        <span className="ml-auto text-[11px] text-muted-foreground/40">{item.description}</span>
                      </Link>
                    );
                  })}
                </div>

                {/* Cart */}
                <div className="pt-1 border-t border-border">
                  {adminUnlocked && (
                    <Link
                      href="/studio-admin-917"
                      className="mb-1 flex items-center gap-2 px-3 py-2.5 text-sm text-saturn hover:bg-saturn/10 rounded-lg transition-all"
                    >
                      <Shield size={14} />
                      Panel admin
                    </Link>
                  )}
                  <Link
                    href="/carrito"
                    className="flex items-center gap-2 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/70 rounded-lg transition-all"
                  >
                    <ShoppingCart size={14} />
                    Carrito
                    {count > 0 && (
                      <span className="ml-auto h-5 min-w-5 flex items-center justify-center rounded-full bg-saturn text-white text-[10px] font-bold px-1">
                        {count}
                      </span>
                    )}
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
