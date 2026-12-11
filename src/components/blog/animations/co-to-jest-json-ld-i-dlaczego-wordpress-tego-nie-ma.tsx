// src/components/blog/animations/co-to-jest-json-ld-i-dlaczego-wordpress-tego-nie-ma.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function CoToJestJsonLdWordpressAnimation() {
  return (
    <BlogAnimationWrapper
      title="JSON-LD w kodzie strony: React / Next.js kontra czysty WordPress"
      subtitle="Jak wyszukiwarka Google odczytuje metryczkę Twojej firmy bez instalowania ciężkich wtyczek"
      ariaSummary="Diagram porównawczy pokazujący dwa podejścia do danych strukturalnych JSON-LD: po lewej czysty WordPress, który w standardzie nie posiada metryczki firmy i wymaga doklejania zewnętrznych wtyczek SEO obciążających stronę; po prawej dedykowana strona React i Next.js z wbudowanym, lekkim zapisem JSON-LD czytanym natychmiast przez Google."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Czysty WordPress */}
          <g
            transform="translate(18, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-100`}
          >
            <rect
              width="292"
              height="224"
              rx="14"
              className="fill-zinc-800/75 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="146"
              y="32"
              textAnchor="middle"
              className="fill-zinc-200 text-[13.5px] font-semibold"
            >
              Czysty WordPress (po instalacji)
            </text>

            {/* Krok pośredni 1: Brak JSON-LD */}
            <rect
              x="20"
              y="50"
              width="252"
              height="44"
              rx="8"
              className="fill-zinc-900 stroke-zinc-700"
              strokeWidth="1"
            />
            <text
              x="146"
              y="76"
              textAnchor="middle"
              className="fill-zinc-300 text-[12px]"
            >
              Brak wbudowanego JSON-LD
            </text>

            {/* Strzałka w dół */}
            <line
              x1="146"
              y1="94"
              x2="146"
              y2="112"
              stroke="#71717a"
              strokeWidth="2"
              strokeDasharray="3 3"
            />

            {/* Krok pośredni 2: Konieczność wtyczek */}
            <rect
              x="20"
              y="112"
              width="252"
              height="44"
              rx="8"
              className="fill-zinc-900 stroke-amber-500/50"
              strokeWidth="1.25"
            />
            <text
              x="146"
              y="138"
              textAnchor="middle"
              className="fill-amber-300 text-[12px] font-medium"
            >
              + Wtyczki SEO (dodatkowe skrypty)
            </text>

            {/* Rezultat po lewej */}
            <text
              x="146"
              y="184"
              textAnchor="middle"
              className="fill-zinc-400 text-[11.5px]"
            >
              Ryzyko konfliktów i wolniejsze
            </text>
            <text
              x="146"
              y="200"
              textAnchor="middle"
              className="fill-zinc-400 text-[11.5px]"
            >
              ładowanie na smartfonie
            </text>
          </g>

          {/* ŚRODKOWY SEPARATOR */}
          <line
            x1="340"
            y1="32"
            x2="340"
            y2="232"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* PRAWA STRONA: Dedykowany kod React / Next.js */}
          <g
            transform="translate(370, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-300`}
          >
            <rect
              width="292"
              height="224"
              rx="14"
              className="fill-emerald-950/35 stroke-emerald-500/80"
              strokeWidth="1.75"
            />
            <text
              x="146"
              y="32"
              textAnchor="middle"
              className="fill-emerald-300 text-[13.5px] font-bold"
            >
              Strona React / Next.js (E-Pablo)
            </text>

            {/* Wbudowany blok JSON-LD */}
            <rect
              x="20"
              y="50"
              width="252"
              height="68"
              rx="8"
              className="fill-zinc-950 stroke-emerald-500/50"
              strokeWidth="1.25"
            />
            <text
              x="34"
              y="72"
              className="fill-emerald-400 font-mono text-[11px] font-semibold"
            >
              {'{ "@type": "LocalBusiness",'}
            </text>
            <text
              x="42"
              y="89"
              className="fill-zinc-200 font-mono text-[11px]"
            >
              {'"areaServed": "Rzeszów",'}
            </text>
            <text
              x="42"
              y="106"
              className="fill-zinc-300 font-mono text-[11px]"
            >
              {'"standard": "WCAG 2.2 AA" }'}
            </text>

            {/* Animowana linia połączenia do Google */}
            <line
              x1="146"
              y1="118"
              x2="146"
              y2="146"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="28"
              strokeDashoffset={isVisible ? '0' : '28'}
              className="transition-[stroke-dashoffset] duration-700 delay-500 ease-out motion-reduce:transition-none"
            />

            {/* Bezpośredni odczyt przez Google */}
            <rect
              x="20"
              y="146"
              width="252"
              height="56"
              rx="8"
              className="fill-emerald-500/15 stroke-emerald-400"
              strokeWidth="1.5"
            />
            <text
              x="146"
              y="170"
              textAnchor="middle"
              className="fill-emerald-300 text-[12px] font-bold"
            >
              Natychmiastowy odczyt przez Google
            </text>
            <text
              x="146"
              y="188"
              textAnchor="middle"
              className="fill-zinc-200 text-[11px]"
            >
              0 wtyczek • Wynik 95+ pkt PageSpeed
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}