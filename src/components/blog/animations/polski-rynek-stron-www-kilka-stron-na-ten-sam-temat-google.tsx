// src/components/blog/animations/polski-rynek-stron-www-kilka-stron-na-ten-sam-temat-google.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface CompetitorRankingRow {
  id: string;
  position: string;
  name: string;
  scoreDetail: string;
  barWidth: number;
  isWinner?: boolean;
  y: number;
  delayClass: string;
}

const RANKING_COMPARISON: readonly CompetitorRankingRow[] = [
  {
    id: 'rank-1',
    position: '#1',
    name: 'Strona zoptymalizowana (React + Schema.org + WCAG AA)',
    scoreDetail: '98 pkt PageSpeed • lokalne podstrony i poradniki',
    barWidth: 500,
    isWinner: true,
    y: 22,
    delayClass: 'delay-150',
  },
  {
    id: 'rank-2',
    position: '#4',
    name: 'Przeciętna strona konkurencji na gotowym szablonie',
    scoreDetail: '58 pkt PageSpeed • brak danych strukturalnych',
    barWidth: 310,
    y: 102,
    delayClass: 'delay-350',
  },
  {
    id: 'rank-3',
    position: '#12',
    name: 'Przestarzała wizytówka niedostosowana do smartfona',
    scoreDetail: '34 pkt PageSpeed • trudna obsługa na telefonie',
    barWidth: 185,
    y: 182,
    delayClass: 'delay-550',
  },
];

export default function PolskiRynekKilkaStronGoogleAnimation() {
  return (
    <BlogAnimationWrapper
      title="Kilka firm z tej samej branży w jednym mieście — kogo Google stawia na #1?"
      subtitle="Wygrywa jakość techniczna, lokalny kontekst i pomocne treści dla użytkownika"
      ariaSummary="Wykres porównujący pozycjonowanie trzech lokalnych stron z tej samej branży w wyszukiwarce Google: na pozycji numer 1 znajduje się zoptymalizowana strona React z danymi Schema.org, wynikiem 98 punktów i poradnikami; na pozycji 4 przeciętna strona na gotowym szablonie z wynikiem 58 punktów; na pozycji 12 przestarzała wizytówka niedostosowana do smartfona."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 256"
          className="w-full h-auto select-none"
        >
          {RANKING_COMPARISON.map((row) => (
            <g key={row.id} transform={`translate(20, ${row.y})`}>
              <text
                x="0"
                y="14"
                className={
                  row.isWinner
                    ? 'fill-emerald-300 text-[12px] font-bold'
                    : 'fill-zinc-200 text-[12px] font-semibold'
                }
              >
                {row.name}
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
                width={isVisible ? row.barWidth : 0}
                height="20"
                rx="6"
                className={`${
                  row.isWinner ? 'fill-emerald-500' : 'fill-zinc-600'
                } transition-[width] duration-700 ease-out motion-reduce:transition-none ${row.delayClass}`}
              />

              <text
                x="516"
                y="37"
                className={
                  row.isWinner
                    ? 'fill-emerald-400 text-[14px] font-extrabold'
                    : 'fill-zinc-300 text-[13.5px] font-semibold'
                }
              >
                Pozycja {row.position}
              </text>

              <text x="0" y="56" className="fill-zinc-300 text-[11px]">
                {row.scoreDetail}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}