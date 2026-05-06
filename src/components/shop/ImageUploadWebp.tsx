"use client";

import { useRef, useState } from "react";

type ImageUploadWebpProps = {
  onReady: (file: File, preview: string) => void;
};

type DecodedImage = {
  width: number;
  height: number;
  draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
};

async function decodeImage(file: File): Promise<DecodedImage> {
  try {
    const imageBitmap = await createImageBitmap(file);
    return {
      width: imageBitmap.width,
      height: imageBitmap.height,
      draw: (ctx, width, height) => {
        ctx.drawImage(imageBitmap, 0, 0, width, height);
        imageBitmap.close();
      },
    };
  } catch {
    const objectUrl = URL.createObjectURL(file);
    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("No se pudo leer la imagen"));
        el.src = objectUrl;
      });

      return {
        width: image.naturalWidth,
        height: image.naturalHeight,
        draw: (ctx, width, height) => {
          ctx.drawImage(image, 0, 0, width, height);
        },
      };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }
}

async function compressToWebp(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) {
    throw new Error("El archivo no es una imagen");
  }

  const decoded = await decodeImage(file);

  const canvas = document.createElement("canvas");
  const maxWidth = 1600;
  const ratio = decoded.width > maxWidth ? maxWidth / decoded.width : 1;

  canvas.width = Math.max(1, Math.round(decoded.width * ratio));
  canvas.height = Math.max(1, Math.round(decoded.height * ratio));

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("No se pudo crear el contexto de canvas");
  }

  decoded.draw(ctx, canvas.width, canvas.height);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, "image/webp", 0.82);
  });

  if (!blob) {
    throw new Error("No se pudo convertir la imagen a webp");
  }

  const fileName = file.name.replace(/\.[^.]+$/, "") + ".webp";
  return new File([blob], fileName, { type: "image/webp" });
}

export function ImageUploadWebp({ onReady }: ImageUploadWebpProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("Seleccionar imagen");

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const original = event.target.files?.[0];
    if (!original) {
      return;
    }

    setStatus("Comprimiendo...");

    try {
      const webp = await compressToWebp(original);
      const preview = URL.createObjectURL(webp);
      onReady(webp, preview);
      const originalKb = Math.round(original.size / 1024);
      const webpKb = Math.round(webp.size / 1024);
      setStatus(`Listo: ${webp.name} (${originalKb}KB -> ${webpKb}KB)`);
    } catch {
      setStatus("Error al convertir imagen a WebP");
    }
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="rounded-xl border border-border bg-background px-4 py-2 text-sm hover:bg-secondary transition-colors"
      >
        {status}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif,image/gif,image/bmp,image/tiff"
        className="hidden"
        onChange={handleChange}
      />
      <p className="text-xs text-muted-foreground">Conversión automática obligatoria a .webp (ancho máximo 1600px)</p>
    </div>
  );
}
