// src/components/blog/animations/czy-warto-korzystac-z-ai-budujac-strone-wady-i-zalety.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface AiComparisonRow {
  id: string;
  proText: string;
  conText: string;
  y: number;
  delayClass: string;
}

const AI_PROS_CONS: readonly AiComparisonRow[] = [
  {
    id: 'ai-row-1',
    proText: '+ Szybka burza mózgów i szkic pytań',
    conText: '− Powtarzalne układy bez charakteru',
    y: 48,
    delayClass: 'delay-150',
  },
  {
    id: 'ai-row-2',
    proText: '+ Porządkowanie notatek przedsiębiorcy',
    conText: '− Ukryte błędy i nadmiar kodu JS',
    y: 112,
    delayClass: 'delay-300',
  },
  {
    id: 'ai-row-3',
    proText: '+ Szybkie wyłapywanie literówek',
    conText: '− Brak testów WCAG 2.2 AA i klawiatury',
    y: 176,
    delayClass: 'delay-450',
  },
];

export default function CzyWartoKorzystacZAiAnimation() {
  return (
    <BlogAnimationWrapper
      title="AI przy tworzeniu strony WWW — bilans zalet i ograniczeń"
      subtitle="Gdzie sztuczna inteligencja przyspiesza pracę, a gdzie niezbędna jest kontrola programisty"
      ariaSummary="Zestawienie trzech zalet i trzech wad korzystania z AI przy tworzeniu strony internetowej. Zalety: szybka burza mózgów, porządkowanie notatek oraz wyłapywanie literówek. Wady: powtarzalne układy bez charakteru firmy, ukryte błędy i nadmiar kodu oraz brak rzetelnych testów dostępności WCAG 2.2 AA."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 244"
          className="w-full h-auto select-none"
        >
          {/* Nagłówki kolumn */}
          <text
            x="170"
            y="24"
            textAnchor="middle"
            className="fill-emerald-400 text-[12px] font-bold uppercase tracking-wider"
          >
            Gdzie AI pomaga (Zalety)
          </text>
          <text
            x="510"
            y="24"
            textAnchor="middle"
            className="fill-zinc-300 text-[12px] font-bold uppercase tracking-wider"
          >
            Gdzie AI zawodzi (Ryzyka)
          </text>

          {/* Pionowa oś podziału */}
          <line
            x1="340"
            y1="38"
            x2="340"
            y2="226"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {AI_PROS_CONS.map((row) => (
            <g
              key={row.id}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-3 opacity-0'
              } ${row.delayClass}`}
            >
              {/* Lewy kafelek: Zaleta */}
              <rect
                x="18"
                y={row.y}
                width="302"
                height="46"
                rx="10"
                className="fill-emerald-950/60 stroke-emerald-500/75"
                strokeWidth="1.5"
              />
              <text
                x="34"
                y={row.y + 27}
                className="fill-emerald-300 text-[12px] font-semibold"
              >
                {row.proText}
              </text>

              {/* Prawy kafelek: Wada */}
              <rect
                x="360"
                y={row.y}
                width="302"
                height="46"
                rx="10"
                className="fill-zinc-800/85 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <text
                x="376"
                y={row.y + 27}
                className="fill-zinc-200 text-[12px]"
              >
                {row.conText}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}