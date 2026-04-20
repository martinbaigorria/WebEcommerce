import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SaturnoPixel",
    short_name: "SaturnoPixel",
    description:
      "Diseño web, e-commerce y SEO en Argentina para conseguir más consultas y ventas.",
    start_url: "/",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#3D7EFF",
    lang: "es-AR",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
