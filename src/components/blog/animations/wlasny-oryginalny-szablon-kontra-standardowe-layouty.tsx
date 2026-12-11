// src/components/blog/animations/wlasny-oryginalny-szablon-kontra-standardowe-layouty.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function WlasnyOryginalnySzablonAnimation() {
  return (
    <BlogAnimationWrapper
      title="Standardowy układ z katalogu kontra oryginalny projekt dopasowany do firmy"
      subtitle="Dlaczego autorska struktura podstron pomaga wyróżnić się na tle lokalnej konkurencji"
      ariaSummary="Porównanie standardowego układu z katalogu po lewej stronie z oryginalnym projektem po prawej stronie. Standardowy layout to powtarzalny schemat używany przez dziesiątki firm w branży i zbędne puste sekcje. Oryginalny projekt to układ dopasowany do realnych pytań Twoich klientów, dedykowane narzędzia takie jak kalkulator wyceny oraz zapadający w pamięć minimalistyczny styl."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 250"
          className="w-full h-auto select-none"
        >
          {/* LEWA KARTA: Standardowy layout */}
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
              className="fill-zinc-900 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-zinc-300 text-[13px] font-semibold"
            >
              Standardowy layout z katalogu
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="72" className="fill-zinc-300 text-[11.5px]">
              • Identyczny układ jak u 10 konkurentów
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="122" className="fill-zinc-300 text-[11.5px]">
              • Zbędne bloki, których nie potrzebujesz
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="172" className="fill-zinc-300 text-[11.5px]">
              • Klient nie zapamiętuje nazwy firmy
            </text>
          </g>

          {/* SEPARATOR */}
          <line
            x1="340"
            y1="30"
            x2="340"
            y2="220"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* PRAWA KARTA: Własny oryginalny projekt */}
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
              className="fill-emerald-950/35 stroke-emerald-500/80"
              strokeWidth="1.75"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-emerald-300 text-[13px] font-bold"
            >
              Oryginalny projekt (E-Pablo)
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="72" className="fill-zinc-100 text-[11.5px]">
              ✓ Sekcje ułożone pod pytania Twoich klientów
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="122" className="fill-zinc-100 text-[11.5px]">
              ✓ Dedykowane kalkulatory i animacje SVG
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-emerald-500/20 stroke-emerald-400" />
            <text x="32" y="172" className="fill-emerald-300 text-[11.5px] font-semibold">
              ✓ 100% praw autorskich i spójny wizerunek
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}