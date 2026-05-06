"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

type ProductImageZoomProps = {
  src: string;
  alt: string;
};

export function ProductImageZoom({ src, alt }: ProductImageZoomProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative w-full aspect-square sm:aspect-4/5 bg-secondary/20"
        aria-label="Ampliar imagen del producto"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain"
        />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-border bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground/80 shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
          <ZoomIn size={12} /> Ampliar
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-120 bg-black/85 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 sm:right-6 sm:top-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white hover:bg-black/60 transition-colors"
            onClick={() => setOpen(false)}
            aria-label="Cerrar imagen ampliada"
          >
            <X size={18} />
          </button>

          <div className="relative mx-auto h-full w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
