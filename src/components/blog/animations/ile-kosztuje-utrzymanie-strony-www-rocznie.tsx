// src/components/blog/animations/ile-kosztuje-utrzymanie-strony-www-rocznie.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface AnnualCostBar {
  id: string;
  label: string;
  costPln: number;
  detail: string;
  isRecommended?: boolean;
  y: number;
  delayClass: string;
}

const ANNUAL_COSTS: readonly AnnualCostBar[] = [
  {
    id: 'cost-static',
    label: 'Lekka strona React / Next.js na własność',
    costPln: 150,
    detail: 'Tylko roczne odnowienie domeny .pl + darmowy szybki hosting chmurowy',
    isRecommended: true,
    y: 24,
    delayClass: 'delay-100',
  },
  {
    id: 'cost-builder',
    label: 'Kreator stron w abonamencie miesięcznym',
    costPln: 1200,
    detail: 'Ok. 80–120 zł co miesiąc przez cały okres działania firmy',
    y: 104,
    delayClass: 'delay-300',
  },
  {
    id: 'cost-wp-care',
    label: 'Tradycyjny hosting + opieka nad wtyczkami WordPress',
    costPln: 1800,
    detail: 'Odnowienie hostingu, aktualizacje wtyczek i kopie zapasowe',
    y: 184,
    delayClass: 'delay-500',
  },
];

export default function IleKosztujeUtrzymanieStronyAnimation() {
  return (
    <BlogAnimationWrapper
      title="Roczny koszt utrzymania strony WWW po jej uruchomieniu"
      subtitle="Porównanie stałych opłat rocznych dla różnych technologii (w złotych brutto)"
      ariaSummary="Wykres słupkowy porównujący roczne koszty utrzymania strony internetowej: lekka strona React i Next.js na własność to około 150 złotych rocznie za odnowienie samej domeny; kreator stron w abonamencie to około 1200 złotych rocznie; tradycyjny hosting z płatną opieką techniczną i aktualizacjami wtyczek WordPress to około 1800 złotych rocznie."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 260"
          className="w-full h-auto select-none"
        >
          {ANNUAL_COSTS.map((item) => {
            const barWidth = Math.max(
              38,
              Math.round((item.costPln / 2000) * 500)
            );

            return (
              <g key={item.id} transform={`translate(20, ${item.y})`}>
                <text
                  x="0"
                  y="14"
                  className="fill-zinc-100 text-[12px] font-semibold"
                >
                  {item.label}
                </text>

                <rect
                  x="0"
                  y="22"
                  width="500"
                  height="20"
                  rx="6"
                  className="fill-zinc-800"
                />

                <rect
                  x="0"
                  y="22"
                  width={isVisible ? barWidth : 0}
                  height="20"
                  rx="6"
                  className={`${
                    item.isRecommended ? 'fill-emerald-500' : 'fill-zinc-500'
                  } transition-[width] duration-700 ease-out motion-reduce:transition-none ${item.delayClass}`}
                />

                <text
                  x="516"
                  y="37"
                  className={
                    item.isRecommended
                      ? 'fill-emerald-400 text-[13.5px] font-bold'
                      : 'fill-zinc-300 text-[13.5px] font-semibold'
                  }
                >
                  ~{item.costPln} zł / rok
                </text>

                <text x="0" y="56" className="fill-zinc-300 text-[11px]">
                  {item.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}