// src/components/blog/animations/ile-firm-korzysta-ze-stron-internetowych-statystyki-globalne.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface MarketStatRow {
  id: string;
  label: string;
  percentage: number;
  note: string;
  isHighlighted?: boolean;
  y: number;
  delayClass: string;
}

const MARKET_ADOPTION_STATS: readonly MarketStatRow[] = [
  {
    id: 'stat-global',
    label: 'Małe firmy posiadające własną stronę WWW (globalnie)',
    percentage: 73,
    note: 'ok. 27% wciąż działa bez strony — szansa na przewagę',
    isHighlighted: true,
    y: 24,
    delayClass: 'delay-100',
  },
  {
    id: 'stat-poland',
    label: 'Przedsiębiorstwa w Polsce z własną stroną WWW (dane GUS)',
    percentage: 71,
    note: '70,7% firm zatrudniających min. 10 osób',
    isHighlighted: true,
    y: 102,
    delayClass: 'delay-300',
  },
  {
    id: 'stat-cta',
    label: 'Strony małych firm bez wyraźnego przycisku kontaktu (CTA)',
    percentage: 70,
    note: 'prosty przycisk „Zadzwoń / Wyceń” od razu wyróżnia ofertę',
    y: 180,
    delayClass: 'delay-500',
  },
];

export default function IleFirmKorzystaZeStronAnimation() {
  return (
    <BlogAnimationWrapper
      title="Ile firm korzysta z własnych stron WWW? Kluczowe dane rynkowe"
      subtitle="Ponad 70% firm ma już witrynę, ale większość wciąż nie wykorzystuje jej pełnego potencjału"
      ariaSummary="Wykres słupkowy przedstawiający trzy wskaźniki rynkowe: 73 procent małych firm globalnie posiada własną stronę internetową, 71 procent przedsiębiorstw w Polsce według GUS prowadzi własną witrynę, a aż 70 procent stron małych firm nie ma wyraźnego przycisku zachęcającego klienta do kontaktu."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 256"
          className="w-full h-auto select-none"
        >
          {MARKET_ADOPTION_STATS.map((row) => {
            const barWidth = Math.round((row.percentage / 100) * 530);

            return (
              <g key={row.id} transform={`translate(20, ${row.y})`}>
                <text
                  x="0"
                  y="14"
                  className="fill-zinc-100 text-[12px] font-semibold"
                >
                  {row.label}
                </text>

                {/* Tor słupka */}
                <rect
                  x="0"
                  y="22"
                  width="530"
                  height="20"
                  rx="6"
                  className="fill-zinc-800"
                />

                {/* Animowany słupek wartości */}
                <rect
                  x="0"
                  y="22"
                  width={isVisible ? barWidth : 0}
                  height="20"
                  rx="6"
                  className={`${
                    row.isHighlighted ? 'fill-emerald-500' : 'fill-amber-400'
                  } transition-[width] duration-700 ease-out motion-reduce:transition-none ${row.delayClass}`}
                />

                {/* Wartość procentowa po prawej */}
                <text
                  x="546"
                  y="37"
                  className={
                    row.isHighlighted
                      ? 'fill-emerald-400 text-[14px] font-bold'
                      : 'fill-amber-300 text-[14px] font-bold'
                  }
                >
                  {row.percentage}%
                </text>

                {/* Komentarz pod słupkiem */}
                <text x="0" y="56" className="fill-zinc-300 text-[11px]">
                  {row.note}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}