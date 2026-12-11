// src/components/blog/animations/co-to-jest-google-lighthouse-audyt-strony.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface LighthouseGauge {
  id: string;
  label: string;
  subtitle: string;
  score: number;
  cx: number;
  delayClass: string;
}

const LIGHTHOUSE_GAUGES: readonly LighthouseGauge[] = [
  {
    id: 'lh-perf',
    label: 'Wydajność',
    subtitle: 'Szybkość ładowania',
    score: 98,
    cx: 96,
    delayClass: 'delay-100',
  },
  {
    id: 'lh-a11y',
    label: 'Dostępność',
    subtitle: 'Standard WCAG 2.2 AA',
    score: 100,
    cx: 260,
    delayClass: 'delay-250',
  },
  {
    id: 'lh-best',
    label: 'Dobre praktyki',
    subtitle: 'Bezpieczeństwo HTTPS',
    score: 100,
    cx: 424,
    delayClass: 'delay-400',
  },
  {
    id: 'lh-seo',
    label: 'SEO',
    subtitle: 'Widoczność w Google',
    score: 100,
    cx: 588,
    delayClass: 'delay-550',
  },
];

// Obwód okręgu dla promienia r = 42 (2 * Math.PI * 42 ≈ 263.89)
const CIRCLE_RADIUS = 42;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

export default function CoToJestGoogleLighthouseAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 filary audytu Google Lighthouse (cel: 95–100 pkt)"
      subtitle="Jak narzędzie Google ocenia jakość technologiczną nowoczesnej strony firmowej"
      ariaSummary="Wykres czterech wskaźników kołowych audytu Google Lighthouse w zielonej strefie: Wydajność 98 na 100 punktów, Dostępność WCAG 100 na 100 punktów, Dobre praktyki bezpieczeństwa 100 na 100 punktów oraz SEO 100 na 100 punktów."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 684 210"
          className="w-full h-auto select-none"
        >
          {LIGHTHOUSE_GAUGES.map((gauge) => {
            const targetOffset =
              CIRCLE_CIRCUMFERENCE * (1 - gauge.score / 100);

            return (
              <g key={gauge.id} transform={`translate(${gauge.cx}, 74)`}>
                {/* Tło pierścienia */}
                <circle
                  r={CIRCLE_RADIUS}
                  className="fill-emerald-950/30 stroke-zinc-800"
                  strokeWidth="7"
                />

                {/* Animowany łuk wyniku w kolorze szmaragdowym */}
                <circle
                  r={CIRCLE_RADIUS}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={CIRCLE_CIRCUMFERENCE}
                  strokeDashoffset={
                    isVisible ? targetOffset : CIRCLE_CIRCUMFERENCE
                  }
                  transform="rotate(-90)"
                  className={`transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none ${gauge.delayClass}`}
                />

                {/* Wynik liczbowy w środku koła */}
                <text
                  y="6"
                  textAnchor="middle"
                  className="fill-emerald-400 text-[20px] font-bold"
                >
                  {gauge.score}
                </text>

                {/* Nazwa kategorii audytu pod kołem */}
                <text
                  y="68"
                  textAnchor="middle"
                  className="fill-zinc-100 text-[13px] font-semibold"
                >
                  {gauge.label}
                </text>

                {/* Krótki opis pod nazwą */}
                <text
                  y="86"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[11px]"
                >
                  {gauge.subtitle}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}