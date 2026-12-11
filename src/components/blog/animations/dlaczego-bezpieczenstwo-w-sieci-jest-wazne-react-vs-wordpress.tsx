// src/components/blog/animations/dlaczego-bezpieczenstwo-w-sieci-jest-wazne-react-vs-wordpress.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function BezpieczenstwoReactVsWordpressAnimation() {
  return (
    <BlogAnimationWrapper
      title="Odporność na ataki: tradycyjny WordPress kontra statyczny React / Next.js"
      subtitle="Dlaczego brak publicznego panelu logowania, bazy danych i dziesiątek wtyczek chroni firmę"
      ariaSummary="Schemat porównujący bezpieczeństwo dwóch architektur: po lewej tradycyjny WordPress z trzema otwartymi punktami wejścia (panel wp-admin, baza danych SQL oraz zewnętrzne wtyczki narażone na boty); po prawej nowoczesna strona React i Next.js chroniona tarczą braku bazy na serwerze, braku podatnych wtyczek oraz szyfrowaniem HTTPS."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 256"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: WordPress (wiele punktów ataku) */}
          <g
            transform="translate(20, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-100`}
          >
            <rect
              width="292"
              height="216"
              rx="14"
              className="fill-zinc-900 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="146"
              y="30"
              textAnchor="middle"
              className="fill-zinc-200 text-[13px] font-semibold"
            >
              WordPress (3 punkty ryzyka)
            </text>

            <rect x="20" y="46" width="252" height="40" rx="8" className="fill-rose-950/40 stroke-rose-500/50" />
            <text x="34" y="70" className="fill-rose-200 text-[11.5px]">
              1. Publiczny panel /wp-admin
            </text>

            <rect x="20" y="96" width="252" height="40" rx="8" className="fill-rose-950/40 stroke-rose-500/50" />
            <text x="34" y="120" className="fill-rose-200 text-[11.5px]">
              2. Luki w nieaktualnych wtyczkach
            </text>

            <rect x="20" y="146" width="252" height="40" rx="8" className="fill-rose-950/40 stroke-rose-500/50" />
            <text x="34" y="170" className="fill-rose-200 text-[11.5px]">
              3. Otwarta baza danych SQL
            </text>
          </g>

          {/* ŚRODKOWY SEPARATOR */}
          <line
            x1="340"
            y1="30"
            x2="340"
            y2="226"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* PRAWA STRONA: React / Next.js (zamknięta tarcza) */}
          <g
            transform="translate(368, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-300`}
          >
            <rect
              width="292"
              height="216"
              rx="14"
              className="fill-emerald-950/35 stroke-emerald-500/80"
              strokeWidth="1.75"
            />
            <text
              x="146"
              y="30"
              textAnchor="middle"
              className="fill-emerald-300 text-[13px] font-bold"
            >
              React / Next.js (Tarcza Chmurowa)
            </text>

            <rect x="20" y="46" width="252" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="34" y="70" className="fill-zinc-100 text-[11.5px]">
              ✓ Brak panelu logowania na serwerze
            </text>

            <rect x="20" y="96" width="252" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="34" y="120" className="fill-zinc-100 text-[11.5px]">
              ✓ Zero zewnętrznych wtyczek CMS
            </text>

            <rect x="20" y="146" width="252" height="40" rx="8" className="fill-emerald-500/20 stroke-emerald-400" />
            <text x="34" y="170" className="fill-emerald-300 text-[11.5px] font-semibold">
              ✓ Szyfrowanie SSL i RODO formularzy
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}