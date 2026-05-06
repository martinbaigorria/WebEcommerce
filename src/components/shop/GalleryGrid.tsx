"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import type { GalleryItem } from "@/data/catalog";

type Props = { items: GalleryItem[] };

export function GalleryGrid({ items }: Props) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <>
      {/* Grid — 2 cols on mobile, 3 on md+ */}
      <div className="columns-2 md:columns-3 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
        {items.map((item, i) => (
          <motion.button
            key={item.id}
            type="button"
            className={`group relative w-full rounded-xl sm:rounded-2xl overflow-hidden cursor-zoom-in break-inside-avoid block ${
              item.size === "tall"
                ? "h-52 sm:h-64 md:h-80"
                : item.size === "wide"
                ? "h-40 sm:h-48 md:h-56"
                : "h-36 sm:h-44 md:h-52"
            }`}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            onClick={() => setSelected(item)}
          >
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} style={{ opacity: 0.22 }} />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/16 transition-colors duration-300" />

            {/* Grid texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[14px_14px] sm:bg-size-[16px_16px]" />

            {/* Zoom icon — larger tap target on mobile */}
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 h-8 w-8 sm:h-7 sm:w-7 rounded-lg bg-black/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn size={13} className="text-white/80" />
            </div>

            {/* Caption */}
            <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4">
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-white/50 leading-none">
                {item.category}
              </span>
              <p className="text-xs sm:text-sm font-semibold leading-snug mt-0.5 text-white">
                {item.title}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

            {/* Card — full-width sheet on mobile, centered card on sm+ */}
            <motion.div
              className="relative z-10 w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden"
              initial={{ y: 60, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 60, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drag handle on mobile */}
              <div className="sm:hidden flex justify-center pt-3 pb-1 bg-[#0a0e1a]">
                <div className="h-1 w-10 rounded-full bg-white/20" />
              </div>

              {/* Image area */}
              <div className={`relative w-full bg-gradient-to-br ${selected.gradient} aspect-4/3`}>
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[20px_20px]" />
              </div>

              {/* Info */}
              <div className="bg-[#0a0e1a] border-t border-white/10 p-4 sm:p-5 space-y-1">
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                  {selected.category} · {selected.year}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-white">{selected.title}</h3>
                <p className="text-xs text-white/50">{selected.technique}</p>
              </div>

              {/* Safe area padding on mobile */}
              <div className="sm:hidden h-safe-bottom bg-[#0a0e1a]" style={{ paddingBottom: "env(safe-area-inset-bottom)" }} />

              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 h-9 w-9 sm:h-8 sm:w-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 flex items-center justify-center hover:bg-black/70 transition-colors"
                aria-label="Cerrar"
              >
                <X size={15} className="text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
