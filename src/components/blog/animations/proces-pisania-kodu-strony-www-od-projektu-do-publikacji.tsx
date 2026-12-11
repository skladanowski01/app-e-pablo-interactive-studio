// src/components/blog/animations/proces-pisania-kodu-strony-www-od-projektu-do-publikacji.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface CodingPhase {
  id: string;
  step: string;
  title: string;
  detail: string;
  cx: number;
  delayClass: string;
}

const CODING_PHASES: readonly CodingPhase[] = [
  {
    id: 'code-1',
    step: '01',
    title: 'Komponenty',
    detail: 'Czyste klocki React',
    cx: 96,
    delayClass: 'delay-100',
  },
  {
    id: 'code-2',
    step: '02',
    title: 'Semantyka',
    detail: 'WCAG 2.2 AA i H1–H3',
    cx: 260,
    delayClass: 'delay-250',
  },
  {
    id: 'code-3',
    step: '03',
    title: 'Optymalizacja',
    detail: 'WebP + Schema.org',
    cx: 424,
    delayClass: 'delay-400',
  },
  {
    id: 'code-4',
    step: '04',
    title: 'Testy i start',
    detail: '95+ pkt w Lighthouse',
    cx: 588,
    delayClass: 'delay-550',
  },
];

export default function ProcesPisaniaKoduStronyAnimation() {
  return (
    <BlogAnimationWrapper
      title="Za kulisami programowania: 4 etapy powstawania czystego kodu"
      subtitle="Jak zamieniamy zatwierdzony projekt graficzny w szybką i bezpieczną stronę WWW"
      ariaSummary="Diagram czterech etapów procesu pisania kodu strony internetowej: 01 Podział na niezależne komponenty React, 02 Semantyczny HTML zgodny z WCAG 2.2 AA i hierarchią H1 do H3, 03 Optymalizacja grafik WebP i wpięcie danych Schema.org oraz 04 Testy na smartfonach i publikacja z wynikiem 95+ punktów w Google Lighthouse."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 684 226"
          className="w-full h-auto select-none"
        >
          <line
            x1="96"
            y1="72"
            x2="588"
            y2="72"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="492"
            strokeDashoffset={isVisible ? '0' : '492'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {CODING_PHASES.map((phase, idx) => {
            const isLast = idx === CODING_PHASES.length - 1;

            return (
              <g
                key={phase.id}
                transform={`translate(${phase.cx}, 72)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${phase.delayClass}`}
              >
                <circle
                  r="24"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2.25"
                />
                <text
                  y="5"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[12px] font-extrabold'
                      : 'fill-emerald-300 text-[12px] font-bold'
                  }
                >
                  {phase.step}
                </text>

                <rect
                  x="-72"
                  y="36"
                  width="144"
                  height="80"
                  rx="10"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  y="64"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-emerald-300 text-[12px] font-bold'
                      : 'fill-zinc-100 text-[12px] font-semibold'
                  }
                >
                  {phase.title}
                </text>
                <text
                  y="84"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[10.5px]"
                >
                  {phase.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}