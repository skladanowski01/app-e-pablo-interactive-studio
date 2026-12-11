// src/components/blog/animations/pagespeed-insights-95-punktow-szybkosc-strony.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

const CIRCLE_R = 46;
const CIRCLE_C = 2 * Math.PI * CIRCLE_R;

export default function Pagespeed95Animation() {
  const targetOffset = CIRCLE_C * (1 - 98 / 100);

  return (
    <BlogAnimationWrapper
      title="Zielona strefa 95+ punktów w Google PageSpeed Insights"
      subtitle="Jak 4 techniczne nawyki utrzymują najwyższą ocenę szybkości na smartfonie"
      ariaSummary="Wizualizacja wyniku 98 na 100 punktów w Google PageSpeed Insights po lewej stronie oraz czterech czynników, które zapewniają ten wynik po prawej: lekki kod React i Next.js bez kreatorów, obrazy w formacie WebP i AVIF, brak zbędnych wtyczek i skryptów śledzących oraz szybka sieć serwerów CDN."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 236"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Zegar wyniku 98 pkt */}
          <g transform="translate(126, 112)">
            <circle
              r={CIRCLE_R}
              className="fill-emerald-950/40 stroke-zinc-800"
              strokeWidth="8"
            />
            <circle
              r={CIRCLE_R}
              fill="none"
              stroke="#10b981"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCLE_C}
              strokeDashoffset={isVisible ? targetOffset : CIRCLE_C}
              transform="rotate(-90)"
              className="transition-[stroke-dashoffset] duration-1000 delay-150 ease-out motion-reduce:transition-none"
            />
            <text
              y="7"
              textAnchor="middle"
              className="fill-emerald-400 text-[24px] font-extrabold"
            >
              98
            </text>
            <text
              y="70"
              textAnchor="middle"
              className="fill-zinc-100 text-[12.5px] font-bold"
            >
              Wynik mobilny
            </text>
            <text
              y="88"
              textAnchor="middle"
              className="fill-emerald-400 text-[11px]"
            >
              Cel E-Pablo: 95+ pkt
            </text>
          </g>

          {/* PRAWA STRONA: 4 elementy składające się na wynik 95+ */}
          <g
            transform="translate(260, 22)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : 'translate-x-4 opacity-0'
            } delay-200`}
          >
            <rect width="400" height="40" rx="9" className="fill-zinc-900 stroke-zinc-700" />
            <text x="16" y="24" className="fill-zinc-100 text-[12px]">
              1. Czysty kod React / Next.js (bez ciężkich kreatorów)
            </text>

            <rect y="50" width="400" height="40" rx="9" className="fill-zinc-900 stroke-zinc-700" />
            <text x="16" y="74" className="fill-zinc-100 text-[12px]">
              2. Kompresja zdjęć do nowoczesnego formatu WebP / AVIF
            </text>

            <rect y="100" width="400" height="40" rx="9" className="fill-zinc-900 stroke-zinc-700" />
            <text x="16" y="124" className="fill-zinc-100 text-[12px]">
              3. Zero zbędnych wtyczek spowalniających procesor telefonu
            </text>

            <rect y="150" width="400" height="40" rx="9" className="fill-emerald-950/65 stroke-emerald-500/80" />
            <text x="16" y="174" className="fill-emerald-300 text-[12px] font-semibold">
              4. Stałe wymiary grafik — brak skakania ekranu (CLS = 0)
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}