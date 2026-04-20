import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "SaturnoPixel | Diseño Web y SEO en Argentina";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #050816 0%, #0d1630 55%, #0f214b 100%)",
          color: "white",
          padding: "56px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 30,
            color: "#7AB8FF",
          }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 9999,
              background: "#3D7EFF",
              boxShadow: "0 0 40px rgba(61, 126, 255, 0.6)",
            }}
          />
          SaturnoPixel
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "900px" }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>
            Diseño web, e-commerce y SEO para vender más
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.35, color: "#C7D5F5" }}>
            Webs profesionales, tiendas online y sistemas a medida en Argentina.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#9BB9FF" }}>
          <div>saturnopixel.com</div>
          <div>Consulta sin cargo</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
