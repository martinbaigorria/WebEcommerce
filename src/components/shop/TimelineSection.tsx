"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { TimelineItem } from "@/data/catalog";

type Props = { items: TimelineItem[] };

export function TimelineSection({ items }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 md:gap-5 xl:gap-6">
      {items.map((item, i) => (
        <motion.li
          key={item.id}
          className="relative h-full"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
        >
          <div
            className="h-full rounded-[22px] border bg-card/95 backdrop-blur-sm p-5 md:p-6 shadow-[0_14px_45px_rgba(28,24,20,0.07)]"
            style={{ borderColor: `${item.accent}38` }}
          >
            <div className="flex items-start gap-4 md:gap-5">
              <div className="shrink-0">
                <div
                  className="h-10 min-w-10 rounded-xl border px-2 inline-flex items-center justify-center text-xs font-bold"
                  style={{
                    backgroundColor: `${item.accent}14`,
                    borderColor: `${item.accent}45`,
                    color: item.accent,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-2.5">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    color: item.accent,
                    backgroundColor: `${item.accent}14`,
                    border: `1px solid ${item.accent}2f`,
                  }}
                >
                  {item.period}
                </span>

                <h3 className="text-[clamp(1.35rem,2.3vw,1.75rem)] font-bold leading-tight text-foreground">
                  {item.title}
                </h3>

                <p
                  className="text-sm md:text-base text-muted-foreground leading-relaxed"
                  style={
                    expandedId === item.id
                      ? undefined
                      : {
                          display: "-webkit-box",
                          WebkitLineClamp: 6,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }
                  }
                >
                  {item.description}
                </p>

                <button
                  type="button"
                  onClick={() => setExpandedId((prev) => (prev === item.id ? null : item.id))}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-primary hover:opacity-80 transition-opacity"
                >
                  {expandedId === item.id ? "Ver menos" : "Leer mas"}
                </button>
              </div>
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
