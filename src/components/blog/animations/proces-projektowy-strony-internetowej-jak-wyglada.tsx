// src/components/blog/animations/proces-projektowy-strony-internetowej-jak-wyglada.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface DesignPhaseNode {
  id: string;
  step: string;
  title: string;
  detail: string;
  cx: number;
  delayClass: string;
}

const DESIGN_PHASES: readonly DesignPhaseNode[] = [
  {
    id: 'dp-1',
    step: '01',
    title: 'Rozmowa i cel',
    detail: 'Oferta i klient docelowy',
    cx: 96,
    delayClass: 'delay-100',
  },
  {
    id: 'dp-2',
    step: '02',
    title: 'Szkielet UX',
    detail: 'Kolejność sekcji RWD',
    cx: 260,
    delayClass: 'delay-250',
  },
  {
    id: 'dp-3',
    step: '03',
    title: 'Grafika UI',
    detail: 'Kontrast WCAG 2.2 AA',
    cx: 424,
    delayClass: 'delay-400',
  },
  {
    id: 'dp-4',
    step: '04',
    title: 'Akceptacja',
    detail: 'Gotowy plan pod kod',
    cx: 588,
    delayClass: 'delay-550',
  },
];

export default function ProcesProjektowyStronyAnimation() {
  return (
    <BlogAnimationWrapper
      title="Proces projektowy strony WWW — 4 kroki przed pisaniem kodu"
      subtitle="Jak zamieniamy pomysł na firmę w czytelny, przemyślany plan witryny"
      ariaSummary="Diagram czterech etapów procesu projektowego przed programowaniem: 01 Rozmowa i określenie celu biznesowego oraz klienta docelowego; 02 Szkielet UX ustalający kolejność sekcji na telefonie i komputerze; 03 Warstwa graficzna UI z kontrolą kontrastu WCAG 2.2 AA; 04 Akceptacja makiety przed rozpoczęciem pisania kodu."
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

          {DESIGN_PHASES.map((phase, idx) => {
            const isLast = idx === DESIGN_PHASES.length - 1;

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