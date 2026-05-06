"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, SlidersHorizontal, Star, ArrowUpDown } from "lucide-react";
import type { Product, CatalogSection } from "@/data/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

// ─── Types ────────────────────────────────────────────────────────────────────

type FilterTab = "todos" | "destacados";
type SortOption = "default" | "price_asc" | "price_desc" | "name_asc";

const SORT_LABELS: Record<SortOption, string> = {
  default: "Relevancia",
  price_asc: "Precio: menor a mayor",
  price_desc: "Precio: mayor a menor",
  name_asc: "Nombre A–Z",
};

type Props = {
  section: CatalogSection;
  products: Product[];
  accent: string;
};

// ─── Debounce hook ────────────────────────────────────────────────────────────

function useDebounced<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function CatalogClient({ section, products, accent }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterTab>("todos");
  const [sort, setSort] = useState<SortOption>("default");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebounced(query);

  // Close sort dropdown on outside click
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const filtered = useMemo(() => {
    let result = products;

    if (filter === "destacados") {
      result = result.filter((p) => p.featured);
    }

    if (debouncedQuery.trim()) {
      const q = debouncedQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }

    switch (sort) {
      case "price_asc":
        result = [...result].sort((a, b) => a.priceArs - b.priceArs);
        break;
      case "price_desc":
        result = [...result].sort((a, b) => b.priceArs - a.priceArs);
        break;
      case "name_asc":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name, "es"));
        break;
    }

    return result;
  }, [products, filter, debouncedQuery, sort]);

  const hasFeatured = products.some((p) => p.featured);
  const isFiltered = debouncedQuery.trim() !== "" || filter !== "todos";

  function clearFilters() {
    setQuery("");
    setFilter("todos");
    setSort("default");
  }

  return (
    <div className="space-y-5">
      {/* ── Toolbar ── */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search input */}
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/40 pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Buscar en ${section.shortTitle.toLowerCase()}...`}
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-ring/50 focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
              aria-label="Limpiar búsqueda"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex rounded-xl border border-border bg-secondary/60 p-1 gap-1 shrink-0">
          {([
            { id: "todos" as FilterTab, label: "Todos", icon: SlidersHorizontal },
            ...(hasFeatured ? [{ id: "destacados" as FilterTab, label: "Destacados", icon: Star }] : []),
          ] as Array<{ id: FilterTab; label: string; icon: React.ElementType }>).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                filter === id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={12} />
              {label}
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <div className="relative shrink-0" ref={sortRef}>
          <button
            type="button"
            onClick={() => setSortOpen((v) => !v)}
            className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all ${
              sort !== "default"
                ? "border-ring/40 bg-secondary text-foreground"
                : "border-border bg-secondary/60 text-muted-foreground hover:text-foreground"
            }`}
          >
            <ArrowUpDown size={13} />
            <span className="hidden sm:inline">{SORT_LABELS[sort]}</span>
          </button>
          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 z-30 w-52 rounded-2xl border border-border bg-popover p-1.5 shadow-lg"
              >
                {(Object.entries(SORT_LABELS) as [SortOption, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => { setSort(key); setSortOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors ${
                      sort === key
                        ? "bg-secondary text-foreground font-medium"
                        : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Results info + clear ── */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground/60">
          {filtered.length === 0
            ? "Sin resultados"
            : `${filtered.length} producto${filtered.length !== 1 ? "s" : ""}${
                debouncedQuery.trim() ? ` para "${debouncedQuery.trim()}"` : ""
              }`}
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-medium transition-colors hover:opacity-80"
            style={{ color: accent }}
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* ── Product grid ── */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-border bg-secondary/30 py-14 text-center space-y-2"
        >
          <Search size={22} className="mx-auto text-muted-foreground/30" />
          <p className="text-sm text-muted-foreground/60">
            {debouncedQuery.trim()
              ? `Sin resultados para "${debouncedQuery.trim()}"`
              : "No hay productos en esta categoría aún."}
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: accent }}
            >
              Ver todos los productos
            </button>
          )}
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <ProductCard product={product} accent={accent} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
