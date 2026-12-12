import type { ExcelChartDemoConfig } from "@/data/demo-types";
import { ExcelSheetBoard } from "./ExcelSheetDemo";

interface ExcelChartDemoProps {
  demo: ExcelChartDemoConfig;
  compact?: boolean;
}

function niceMax(values: number[]): number {
  const max = Math.max(...values, 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(max)));
  const normalized = max / magnitude;
  if (normalized <= 1.2) return 1.2 * magnitude;
  if (normalized <= 1.5) return 1.5 * magnitude;
  if (normalized <= 2) return 2 * magnitude;
  if (normalized <= 2.5) return 2.5 * magnitude;
  if (normalized <= 3) return 3 * magnitude;
  if (normalized <= 4) return 4 * magnitude;
  if (normalized <= 5) return 5 * magnitude;
  if (normalized <= 6) return 6 * magnitude;
  if (normalized <= 8) return 8 * magnitude;
  return 10 * magnitude;
}

function formatAxisTick(value: number, unit: string): string {
  const formatted = new Intl.NumberFormat("fr-FR").format(Math.round(value));
  return unit ? `${formatted} ${unit}` : formatted;
}

export default function ExcelChartDemo({
  demo,
  compact = false,
}: ExcelChartDemoProps) {
  const values = demo.points.map((p) => p.value);
  const maxVal = niceMax(values);
  const tickCount = 4;
  const ticks = Array.from({ length: tickCount + 1 }, (_, i) =>
    (maxVal / tickCount) * i
  );

  const renderSvg = () => {
    if (demo.variant === "bar") {
      // Graphique en barres horizontales (classement)
      const width = 560;
      const rowHeight = 44;
      const topPad = 48;
      const bottomPad = 32;
      const leftPad = 148;
      const rightPad = 78;
      const plotW = width - leftPad - rightPad;
      const plotH = demo.points.length * rowHeight;
      const height = topPad + plotH + bottomPad;

      return (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={demo.ariaLabel}
          className="w-full h-auto block"
        >
          <rect width={width} height={height} fill="#FFFFFF" />
          <text
            x={width / 2}
            y={26}
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#1D2720"
          >
            {demo.title}
          </text>

          {/* Lignes verticales de quadrillage */}
          {ticks.map((tick, idx) => {
            const x = leftPad + (tick / maxVal) * plotW;
            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={topPad}
                  x2={x}
                  y2={topPad + plotH}
                  stroke={idx === 0 ? "#8B988E" : "#E3E9E4"}
                  strokeWidth={idx === 0 ? 1.5 : 1}
                />
                <text
                  x={x}
                  y={topPad + plotH + 18}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#5A695F"
                >
                  {formatAxisTick(tick, demo.unitLabel)}
                </text>
              </g>
            );
          })}

          {/* Barres horizontales */}
          {demo.points.map((pt, idx) => {
            const barW = (pt.value / maxVal) * plotW;
            const y = topPad + idx * rowHeight + 9;
            const barH = rowHeight - 18;
            return (
              <g key={pt.label}>
                <text
                  x={leftPad - 10}
                  y={y + barH / 2 + 4}
                  textAnchor="end"
                  fontSize="12.5"
                  fontWeight="600"
                  fill="#243028"
                >
                  {pt.label}
                </text>
                <rect
                  x={leftPad}
                  y={y}
                  width={Math.max(2, barW)}
                  height={barH}
                  rx="2"
                  fill={idx === 0 ? "#185C37" : "#217346"}
                />
                <text
                  x={leftPad + barW + 8}
                  y={y + barH / 2 + 4}
                  fontSize="12"
                  fontWeight="700"
                  fill="#185C37"
                >
                  {pt.displayValue}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    // Histogramme vertical ("column") ou Courbe ("line")
    const width = 560;
    const height = 285;
    const topPad = 56;
    const bottomPad = 42;
    const leftPad = 78;
    const rightPad = 24;
    const plotW = width - leftPad - rightPad;
    const plotH = height - topPad - bottomPad;
    const slotW = plotW / demo.points.length;

    const linePoints = demo.points.map((pt, idx) => {
      const x = leftPad + slotW * idx + slotW / 2;
      const y = topPad + plotH - (pt.value / maxVal) * plotH;
      return { x, y, pt };
    });

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={demo.ariaLabel}
        className="w-full h-auto block"
      >
        <rect width={width} height={height} fill="#FFFFFF" />
        <text
          x={width / 2}
          y={24}
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="#1D2720"
        >
          {demo.title}
        </text>

        {/* Légende */}
        <g transform={`translate(${width / 2 - 70}, 34)`}>
          {demo.variant === "column" ? (
            <rect x="0" y="2" width="12" height="12" rx="1" fill="#217346" />
          ) : (
            <>
              <line
                x1="0"
                y1="8"
                x2="18"
                y2="8"
                stroke="#1D5FA7"
                strokeWidth="2.5"
              />
              <circle
                cx="9"
                cy="8"
                r="3.5"
                fill="#FFFFFF"
                stroke="#1D5FA7"
                strokeWidth="2"
              />
            </>
          )}
          <text x="24" y="12" fontSize="12" fill="#4E5D53">
            {demo.seriesName}
          </text>
        </g>

        {/* Quadrillage horizontal */}
        {ticks.map((tick, idx) => {
          const y = topPad + plotH - (tick / maxVal) * plotH;
          return (
            <g key={idx}>
              <line
                x1={leftPad}
                y1={y}
                x2={leftPad + plotW}
                y2={y}
                stroke={idx === 0 ? "#8B988E" : "#E3E9E4"}
                strokeWidth={idx === 0 ? 1.5 : 1}
              />
              <text
                x={leftPad - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="#5A695F"
              >
                {formatAxisTick(tick, demo.unitLabel)}
              </text>
            </g>
          );
        })}

        {demo.variant === "column" &&
          linePoints.map(({ x, y, pt }) => {
            const barW = Math.min(54, slotW * 0.56);
            const barH = topPad + plotH - y;
            return (
              <g key={pt.label}>
                <rect
                  x={x - barW / 2}
                  y={y}
                  width={barW}
                  height={barH}
                  rx="2"
                  fill="#217346"
                />
                <text
                  x={x}
                  y={y - 6}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#185C37"
                >
                  {pt.displayValue}
                </text>
                <text
                  x={x}
                  y={topPad + plotH + 20}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#243028"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

        {demo.variant === "line" && (
          <>
            <polyline
              fill="none"
              stroke="#1D5FA7"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={linePoints.map((p) => `${p.x},${p.y}`).join(" ")}
            />
            {linePoints.map(({ x, y, pt }) => (
              <g key={pt.label}>
                <circle
                  cx={x}
                  cy={y}
                  r="4.5"
                  fill="#FFFFFF"
                  stroke="#1D5FA7"
                  strokeWidth="2.5"
                />
                <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#1D5FA7"
                >
                  {pt.displayValue}
                </text>
                <text
                  x={x}
                  y={topPad + plotH + 20}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#243028"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </>
        )}
      </svg>
    );
  };

  return (
    <figure className={compact ? "my-3" : "my-6"}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        <div className="md:col-span-5 min-w-0">
          <ExcelSheetBoard
            sheet={demo.sourceSheet}
            badgeLabel="Données"
            compact
          />
        </div>
        <div className="md:col-span-7 min-w-0 rounded-sm border border-[#BFCBC1] bg-white p-2.5 shadow-[0_1px_2px_rgba(16,40,24,0.04)]">
          {renderSvg()}
        </div>
      </div>

      <figcaption className="mt-2.5 text-[13.5px] text-excel-text-secondary leading-relaxed">
        <span className="font-medium text-excel-text">{demo.caption}</span>
        {demo.explanation && (
          <span className="block mt-1 text-[13px] text-excel-text-secondary">
            {demo.explanation}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
