// Decorative mosaic tile grid — reveals with diagonal stagger, then lives continuously.
// Colors are deterministic (no Math.random) to avoid SSR hydration mismatch.

const COLS = 18;
const ROWS = 12;

const PALETTE = [
  "#C4A87A", // warm sand
  "#A8715A", // terracotta
  "#7B9BB8", // cobalt muted
  "#6B9E8C", // aqua teal
  "#D4C49A", // cream gold
  "#B8887A", // dusty rose
  "#8BA48A", // sage green
  "#C4A060", // gold ochre
  "#9AB2C8", // sky blue
  "#D8C6A8", // light sand
  "#B09870", // warm tan
  "#5A88A8", // deep aqua
  "#78A890", // mint
  "#CCA868", // amber gold
];

function getTileColor(row: number, col: number): string {
  return PALETTE[(row * 7 + col * 11 + (row % 3) * 3) % PALETTE.length];
}

interface MosaicBackgroundProps {
  /** Use fixed positioning so the mosaic covers the full viewport on scroll */
  fixed?: boolean;
  /** Hide the radial center-fade overlay (shows tiles edge-to-edge) */
  fullCoverage?: boolean;
  /** Override tile grid columns */
  cols?: number;
  /** Override tile grid rows */
  rows?: number;
}

export function MosaicBackground({
  fixed = false,
  fullCoverage = false,
  cols = COLS,
  rows = ROWS,
}: MosaicBackgroundProps) {
  const positionClass = fixed ? "fixed inset-0" : "absolute inset-0";

  return (
    <div
      className={`${positionClass} pointer-events-none overflow-hidden`}
      aria-hidden
    >
      {/* Hue-rotate on container gives a living "light-shifting" effect */}
      <div
        className="w-full h-full mosaic-living"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gap: "3px",
          padding: "3px",
        }}
      >
        {Array.from({ length: rows }, (_, row) =>
          Array.from({ length: cols }, (_, col) => {
            const i = row * cols + col;
            const revealDelay = ((row + col) / (rows + cols - 2)) * 1.4;
            return (
              <div
                key={i}
                className="mosaic-tile"
                style={{
                  backgroundColor: getTileColor(row, col),
                  animationDelay: `${revealDelay.toFixed(2)}s`,
                }}
              />
            );
          })
        )}
      </div>

      {/* Center + edge fades — keeps text area clean on all screen sizes */}
      {!fullCoverage && (
        <div
          className="absolute inset-0"
          style={{
            background: [
              // Strong center oval — main text sits here
              "radial-gradient(ellipse 72% 72% at 50% 45%, #F8F5EF 28%, rgba(248,245,239,0.55) 55%, transparent 78%)",
              // Left / right edge bleed prevention
              "linear-gradient(to right, rgba(248,245,239,0.92) 0%, transparent 14%, transparent 86%, rgba(248,245,239,0.92) 100%)",
              // Top / bottom
              "linear-gradient(to bottom, rgba(248,245,239,0.6) 0%, transparent 12%, transparent 88%, rgba(248,245,239,0.6) 100%)",
            ].join(", "),
          }}
        />
      )}
    </div>
  );
}
