// src/components/architecture/ArchitecturePieChartStage.tsx
import type React from 'react';
import { ARCHITECTURE_PILLARS } from '@/data/architecture/architecturePillars';

interface ArchitecturePieChartStageProps {
  readonly stageRef: React.RefObject<HTMLDivElement | null>;
  readonly ballRef: React.RefObject<HTMLDivElement | null>;
}

interface Point2D {
  readonly x: number;
  readonly y: number;
}

interface WedgeGeometry {
  readonly startAngle: number;
  readonly endAngle: number;
  readonly labelAngle: number;
}

const SVG_SIZE = 520;
const CENTER = SVG_SIZE / 2;
const INNER_RADIUS = 26;
const OUTER_RADIUS = 232;
const LABEL_RADIUS = 136;

// Dokładne wycinki 90° (0-90-180-270-360), aby zewnętrzny obwód domykał się w pełne koło
const WEDGE_GEOMETRIES: readonly WedgeGeometry[] = [
  { startAngle: 0, endAngle: 90, labelAngle: 45 }, // Prawa górna
  { startAngle: 90, endAngle: 180, labelAngle: 135 }, // Prawa dolna
  { startAngle: 180, endAngle: 270, labelAngle: 225 }, // Lewa dolna
  { startAngle: 270, endAngle: 360, labelAngle: 315 }, // Lewa górna
] as const;

/**
 * Odpowiedzialność (SRP): Przelicza kąt zegarowy (0° = góra) i promień na współrzędne SVG (x, y).
 */
function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number
): Point2D {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
}

/**
 * Odpowiedzialność (SRP): Buduje ścieżkę SVG pojedynczego wycinka pierścienia (ćwiartki wykresu).
 */
function createAnnularSectorPath(
  cx: number,
  cy: number,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number
): string {
  const outerStart = polarToCartesian(cx, cy, outerRadius, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerRadius, endAngle);
  const innerEnd = polarToCartesian(cx, cy, innerRadius, endAngle);
  const innerStart = polarToCartesian(cx, cy, innerRadius, startAngle);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

/**
 * Odpowiedzialność (SRP): Renderuje scenę spadającej piłeczki, 3 koncentrycznych fal
 * oraz 4 ćwiartek wykresu kołowego z ikonami i opisami filarów.
 */
export function ArchitecturePieChartStage({
  stageRef,
  ballRef,
}: ArchitecturePieChartStageProps) {
  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none will-change-transform"
    >
      {/* 3 koncentryczne kręgi fali wodnej rozchodzące się po uderzeniu piłeczki */}
      {[0, 1, 2].map((ringIndex) => (
        <span
          key={ringIndex}
          data-arch-ripple
          className="absolute w-24 h-24 rounded-full border border-[#2effb5]/70 will-change-transform"
        />
      ))}

      {/* Wykres kołowy z 4 ćwiartkami schodzącymi się w pełny okrąg */}
      <svg
        viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
        className="w-[min(92vw,520px)] h-[min(92vw,520px)] overflow-visible"
      >
        {ARCHITECTURE_PILLARS.slice(0, 4).map((pillar, index) => {
          const geometry = WEDGE_GEOMETRIES[index];
          const Icon = pillar.icon;
          const pathData = createAnnularSectorPath(
            CENTER,
            CENTER,
            INNER_RADIUS,
            OUTER_RADIUS,
            geometry.startAngle,
            geometry.endAngle
          );
          const contentCenter = polarToCartesian(
            CENTER,
            CENTER,
            LABEL_RADIUS,
            geometry.labelAngle
          );

          return (
            /* Brak klas CSS transform/will-change na <g>, aby nie kolidowały z atrybutem transform SVG */
            <g key={pillar.id} data-arch-quadrant>
              <path
                d={pathData}
                fill="rgba(24, 24, 27, 0.94)"
                stroke="#2effb5"
                strokeOpacity={0.75}
                strokeWidth={1.75}
                strokeLinejoin="round"
              />

              <foreignObject
                x={contentCenter.x - 76}
                y={contentCenter.y - 48}
                width={152}
                height={96}
                >
                    <div className="flex flex-col items-center justify-center w-full h-full px-1 text-center select-none">
                        <div className="flex items-center justify-center w-7 h-7 mb-1.5 rounded-lg bg-[#2effb5]/15 border border-[#2effb5]/40">
                        <Icon className="w-4 h-4 text-[#2effb5]" />
                        </div>
                        <span className="font-mono text-[11px] font-bold tracking-wider uppercase leading-tight text-zinc-100">
                        {pillar.shortLabel}
                        </span>
                        <span className="mt-1 text-[10px] leading-tight text-zinc-300">
                        {pillar.chartSummary}
                        </span>
                    </div>
                </foreignObject>
            </g>
          );
        })}
      </svg>

      {/* Motyw przewodni: piłeczka z górnej sekcji w centrum wykresu */}
      <div
        ref={ballRef}
        className="absolute z-20 w-5 h-5 rounded-full bg-[#2effb5] shadow-[0_0_8px_rgba(46,255,181,0.75)] will-change-transform"
      />
    </div>
  );
}