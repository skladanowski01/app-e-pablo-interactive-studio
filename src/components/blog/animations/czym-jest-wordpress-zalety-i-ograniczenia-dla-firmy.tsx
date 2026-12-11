// src/components/blog/animations/czym-jest-wordpress-zalety-i-ograniczenia-dla-firmy.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function CzymJestWordpressAnimation() {
  return (
    <BlogAnimationWrapper
      title="WordPress w małej firmie — zalety na start kontra codzienne ograniczenia"
      subtitle="Dlaczego popularny system blogowy bywa wygodny przy prostym starcie, ale wymaga stałej opieki"
      ariaSummary="Diagram porównawczy dla systemu WordPress: po lewej zalety (znany panel administracyjny, szybkie uruchomienie gotowego motywu, duży wybór dodatków); po prawej ograniczenia dla firmy (konieczność ciągłych aktualizacji wtyczek, cięższy kod obciążający telefon oraz dodatkowe koszty opieki technicznej)."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 250"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Zalety WordPressa */}
          <g
            transform="translate(20, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-100`}
          >
            <rect
              width="302"
              height="210"
              rx="14"
              className="fill-emerald-950/35 stroke-emerald-500/70"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-emerald-300 text-[13px] font-bold"
            >
              Zalety WordPressa
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-900 stroke-zinc-700" />
            <text x="32" y="72" className="fill-zinc-100 text-[12px]">
              + Popularny panel edycji wpisów
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-900 stroke-zinc-700" />
            <text x="32" y="122" className="fill-zinc-100 text-[12px]">
              + Szybki start z gotowego szablonu
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-zinc-900 stroke-zinc-700" />
            <text x="32" y="172" className="fill-zinc-100 text-[12px]">
              + Duża baza gotowych rozszerzeń
            </text>
          </g>

          {/* ŚRODKOWY SEPARATOR */}
          <line
            x1="340"
            y1="30"
            x2="340"
            y2="220"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* PRAWA STRONA: Ograniczenia dla firmy */}
          <g
            transform="translate(358, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-300`}
          >
            <rect
              width="302"
              height="210"
              rx="14"
              className="fill-zinc-900 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-amber-300 text-[13px] font-bold"
            >
              Ograniczenia i koszty ukryte
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="72" className="fill-zinc-200 text-[12px]">
              − Stałe aktualizacje wtyczek i PHP
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="122" className="fill-zinc-200 text-[12px]">
              − Wolniejszy kod na smartfonach
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="172" className="fill-zinc-200 text-[12px]">
              − Trudniejsza zgodność z WCAG 2.2 AA
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}