// src/components/blog/animations/instytucje-rzadowe-i-prawa-wcag-jak-wyglada-audyt.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface AuditPhase {
  id: string;
  step: string;
  title: string;
  coverage: string;
  cx: number;
  delayClass: string;
}

const AUDIT_PHASES: readonly AuditPhase[] = [
  {
    id: 'aud-1',
    step: 'Etap 1',
    title: 'Skan automatyczny',
    coverage: 'Wykrywa ok. 28% błędów',
    cx: 112,
    delayClass: 'delay-100',
  },
  {
    id: 'aud-2',
    step: 'Etap 2',
    title: 'Testy manualne NVDA',
    coverage: 'Klawiatura + czytnik ekranu',
    cx: 340,
    delayClass: 'delay-350',
  },
  {
    id: 'aud-3',
    step: 'Etap 3',
    title: 'Raport i deklaracja',
    coverage: '100% zgodności WCAG 2.2 AA',
    cx: 568,
    delayClass: 'delay-600',
  },
];

export default function InstytucjeRzadoweAudytyWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="Jak przebiega profesjonalny audyt dostępności WCAG 2.2 AA?"
      subtitle="Dlaczego rzetelna kontrola wymaga zarówno narzędzi, jak i testów z klawiaturą oraz czytnikiem ekranu"
      ariaSummary="Schemat trzyetapowego audytu dostępności WCAG 2.2 AA: Etap 1 to skan automatyczny wykrywający około 28 procent prostych błędów; Etap 2 to testy manualne z użyciem samej klawiatury oraz czytnika ekranu NVDA dla osób niewidomych; Etap 3 to raport wdrożeniowy i deklaracja dostępności potwierdzająca zgodność ze standardem WCAG 2.2 AA."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 224"
          className="w-full h-auto select-none"
        >
          {/* Linia łącząca 3 etapy audytu */}
          <line
            x1="112"
            y1="82"
            x2="568"
            y2="82"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="456"
            strokeDashoffset={isVisible ? '0' : '456'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {AUDIT_PHASES.map((phase, idx) => {
            const isLast = idx === AUDIT_PHASES.length - 1;

            return (
              <g
                key={phase.id}
                transform={`translate(${phase.cx}, 82)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${phase.delayClass}`}
              >
                <circle
                  r="30"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2.25"
                />
                <text
                  y="4"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[11.5px] font-extrabold'
                      : 'fill-emerald-300 text-[11.5px] font-bold'
                  }
                >
                  {phase.step}
                </text>

                <rect
                  x="-96"
                  y="44"
                  width="192"
                  height="66"
                  rx="10"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  y="70"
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
                  y="90"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[11px]"
                >
                  {phase.coverage}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}