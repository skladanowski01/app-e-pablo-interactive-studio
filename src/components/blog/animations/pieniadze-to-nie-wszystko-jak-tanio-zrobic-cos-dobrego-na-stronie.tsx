// src/components/blog/animations/pieniadze-to-nie-wszystko-jak-tanio-zrobic-cos-dobrego-na-stronie.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface SmartBudgetRow {
  id: string;
  expensiveWay: string;
  smartWay: string;
  y: number;
  delayClass: string;
}

const SMART_BUDGET_PAIRS: readonly SmartBudgetRow[] = [
  {
    id: 'sb-1',
    expensiveWay: 'Droga agencja copywriterska',
    smartWay: 'Szczery opis Twojej pracy prostym językiem (0 zł)',
    y: 48,
    delayClass: 'delay-100',
  },
  {
    id: 'sb-2',
    expensiveWay: 'Katalogowe zdjęcia ze stocka',
    smartWay: 'Autentyczne kadry smartfonem w świetle dziennym (0 zł)',
    y: 106,
    delayClass: 'delay-250',
  },
  {
    id: 'sb-3',
    expensiveWay: 'Płatne kampanie reklamowe na ślepo',
    smartWay: 'Profil Firmy w Google + własne poradniki (0 zł)',
    y: 164,
    delayClass: 'delay-400',
  },
];

export default function PieniadzeToNieWszystkoTanioDobrzeAnimation() {
  return (
    <BlogAnimationWrapper
      title="Pieniądze to nie wszystko — jak małym kosztem zrobić świetną stronę WWW?"
      subtitle="Porównanie kosztownych nawyków z darmowymi działaniami, które budują większe zaufanie"
      ariaSummary="Zestawienie porównujące kosztowne rozwiązania po lewej z prostymi, darmowymi sposobami po prawej: 1. Zamiast drogiej agencji copywriterskiej — szczery opis Twojej pracy prostym językiem za 0 złotych; 2. Zamiast katalogowych zdjęć ze stocka — autentyczne kadry smartfonem w świetle dziennym za 0 złotych; 3. Zamiast płatnych reklam na ślepo — Profil Firmy w Google i własne poradniki za 0 złotych."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 232"
          className="w-full h-auto select-none"
        >
          <text
            x="146"
            y="24"
            textAnchor="middle"
            className="fill-zinc-400 text-[11px] font-semibold uppercase tracking-wider"
          >
            Niepotrzebny wydatek
          </text>
          <text
            x="505"
            y="24"
            textAnchor="middle"
            className="fill-emerald-400 text-[11px] font-bold uppercase tracking-wider"
          >
            Mądre, niskokosztowe podejście
          </text>

          {SMART_BUDGET_PAIRS.map((row) => (
            <g
              key={row.id}
              className={`transition-opacity duration-500 motion-reduce:transition-none ${
                isVisible ? 'opacity-100' : 'opacity-0'
              } ${row.delayClass}`}
            >
              <rect
                x="18"
                y={row.y}
                width="256"
                height="42"
                rx="9"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.25"
              />
              <text x="32" y={row.y + 25} className="fill-zinc-300 text-[11.5px]">
                {row.expensiveWay}
              </text>

              <line
                x1="282"
                y1={row.y + 21}
                x2="338"
                y2={row.y + 21}
                stroke="#10b981"
                strokeWidth="2.25"
                strokeDasharray="56"
                strokeDashoffset={isVisible ? '0' : '56'}
                className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${row.delayClass}`}
              />
              <polygon
                points={`340,${row.y + 21} 332,${row.y + 16} 332,${row.y + 26}`}
                className="fill-emerald-400"
              />

              <rect
                x="348"
                y={row.y}
                width="314"
                height="42"
                rx="9"
                className="fill-emerald-950/65 stroke-emerald-500/80"
                strokeWidth="1.5"
              />
              <text
                x="362"
                y={row.y + 25}
                className="fill-emerald-300 text-[11.5px] font-semibold"
              >
                {row.smartWay}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}