// src/components/blog/animations/w-jakim-okresie-dzialania-firmy-najlepiej-zalozyc-strone-www.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface CompanyStageNode {
  id: string;
  stage: string;
  title: string;
  action: string;
  cx: number;
  delayClass: string;
}

const COMPANY_STAGES: readonly CompanyStageNode[] = [
  {
    id: 'cs-1',
    stage: 'Start (0–1 mies.)',
    title: 'Otwarcie firmy',
    action: 'Lekka strona + Google Firma',
    cx: 112,
    delayClass: 'delay-100',
  },
  {
    id: 'cs-2',
    stage: 'Rozwój (3–12 mies.)',
    title: 'Wyjście poza polecenia',
    action: 'Lokalne SEO i baza wiedzy',
    cx: 340,
    delayClass: 'delay-350',
  },
  {
    id: 'cs-3',
    stage: 'Skalowanie (1+ rok)',
    title: 'Nowe usługi i pakiety',
    action: 'Rozbudowa Multi Page + 95+ pkt',
    cx: 568,
    delayClass: 'delay-600',
  },
];

export default function WJakimOkresieZalozycStroneAnimation() {
  return (
    <BlogAnimationWrapper
      title="Kiedy najlepiej założyć stronę WWW? 3 momenty rozwoju firmy"
      subtitle="Im wcześniej domena zacznie pracować w Google, tym szybciej zbierasz organiczne zapytania"
      ariaSummary="Oś czasu trzech najlepszych momentów na uruchomienie strony internetowej: 1. Start (0 do 1 miesiąca od otwarcia firmy) — lekka strona na start połączona z wizytówką Google Firma; 2. Rozwój (3 do 12 miesięcy) — wyjście poza krąg poleceń dzięki lokalnemu SEO i poradnikom; 3. Skalowanie (powyżej 1 roku) — rozbudowa o nowe podstrony usług i interaktywne kalkulatory."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 226"
          className="w-full h-auto select-none"
        >
          <line
            x1="112"
            y1="72"
            x2="568"
            y2="72"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="456"
            strokeDashoffset={isVisible ? '0' : '456'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {COMPANY_STAGES.map((item, idx) => {
            const isLast = idx === COMPANY_STAGES.length - 1;

            return (
              <g
                key={item.id}
                transform={`translate(${item.cx}, 72)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${item.delayClass}`}
              >
                <rect
                  x="-56"
                  y="-18"
                  width="112"
                  height="36"
                  rx="18"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2"
                />
                <text
                  y="4"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[10.5px] font-extrabold'
                      : 'fill-emerald-300 text-[10.5px] font-bold'
                  }
                >
                  {item.stage}
                </text>

                <rect
                  x="-96"
                  y="36"
                  width="192"
                  height="74"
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
                  {item.title}
                </text>
                <text
                  y="84"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[11px]"
                >
                  {item.action}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}