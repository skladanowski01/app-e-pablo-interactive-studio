// src/components/blog/animations/czeste-problemy-klient-projektant-w-procesie-projektowym.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface CollaborationPair {
  id: string;
  friction: string;
  solution: string;
  y: number;
  delayClass: string;
}

const COLLABORATION_PAIRS: readonly CollaborationPair[] = [
  {
    id: 'pair-1',
    friction: 'Start bez tekstów i struktury',
    solution: 'Spis zakładek i treści przed makietą',
    y: 44,
    delayClass: 'delay-100',
  },
  {
    id: 'pair-2',
    friction: 'Ogólnik „niech będzie nowocześnie”',
    solution: '2–3 konkretne przykłady inspiracji',
    y: 102,
    delayClass: 'delay-250',
  },
  {
    id: 'pair-3',
    friction: 'Ścisk i nadmiar haseł na górze',
    solution: 'Priorytet czytelności i WCAG 2.2 AA',
    y: 160,
    delayClass: 'delay-400',
  },
  {
    id: 'pair-4',
    friction: 'Poprawki w 10 osobnych e-mailach',
    solution: 'Jedna wspólna lista zmian po etapie',
    y: 218,
    delayClass: 'delay-550',
  },
];

export default function ProblemyKlientProjektantAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 najczęstsze tarcia klient – projektant i ich rozwiązania"
      subtitle="Jak prosta komunikacja na starcie chroni projekt przed opóźnieniami i chaosem"
      ariaSummary="Tabela porównawcza czterech najczęstszych problemów we współpracy klient-projektant po lewej stronie oraz odpowiadających im rozwiązań po prawej: 1. Start bez tekstów zastąpiony spisem zakładek przed makietą, 2. Ogólnik niech będzie nowocześnie zastąpiony konkretnymi przykładami inspiracji, 3. Nadmiar haseł na górze zastąpiony priorytetem czytelności WCAG 2.2 AA, 4. Rozproszone e-maile zastąpione jedną wspólną listą poprawek."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 272"
          className="w-full h-auto select-none"
        >
          {/* Nagłówki kolumn */}
          <text
            x="155"
            y="22"
            textAnchor="middle"
            className="fill-zinc-400 text-[11px] font-semibold uppercase tracking-wider"
          >
            Typowy problem na starcie
          </text>
          <text
            x="525"
            y="22"
            textAnchor="middle"
            className="fill-emerald-400 text-[11px] font-semibold uppercase tracking-wider"
          >
            Sprawdzone rozwiązanie
          </text>

          {COLLABORATION_PAIRS.map((pair) => (
            <g
              key={pair.id}
              className={`transition-opacity duration-500 motion-reduce:transition-none ${
                isVisible ? 'opacity-100' : 'opacity-0'
              } ${pair.delayClass}`}
            >
              {/* Lewy kafelek: Problem */}
              <rect
                x="16"
                y={pair.y}
                width="278"
                height="42"
                rx="9"
                className="fill-zinc-800/85 stroke-zinc-700"
                strokeWidth="1.25"
              />
              <text
                x="30"
                y={pair.y + 25}
                className="fill-zinc-300 text-[12px]"
              >
                {pair.friction}
              </text>

              {/* Animowana strzałka łącząca problem z rozwiązaniem */}
              <line
                x1="302"
                y1={pair.y + 21}
                x2="376"
                y2={pair.y + 21}
                stroke="#10b981"
                strokeWidth="2.25"
                strokeDasharray="74"
                strokeDashoffset={isVisible ? '0' : '74'}
                className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${pair.delayClass}`}
              />
              <polygon
                points={`378,${pair.y + 21} 370,${pair.y + 16} 370,${pair.y + 26}`}
                className="fill-emerald-400"
              />

              {/* Prawy kafelek: Rozwiązanie */}
              <rect
                x="386"
                y={pair.y}
                width="278"
                height="42"
                rx="9"
                className="fill-emerald-950/65 stroke-emerald-500/80"
                strokeWidth="1.5"
              />
              <text
                x="400"
                y={pair.y + 25}
                className="fill-emerald-300 text-[12px] font-semibold"
              >
                {pair.solution}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}