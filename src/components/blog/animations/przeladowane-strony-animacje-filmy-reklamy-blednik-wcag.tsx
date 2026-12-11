// src/components/blog/animations/przeladowane-strony-animacje-filmy-reklamy-blednik-wcag.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function PrzeladowaneStronyBlednikWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="Ochrona wzroku i błędnika w standardzie WCAG 2.2 AA"
      subtitle="Porównanie strony przeładowanej bodźcami ze spokojnym projektem respektującym prefers-reduced-motion"
      ariaSummary="Porównanie wpływu animacji na komfort użytkownika: po lewej przeładowana strona z migającymi banerami, automatycznym wideo i gwałtownym ruchem paralaksy powodująca zmęczenie wzroku i zawroty głowy; po prawej strona zgodna z WCAG 2.2 AA ze spokojnym układem, brakiem migania powyżej 3 razy na sekundę oraz automatycznym wyłączeniem ruchu przy ustawieniu prefers-reduced-motion."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 250"
          className="w-full h-auto select-none"
        >
          {/* LEWA KARTA: Przeciążenie bodźcami */}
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
              className="fill-zinc-900 stroke-rose-500/50"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-rose-300 text-[13px] font-bold"
            >
              Przeładowana strona (Bariera)
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="72" className="fill-zinc-300 text-[11.5px]">
              • Auto-wideo i migające banery reklam
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="122" className="fill-zinc-300 text-[11.5px]">
              • Gwałtowne najazdy i paralaksa w tle
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="172" className="fill-zinc-300 text-[11.5px]">
              • Brak przycisku zatrzymania ruchu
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

          {/* PRAWA KARTA: Spokojny interfejs WCAG 2.2 AA */}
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
              Komfort WCAG 2.2 AA (E-Pablo)
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="72" className="fill-zinc-100 text-[11.5px]">
              ✓ Spokojne tło i zero migających reklam
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="122" className="fill-zinc-100 text-[11.5px]">
              ✓ Obsługa prefers-reduced-motion
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-emerald-500/20 stroke-emerald-400" />
            <text x="32" y="172" className="fill-emerald-300 text-[11.5px] font-semibold">
              ✓ Skupienie uwagi na treści i ofercie
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}