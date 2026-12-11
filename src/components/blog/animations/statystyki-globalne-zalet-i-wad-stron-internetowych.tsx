// src/components/blog/animations/statystyki-globalne-zalet-i-wad-stron-internetowych.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface GlobalWebStat {
  id: string;
  label: string;
  value: number;
  detail: string;
  isPositive?: boolean;
  y: number;
  delayClass: string;
}

const GLOBAL_WEB_STATS: readonly GlobalWebStat[] = [
  {
    id: 'gstat-1',
    label: 'Konsumenci sprawdzający firmę w internecie przed zakupem',
    value: 81,
    detail: 'Zaleta: własna strona WWW natychmiast buduje zaufanie i wiarygodność',
    isPositive: true,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'gstat-2',
    label: 'Użytkownicy opuszczający stronę ładującą się dłużej niż 3 sekundy',
    value: 53,
    detail: 'Wada słabych stron: powolny szablon traci połowę odwiedzających na starcie',
    y: 102,
    delayClass: 'delay-300',
  },
  {
    id: 'gstat-3',
    label: 'Strony w globalnej sieci spełniające w pełni wymogi WCAG',
    value: 4,
    detail: 'Szansa dla Ciebie: wdrożenie WCAG 2.2 AA wyróżnia firmę na tle 96% rynku',
    isPositive: true,
    y: 182,
    delayClass: 'delay-500',
  },
];

export default function StatystykiZaletIWadStronAnimation() {
  return (
    <BlogAnimationWrapper
      title="Globalne statystyki stron internetowych: szanse i najczęstsze błędy"
      subtitle="Liczby pokazujące, dlaczego szybkość i dostępność decydują o sukcesie witryny"
      ariaSummary="Wykres słupkowy trzech globalnych statystyk dotyczących stron internetowych: 81 procent konsumentów sprawdza firmę w internecie przed zakupem; 53 procent użytkowników smartfonów opuszcza stronę ładującą się dłużej niż 3 sekundy; zaledwie około 4 procent witryn na świecie spełnia w pełni standardy dostępności WCAG, co daje ogromną przewagę dobrze zaprojektowanym stronom."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 256"
          className="w-full h-auto select-none"
        >
          {GLOBAL_WEB_STATS.map((stat) => {
            const barWidth = Math.max(24, Math.round((stat.value / 100) * 530));

            return (
              <g key={stat.id} transform={`translate(20, ${stat.y})`}>
                <text x="0" y="14" className="fill-zinc-100 text-[12px] font-semibold">
                  {stat.label}
                </text>

                <rect
                  x="0"
                  y="22"
                  width="530"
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
                    stat.isPositive ? 'fill-emerald-500' : 'fill-amber-400'
                  } transition-[width] duration-700 ease-out motion-reduce:transition-none ${stat.delayClass}`}
                />

                <text
                  x="546"
                  y="37"
                  className={
                    stat.isPositive
                      ? 'fill-emerald-400 text-[14px] font-bold'
                      : 'fill-amber-300 text-[14px] font-bold'
                  }
                >
                  {stat.value}%
                </text>

                <text x="0" y="56" className="fill-zinc-300 text-[11px]">
                  {stat.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}