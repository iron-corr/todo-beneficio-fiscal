"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { TaxBreak } from "@/data";
import { formatBRL, logScalePercent, SCALE_TICKS } from "@/lib/format";

interface LogScaleChartProps {
  matchingQuantified: TaxBreak[];
  totalQuantified: number;
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
}

const SVG_W = 1120;
const PAD_L = 16;
const PAD_R = 16;
const DOT_SIZE = 8;
const DOT_GAP = 10;
const BUCKET_PX = 11;

export function LogScaleChart({
  matchingQuantified,
  totalQuantified,
  selectedSlug,
  onSelect,
}: LogScaleChartProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const { dots, axisY, svgH } = useMemo(() => {
    const sorted = [...matchingQuantified].sort(
      (a, b) => (a.up_to ?? 0) - (b.up_to ?? 0)
    );
    const usableW = SVG_W - PAD_L - PAD_R;
    const cols = new Map<number, number>();
    let maxStack = 1;

    const placed = sorted.map((item) => {
      const pct = logScalePercent(item.up_to);
      const rawX = PAD_L + (pct / 100) * usableW;
      const bucket = Math.round(rawX / BUCKET_PX);
      const stackIdx = cols.get(bucket) ?? 0;
      cols.set(bucket, stackIdx + 1);
      if (stackIdx + 1 > maxStack) maxStack = stackIdx + 1;
      const x = Math.max(PAD_L + 4, Math.min(SVG_W - PAD_R - 4, bucket * BUCKET_PX));
      return { item, x, stackIdx, rawX };
    });

    const computedAxisY = Math.max(96, 26 + maxStack * DOT_GAP);
    const computedSvgH = computedAxisY + 30;
    const positioned = placed.map((p) => ({
      item: p.item,
      x: p.x,
      rawX: p.rawX,
      y: computedAxisY - 12 - p.stackIdx * DOT_GAP,
    }));

    return { dots: positioned, axisY: computedAxisY, svgH: computedSvgH };
  }, [matchingQuantified]);

  const activeSlug = hoveredSlug ?? selectedSlug ?? matchingQuantified[0]?.slug ?? null;
  const activeDot = dots.find((d) => d.item.slug === activeSlug) ?? dots[0] ?? null;

  const usableW = SVG_W - PAD_L - PAD_R;

  return (
    <section className="scale plate" aria-label="Escala logarítmica de economia anual">
      <div className="scale-hd">
        <span className="scale-title">
          Quanto cada benefício pode economizar por ano (na alíquota de referência)
        </span>
        <span className="scale-sub">
          {matchingQuantified.length} de {totalQuantified} com valor estimado correspondem
          aos seus filtros. Clique em um ponto para destacar.
        </span>
      </div>

      <div className="scale-readout">
        {activeDot ? (
          <>
            <div>
              <span className="pick-name">{activeDot.item.short_name}</span>
              <span className="pick-val">
                até {formatBRL(activeDot.item.up_to ?? 0)}/ano
              </span>
            </div>
            <Link
              href={`/beneficios/${activeDot.item.slug}`}
              className="pick-go"
            >
              Abrir ficha técnica →
            </Link>
          </>
        ) : (
          <span className="scale-sub">
            Nenhum benefício com valor numérico fixo para os filtros atuais.
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${SVG_W} ${svgH}`}
        className="scale-svg"
        role="img"
        aria-label="Distribuição logarítmica de economia tributária anual em reais"
      >
        {/* Subtle vertical gridlines */}
        {SCALE_TICKS.map((tick) => {
          const x = PAD_L + (logScalePercent(tick.value) / 100) * usableW;
          return (
            <g key={tick.value}>
              <line
                x1={x}
                y1={12}
                x2={x}
                y2={axisY}
                stroke="#D3D7DC"
                strokeWidth="1"
              />
              <line
                x1={x}
                y1={axisY}
                x2={x}
                y2={axisY + 6}
                stroke="#000000"
                strokeWidth="1"
              />
              <text
                x={x}
                y={axisY + 22}
                textAnchor={
                  tick.value === 500
                    ? "start"
                    : tick.value === 1_000_000
                      ? "end"
                      : "middle"
                }
                fill="#585D65"
                fontSize="12.5"
                fontFamily="var(--font-barlow-condensed), Barlow Condensed, sans-serif"
                fontWeight="600"
              >
                {tick.label}
              </text>
            </g>
          );
        })}

        {/* Main horizontal axis */}
        <line
          x1={PAD_L}
          y1={axisY}
          x2={SVG_W - PAD_R}
          y2={axisY}
          stroke="#000000"
          strokeWidth="1.5"
        />

        {/* Active signal-orange needle */}
        {activeDot ? (
          <g>
            <line
              x1={activeDot.x}
              y1={6}
              x2={activeDot.x}
              y2={axisY}
              stroke="#FF4A00"
              strokeWidth="2"
            />
            <circle cx={activeDot.x} cy={axisY} r="4" fill="#FF4A00" />
          </g>
        ) : null}

        {/* Clickable square dots */}
        {dots.map(({ item, x, y }) => {
          const isActive = activeDot?.item.slug === item.slug;
          return (
            <rect
              key={item.slug}
              x={x - DOT_SIZE / 2}
              y={y - DOT_SIZE / 2}
              width={DOT_SIZE}
              height={DOT_SIZE}
              rx="1.5"
              fill={isActive ? "#FF4A00" : "#000000"}
              opacity={isActive ? 1 : 0.82}
              className="scale-dot"
              tabIndex={0}
              role="button"
              aria-label={`${item.short_name}: até ${formatBRL(item.up_to ?? 0)} por ano`}
              onMouseEnter={() => setHoveredSlug(item.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              onFocus={() => setHoveredSlug(item.slug)}
              onBlur={() => setHoveredSlug(null)}
              onClick={() => onSelect(item.slug)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(item.slug);
                }
              }}
            />
          );
        })}
      </svg>
    </section>
  );
}
