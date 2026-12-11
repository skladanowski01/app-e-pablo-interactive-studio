// src/components/header/HorizonSteeringStage.tsx
'use client';

import { useId, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { NavigationNode } from '@/types/header/navigation';
import { useSteeringWheel } from '@/hooks/header/useSteeringWheel';
import {
  EXTERNAL_PROGRESS_CIRCUMFERENCE,
  EXTERNAL_PROGRESS_RADIUS,
} from '@/hooks/header/useSplitCurtainAnimation';
import { HorizonNavigationSvg } from './HorizonNavigationSvg';
import { OrbitalClockDial } from './OrbitalClockDial';

interface HorizonSteeringStageProps {
  readonly items: readonly NavigationNode[];
  readonly isListening: boolean;
  readonly isRoutePending: boolean;
  readonly progressCircleRef: React.RefObject<SVGCircleElement | null>;
  readonly progressLabelRef: React.RefObject<HTMLSpanElement | null>;
  readonly onNavigateStart: () => void;
}

interface CurvedButtonGeometry {
  readonly index: number;
  readonly baseAngle: number;
  readonly pillPath: string;
  readonly textArcCwPath: string;
  readonly textArcCcwPath: string;
}

const R_IN = 158;
const R_OUT = 222;
const R_MID = (R_IN + R_OUT) / 2; // 190
const CAP_RADIUS = (R_OUT - R_IN) / 2; // 32

function fmt(n: number): string {
  return n.toFixed(2);
}

/**
 * Konwertuje kąt zegarowy (0° = godzina 12:00, zgodnie ze wskazówkami zegara) na współrzędne SVG.
 */
function clockPolar(r: number, clockDeg: number): { x: number; y: number } {
  const rad = ((clockDeg - 90) * Math.PI) / 180;
  return {
    x: Number((r * Math.cos(rad)).toFixed(2)),
    y: Number((r * Math.sin(rad)).toFixed(2)),
  };
}

/**
 * Buduje wygiętą pigułkę dopasowaną do krzywizny obwodu powiększonej kuli,
 * wraz z dwoma łukami tekstu (CW dla górnej połowy, CCW dla dolnej).
 */
function buildCurvedPillGeometry(
  index: number,
  baseAngle: number,
  stepAngle: number
): CurvedButtonGeometry {
  const bodyHalfSpan = Math.max(8, stepAngle * 0.27);
  const textHalfSpan = Math.max(15, stepAngle * 0.44);

  const a1 = baseAngle - bodyHalfSpan;
  const a2 = baseAngle + bodyHalfSpan;

  const pOut1 = clockPolar(R_OUT, a1);
  const pOut2 = clockPolar(R_OUT, a2);
  const pIn2 = clockPolar(R_IN, a2);
  const pIn1 = clockPolar(R_IN, a1);

  const pillPath = [
    `M ${fmt(pOut1.x)} ${fmt(pOut1.y)}`,
    `A ${R_OUT} ${R_OUT} 0 0 1 ${fmt(pOut2.x)} ${fmt(pOut2.y)}`,
    `A ${CAP_RADIUS} ${CAP_RADIUS} 0 0 1 ${fmt(pIn2.x)} ${fmt(pIn2.y)}`,
    `A ${R_IN} ${R_IN} 0 0 0 ${fmt(pIn1.x)} ${fmt(pIn1.y)}`,
    `A ${CAP_RADIUS} ${CAP_RADIUS} 0 0 1 ${fmt(pOut1.x)} ${fmt(pOut1.y)}`,
    'Z',
  ].join(' ');

  const tStartCw = clockPolar(R_MID, baseAngle - textHalfSpan);
  const tEndCw = clockPolar(R_MID, baseAngle + textHalfSpan);
  const textArcCwPath = `M ${fmt(tStartCw.x)} ${fmt(tStartCw.y)} A ${R_MID} ${R_MID} 0 0 1 ${fmt(tEndCw.x)} ${fmt(tEndCw.y)}`;

  const tStartCcw = clockPolar(R_MID, baseAngle + textHalfSpan);
  const tEndCcw = clockPolar(R_MID, baseAngle - textHalfSpan);
  const textArcCcwPath = `M ${fmt(tStartCcw.x)} ${fmt(tStartCcw.y)} A ${R_MID} ${R_MID} 0 0 0 ${fmt(tEndCcw.x)} ${fmt(tEndCcw.y)}`;

  return {
    index,
    baseAngle,
    pillPath,
    textArcCwPath,
    textArcCcwPath,
  };
}

export function HorizonSteeringStage({
  items,
  isListening,
  isRoutePending,
  progressCircleRef,
  progressLabelRef,
  onNavigateStart,
}: HorizonSteeringStageProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const router = useRouter();

  const {
    wheelCenterRef,
    rotationDeg,
    activeIndex,
    stepAngle,
    snapToIndex,
    stepNext,
    stepPrev,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useSteeringWheel({
    totalItems: items.length,
    isListening,
  });

  const curvedButtons = useMemo(
    () =>
      items.map((_, idx) =>
        buildCurvedPillGeometry(idx, idx * stepAngle, stepAngle)
      ),
    [items, stepAngle]
  );

  const activeItem = items[activeIndex];

  const handleNavigateToHref = (href: string) => {
    onNavigateStart();
    router.push(href);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative flex flex-col items-center justify-center w-full h-full gap-4 overflow-hidden select-none cursor-grab touch-none active:cursor-grabbing xl:gap-0"
    >
      <HorizonNavigationSvg />

      {/* Lewa kolumna — spokojny, minimalistyczny kontekst z bezpiecznym marginesem */}
      <div className="pointer-events-none hidden xl:flex flex-col gap-1.5 absolute left-10 2xl:left-16 top-1/2 -translate-y-1/2 max-w-[200px]">
        <span className="font-mono text-[11px] tracking-widest uppercase text-[#2effb5]/80">
          Nawigacja
        </span>
        <p className="text-xs leading-relaxed text-zinc-400">
          Obróć tarczę lub wybierz sekcję, aby przejść dalej.
        </p>
      </div>

      {/* Prawa kolumna — wyrównane sterowanie z bezpiecznym marginesem */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute z-30 flex-col items-end hidden gap-3 -translate-y-1/2 right-10 2xl:right-16 top-1/2 xl:flex"
      >
        <span className="font-mono text-xs tracking-widest uppercase text-zinc-400">
          <strong className="text-[#2effb5]">0{activeIndex + 1}</strong> / 0
          {items.length}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={stepPrev}
            aria-label="Poprzednia sekcja"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-zinc-800 bg-zinc-900/90 text-zinc-300 hover:border-[#2effb5]/60 hover:text-[#2effb5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={stepNext}
            aria-label="Następna sekcja"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-zinc-800 bg-zinc-900/90 text-zinc-300 hover:border-[#2effb5]/60 hover:text-[#2effb5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {activeItem && (
          <button
            type="button"
            onClick={() => handleNavigateToHref(activeItem.href)}
            className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#2effb5]/40 bg-[#0c2b21]/80 px-4 py-2 text-xs font-semibold text-[#c7ffeb] hover:bg-[#2effb5] hover:text-zinc-950 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
          >
            <span>Otwórz: {activeItem.label}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* CENTRALNA SCENA KULI I WYGIĘTYCH PRZYCISKÓW */}
      <div
        ref={wheelCenterRef}
        className="relative flex items-center justify-center w-[min(86vw,56dvh)] h-[min(86vw,56dvh)] xl:w-[min(90vw,72dvh)] xl:h-[min(90vw,72dvh)] max-w-[784px] max-h-[784px] shrink-0"
      >
        {/* Licznik 0%–100% podczas ładowania podstrony */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2 left-1/2 z-40 -translate-x-1/2 rounded-full border border-[#2effb5]/50 bg-zinc-950 px-3.5 py-1 font-mono text-xs font-bold text-[#2effb5] transition-opacity duration-200 ${
            isRoutePending ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span ref={progressLabelRef}>0%</span>
        </div>

        {/* Wgłębiony obwód-gniazdo pod wygięte przyciski */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3.5%] rounded-full border border-[#2effb5]/20 bg-zinc-950/90"
          style={{
            boxShadow:
              'inset 0 0 46px rgba(0,0,0,0.95), 0 0 52px rgba(46,255,181,0.07)',
          }}
        />

        {/* Interaktywny pierścień SVG z 8 wygiętymi pigułkami */}
        <svg
          viewBox="-250 -250 500 500"
          className="absolute inset-0 z-10 w-full h-full overflow-visible"
        >
          <defs>
            {curvedButtons.map((btn) => (
              <g key={`arcs-${btn.index}`}>
                <path
                  id={`${uid}-arc-cw-${btn.index}`}
                  d={btn.textArcCwPath}
                  fill="none"
                />
                <path
                  id={`${uid}-arc-ccw-${btn.index}`}
                  d={btn.textArcCcwPath}
                  fill="none"
                />
              </g>
            ))}

            <linearGradient
              id={`${uid}-pill-active`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#164234" />
              <stop offset="100%" stopColor="#091d17" />
            </linearGradient>

            <linearGradient
              id={`${uid}-pill-idle`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#0c0c0e" />
            </linearGradient>
          </defs>

          {/* Zewnętrzny łuk postępu ładowania nowej strony */}
          <circle
            ref={progressCircleRef}
            cx="0"
            cy="0"
            r={EXTERNAL_PROGRESS_RADIUS}
            fill="none"
            stroke="#2effb5"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={EXTERNAL_PROGRESS_CIRCUMFERENCE}
            strokeDashoffset={EXTERNAL_PROGRESS_CIRCUMFERENCE}
            transform="rotate(-90)"
            className={`pointer-events-none transition-opacity duration-200 ${
              isRoutePending ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Obracająca się grupa 8 wygiętych przycisków */}
          <g transform={`rotate(${rotationDeg.toFixed(2)})`}>
            {curvedButtons.map((btn) => {
              const item = items[btn.index];
              if (!item) return null;

              const isActive = btn.index === activeIndex;
              const visualAngle =
                (((btn.baseAngle + rotationDeg) % 360) + 360) % 360;
              const isBottomHalf = visualAngle > 92 && visualAngle < 268;

              return (
                <g
                  key={item.href}
                  data-wheel-btn
                  role="button"
                  tabIndex={0}
                  aria-label={
                    isActive
                      ? `Otwórz sekcję: ${item.label}`
                      : `Ustaw na górze: ${item.label}`
                  }
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => {
                    if (isActive) {
                      handleNavigateToHref(item.href);
                    } else {
                      snapToIndex(btn.index);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isActive) {
                        handleNavigateToHref(item.href);
                      } else {
                        snapToIndex(btn.index);
                      }
                    }
                  }}
                  className="cursor-pointer group focus:outline-none"
                >
                  <path
                    d={btn.pillPath}
                    fill={
                      isActive
                        ? `url(#${uid}-pill-active)`
                        : `url(#${uid}-pill-idle)`
                    }
                    stroke={isActive ? '#2effb5' : '#27272a'}
                    strokeWidth={isActive ? 2 : 1.3}
                    className="transition-colors duration-200 group-hover:stroke-[#2effb5]/70 group-focus-visible:stroke-[#2effb5]"
                  />

                  <text
                    className={`pointer-events-none select-none font-sans font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'fill-white'
                        : 'fill-zinc-400 group-hover:fill-zinc-100'
                    }`}
                    style={{ fontSize: '13.5px', letterSpacing: '0.015em' }}
                  >
                    <textPath
                      href={
                        isBottomHalf
                          ? `#${uid}-arc-ccw-${btn.index}`
                          : `#${uid}-arc-cw-${btn.index}`
                      }
                      startOffset="50%"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {item.label}
                    </textPath>
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* CENTRALNA KULA 3D W ŚRODKU WYGIĘTEGO PIERŚCIENIA */}
        <div
          className="relative z-20 flex flex-col items-center justify-center w-[56%] h-[56%] rounded-full border border-[#2effb5]/45 text-center"
          style={{
            background:
              'radial-gradient(circle at 32% 24%, rgba(46, 255, 181, 0.24) 0%, rgba(16, 185, 129, 0.1) 34%, rgba(9, 22, 19, 0.96) 70%, rgba(5, 10, 9, 0.99) 100%)',
            boxShadow:
              '0 28px 70px -12px rgba(0, 0, 0, 0.92), 0 0 46px rgba(46, 255, 181, 0.16), inset 0 1px 1px rgba(184, 255, 229, 0.38), inset 0 -22px 40px rgba(0, 0, 0, 0.85)',
          }}
        >
          {/* Pełnowymiarowa tarcza zegara — aktywna tylko gdy menu jest otwarte */}
          <div className="absolute inset-0 pointer-events-none">
            <OrbitalClockDial isActive={isListening} />
          </div>

          {/* Opis w centrum tarczy dopasowany do 375px */}
          {activeItem && (
            <div className="relative z-10 max-w-[62%] px-2">
              <h2 className="sr-only">{activeItem.label}</h2>

              <p className="text-[11px] font-bold leading-tight text-white line-clamp-3 sm:text-sm md:text-base">
                {activeItem.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobilny pasek sterowania pod kołem (widoczny poniżej xl) */}
      {activeItem && (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="relative z-30 flex items-center justify-center w-full max-w-sm gap-2.5 px-2 xl:hidden"
        >
          <button
            type="button"
            onClick={stepPrev}
            aria-label="Poprzednia sekcja"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-zinc-800 bg-zinc-900/90 text-zinc-200 hover:border-[#2effb5]/60 hover:text-[#2effb5] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleNavigateToHref(activeItem.href)}
            className="inline-flex items-center justify-center flex-1 min-h-[44px] gap-1.5 px-4 py-2 rounded-full border border-[#2effb5]/50 bg-[#0c2b21]/90 text-xs font-semibold tracking-wide text-[#c7ffeb] hover:bg-[#2effb5] hover:text-zinc-950 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
          >
            <span className="truncate">Otwórz: {activeItem.label}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={stepNext}
            aria-label="Następna sekcja"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-zinc-800 bg-zinc-900/90 text-zinc-200 hover:border-[#2effb5]/60 hover:text-[#2effb5] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
