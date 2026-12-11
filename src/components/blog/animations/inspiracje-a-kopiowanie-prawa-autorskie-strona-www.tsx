// src/components/blog/animations/inspiracje-a-kopiowanie-prawa-autorskie-strona-www.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function InspiracjeAKopiowaniePrawaAutorskieAnimation() {
  return (
    <BlogAnimationWrapper
      title="Legalna inspiracja kontra niedozwolone kopiowanie strony WWW"
      subtitle="Jak czerpać dobre wzorce z branży, zachowując 100% własnych praw autorskich"
      ariaSummary="Zestawienie porównujące legalną inspirację po lewej z niedozwolonym kopiowaniem po prawej. Legalna inspiracja obejmuje analizę układu i standardów branży, zaprojektowanie autorskiego interfejsu UI/UX od zera oraz użycie własnych tekstów i zdjęć. Niedozwolone kopiowanie to klonowanie cudzego układu 1 do 1, kopiowanie cudzych opisów oferty oraz pobieranie zdjęć z sieci bez licencji."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 250"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Legalna inspiracja */}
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
              className="fill-emerald-950/35 stroke-emerald-500/80"
              strokeWidth="1.75"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-emerald-300 text-[13px] font-bold"
            >
              ✓ Legalna inspiracja (Twój projekt)
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="72" className="fill-zinc-100 text-[11.5px]">
              • Podpatrzenie logicznej struktury sekcji
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="122" className="fill-zinc-100 text-[11.5px]">
              • Własny projekt graficzny i czysty kod
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="172" className="fill-zinc-100 text-[11.5px]">
              • Autorskie teksty i zdjęcia z licencją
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

          {/* PRAWA STRONA: Kopiowanie 1:1 (Ryzyko prawne) */}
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
              className="fill-zinc-900 stroke-rose-500/50"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-rose-300 text-[13px] font-bold"
            >
              ✕ Kopiowanie 1:1 (Naruszenie prawa)
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="72" className="fill-zinc-300 text-[11.5px]">
              • Klonowanie cudzego układu i kodu
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="122" className="fill-zinc-300 text-[11.5px]">
              • Przeklejanie opisów oferty konkurencji
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="172" className="fill-zinc-300 text-[11.5px]">
              • Zdjęcia z Google Grafika bez zgody
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}