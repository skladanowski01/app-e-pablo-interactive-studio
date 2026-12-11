// src/components/blog/animations/czym-jest-pagespeed-insights-jak-czytac-wyniki.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface CoreWebVitalMetric {
  id: string;
  code: string;
  name: string;
  target: string;
  x: number;
  delayClass: string;
}

const CWV_METRICS: readonly CoreWebVitalMetric[] = [
  {
    id: 'cwv-lcp',
    code: 'LCP',
    name: 'Główna treść na ekranie',
    target: 'poniżej 2,5 s',
    x: 20,
    delayClass: 'delay-250',
  },
  {
    id: 'cwv-inp',
    code: 'INP',
    name: 'Reakcja na kliknięcie',
    target: 'poniżej 200 ms',
    x: 240,
    delayClass: 'delay-400',
  },
  {
    id: 'cwv-cls',
    code: 'CLS',
    name: 'Stabilność (zero skoków)',
    target: 'poniżej 0,1',
    x: 460,
    delayClass: 'delay-550',
  },
];

export default function CzymJestPageSpeedInsightsAnimation() {
  return (
    <BlogAnimationWrapper
      title="Jak czytać wynik w Google PageSpeed Insights?"
      subtitle="Strefy punktacji (0–100) oraz 3 kluczowe wskaźniki Core Web Vitals na smartfonie"
      ariaSummary="Wizualizacja skali Google PageSpeed Insights podzielonej na trzy strefy: od 0 do 49 punktów strefa wolna, od 50 do 89 punktów strefa średnia oraz od 90 do 100 punktów zielona strefa szybkości ze znacznikiem 98 punktów. Poniżej znajdują się trzy wskaźniki Core Web Vitals: LCP poniżej 2,5 sekundy, INP poniżej 200 milisekund oraz CLS poniżej 0,1."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 256"
          className="w-full h-auto select-none"
        >
          {/* Górny pasek skali 0-100 */}
          <text
            x="20"
            y="26"
            className="fill-zinc-200 text-[12px] font-semibold"
          >
            Skala oceny mobilnej Google (cel E-Pablo: zielona strefa 95+ pkt)
          </text>

          {/* Strefa 0-49 */}
          <rect
            x="20"
            y="40"
            width="310"
            height="24"
            rx="6"
            className="fill-rose-950/80 stroke-rose-500/60"
            strokeWidth="1.25"
          />
          <text
            x="175"
            y="56"
            textAnchor="middle"
            className="fill-rose-300 text-[11px] font-semibold"
          >
            0–49 pkt (Wolno)
          </text>

          {/* Strefa 50-89 */}
          <rect
            x="336"
            y="40"
            width="244"
            height="24"
            rx="6"
            className="fill-amber-950/80 stroke-amber-500/60"
            strokeWidth="1.25"
          />
          <text
            x="458"
            y="56"
            textAnchor="middle"
            className="fill-amber-300 text-[11px] font-semibold"
          >
            50–89 pkt (Średnio)
          </text>

          {/* Strefa 90-100 */}
          <rect
            x="586"
            y="40"
            width="74"
            height="24"
            rx="6"
            className="fill-emerald-500"
          />
          <text
            x="623"
            y="56"
            textAnchor="middle"
            className="fill-zinc-950 text-[11px] font-extrabold"
          >
            90–100
          </text>

          {/* Animowany wskaźnik 98 pkt */}
          <g
            transform={isVisible ? 'translate(642, 74)' : 'translate(40, 74)'}
            className="transition-transform duration-1000 ease-out motion-reduce:transition-none"
          >
            <polygon points="0,0 -7,10 7,10" className="fill-emerald-400" />
            <rect
              x="-34"
              y="10"
              width="68"
              height="24"
              rx="6"
              className="fill-zinc-950 stroke-emerald-400"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="26"
              textAnchor="middle"
              className="fill-emerald-300 text-[11px] font-bold"
            >
              98 pkt
            </text>
          </g>

          {/* 3 karty Core Web Vitals na dole */}
          {CWV_METRICS.map((metric) => (
            <g
              key={metric.id}
              transform={`translate(${metric.x}, 126)`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
              } ${metric.delayClass}`}
            >
              <rect
                width="200"
                height="112"
                rx="12"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <rect
                x="14"
                y="14"
                width="48"
                height="24"
                rx="6"
                className="fill-emerald-950 stroke-emerald-500/70"
              />
              <text
                x="38"
                y="30"
                textAnchor="middle"
                className="fill-emerald-400 font-mono text-[11.5px] font-bold"
              >
                {metric.code}
              </text>
              <text
                x="14"
                y="60"
                className="fill-zinc-100 text-[12px] font-semibold"
              >
                {metric.name}
              </text>
              <text
                x="14"
                y="86"
                className="fill-emerald-300 text-[12px] font-bold"
              >
                Cel: {metric.target}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}