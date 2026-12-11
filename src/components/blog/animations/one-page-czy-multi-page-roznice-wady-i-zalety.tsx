// src/components/blog/animations/one-page-czy-multi-page-roznice-wady-i-zalety.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function OnePageCzyMultiPagePorownanieAnimation() {
  return (
    <BlogAnimationWrapper
      title="Strona One Page kontra Multi Page — bezpośrednie porównanie"
      subtitle="Wybierz układ dopasowany do liczby usług i celów pozycjonowania w Google"
      ariaSummary="Porównanie dwóch typów stron internetowych: po lewej One Page czyli jedna długa strona główna pod jednym adresem URL, świetna na prosty start i jedną główną usługę; po prawej Multi Page czyli serwis wielostronicowy z osobnymi podstronami dla każdej usługi, realizacji i bloga, najlepszy pod szerokie SEO w Google."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 256"
          className="w-full h-auto select-none"
        >
          {/* LEWA KARTA: One Page */}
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
              height="216"
              rx="14"
              className="fill-zinc-900 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="30"
              textAnchor="middle"
              className="fill-zinc-100 text-[13.5px] font-bold"
            >
              One Page (1 adres URL)
            </text>

            <rect x="20" y="46" width="262" height="36" rx="8" className="fill-zinc-800 stroke-zinc-700" />
            <text x="34" y="68" className="fill-zinc-200 text-[11.5px]">
              ✓ Szybki start i niższy koszt budowy
            </text>

            <rect x="20" y="92" width="262" height="36" rx="8" className="fill-zinc-800 stroke-zinc-700" />
            <text x="34" y="114" className="fill-zinc-200 text-[11.5px]">
              ✓ Idealna dla 1 konkretnej usługi
            </text>

            <rect x="20" y="138" width="262" height="36" rx="8" className="fill-zinc-800/70 stroke-amber-500/40" />
            <text x="34" y="160" className="fill-amber-300 text-[11.5px]">
              − Ograniczona liczba fraz w Google
            </text>

            <text x="151" y="198" textAnchor="middle" className="fill-zinc-400 text-[11px]">
              Polecana na pierwszy test rynku
            </text>
          </g>

          {/* SEPARATOR */}
          <line
            x1="340"
            y1="30"
            x2="340"
            y2="226"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* PRAWA KARTA: Multi Page */}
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
              height="216"
              rx="14"
              className="fill-emerald-950/35 stroke-emerald-500/80"
              strokeWidth="1.75"
            />
            <text
              x="151"
              y="30"
              textAnchor="middle"
              className="fill-emerald-300 text-[13.5px] font-bold"
            >
              Multi Page (wiele podstron)
            </text>

            <rect x="20" y="46" width="262" height="36" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="34" y="68" className="fill-zinc-100 text-[11.5px]">
              ✓ Osobny adres URL na każdą usługę
            </text>

            <rect x="20" y="92" width="262" height="36" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="34" y="114" className="fill-zinc-100 text-[11.5px]">
              ✓ Miejsce na bloga i bazę wiedzy SEO
            </text>

            <rect x="20" y="138" width="262" height="36" rx="8" className="fill-emerald-500/20 stroke-emerald-400" />
            <text x="34" y="160" className="fill-emerald-300 text-[11.5px] font-semibold">
              ✓ Najlepsza skalowalność i widoczność
            </text>

            <text x="151" y="198" textAnchor="middle" className="fill-emerald-400 text-[11px] font-medium">
              Polecana dla rozwijających się firm
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}