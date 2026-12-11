// src/components/blog/animations/co-to-jest-ui-projektowanie-interfejsu-strony.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function CoToJestUiAnimation() {
  return (
    <BlogAnimationWrapper
      title="Anatomia czytelnego interfejsu użytkownika (UI)"
      subtitle="4 elementy wizualne, które budują zaufanie i wygodę czytania od pierwszej sekundy"
      ariaSummary="Makieta interfejsu użytkownika UI pokazująca podgląd karty strony internetowej po lewej stronie oraz cztery opisane warstwy projektowe po prawej: 1. Hierarchia typografii i czytelne nagłówki, 2. Kontrast kolorów zgodny z WCAG 2.2 AA, 3. Odstępy dające oczom oddech oraz 4. Wyraźny przycisk działania CTA."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 268"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Miniaturowy ekran interfejsu UI */}
          <g
            transform="translate(20, 18)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-100`}
          >
            <rect
              width="320"
              height="232"
              rx="14"
              className="fill-zinc-950 stroke-zinc-700"
              strokeWidth="1.75"
            />
            {/* Pasek przeglądarki */}
            <circle cx="20" cy="18" r="4" className="fill-zinc-600" />
            <circle cx="34" cy="18" r="4" className="fill-zinc-600" />
            <circle cx="48" cy="18" r="4" className="fill-emerald-500" />
            <line
              x1="0"
              y1="34"
              x2="320"
              y2="34"
              stroke="#27272a"
              strokeWidth="1.5"
            />

            {/* 1. Nagłówek typograficzny */}
            <rect
              x="22"
              y="52"
              width="210"
              height="16"
              rx="4"
              className="fill-zinc-100"
            />
            <rect
              x="22"
              y="76"
              width="160"
              height="10"
              rx="3"
              className="fill-zinc-400"
            />

            {/* 2. Sekcja z odstępami i wysokim kontrastem */}
            <rect
              x="22"
              y="104"
              width="276"
              height="52"
              rx="8"
              className="fill-zinc-900 stroke-zinc-800"
              strokeWidth="1.25"
            />
            <rect
              x="36"
              y="118"
              width="190"
              height="8"
              rx="3"
              className="fill-zinc-300"
            />
            <rect
              x="36"
              y="134"
              width="140"
              height="8"
              rx="3"
              className="fill-zinc-400"
            />

            {/* 3. Wyraźny przycisk CTA */}
            <rect
              x="22"
              y="174"
              width="148"
              height="38"
              rx="9"
              className="fill-emerald-500"
            />
            <text
              x="96"
              y="197"
              textAnchor="middle"
              className="fill-zinc-950 text-[12px] font-bold"
            >
              Zamów wycenę
            </text>
          </g>

          {/* Wskaźniki łączące makietę z opisami po prawej */}
          <line
            x1="240"
            y1="78"
            x2="386"
            y2="46"
            stroke="#10b981"
            strokeWidth="1.75"
            strokeDasharray="160"
            strokeDashoffset={isVisible ? '0' : '160'}
            className="transition-[stroke-dashoffset] duration-700 delay-200 ease-out motion-reduce:transition-none"
          />
          <line
            x1="318"
            y1="146"
            x2="386"
            y2="104"
            stroke="#10b981"
            strokeWidth="1.75"
            strokeDasharray="160"
            strokeDashoffset={isVisible ? '0' : '160'}
            className="transition-[stroke-dashoffset] duration-700 delay-300 ease-out motion-reduce:transition-none"
          />
          <line
            x1="318"
            y1="172"
            x2="386"
            y2="162"
            stroke="#10b981"
            strokeWidth="1.75"
            strokeDasharray="160"
            strokeDashoffset={isVisible ? '0' : '160'}
            className="transition-[stroke-dashoffset] duration-700 delay-400 ease-out motion-reduce:transition-none"
          />
          <line
            x1="190"
            y1="211"
            x2="386"
            y2="220"
            stroke="#10b981"
            strokeWidth="1.75"
            strokeDasharray="210"
            strokeDashoffset={isVisible ? '0' : '210'}
            className="transition-[stroke-dashoffset] duration-700 delay-500 ease-out motion-reduce:transition-none"
          />

          {/* PRAWA STRONA: 4 filary warstwy wizualnej UI */}
          <g
            transform="translate(386, 22)"
            className={`transition-opacity duration-500 delay-200 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <rect
              width="274"
              height="46"
              rx="10"
              className="fill-zinc-800/95 stroke-zinc-700"
              strokeWidth="1.25"
            />
            <text x="14" y="21" className="fill-emerald-400 text-[12px] font-bold">
              1. Hierarchia typografii
            </text>
            <text x="14" y="37" className="fill-zinc-300 text-[11px]">
              Wyraźne nagłówki i czytelny krój pisma
            </text>
          </g>

          <g
            transform="translate(386, 80)"
            className={`transition-opacity duration-500 delay-300 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <rect
              width="274"
              height="46"
              rx="10"
              className="fill-zinc-800/95 stroke-zinc-700"
              strokeWidth="1.25"
            />
            <text x="14" y="21" className="fill-emerald-400 text-[12px] font-bold">
              2. Kontrast WCAG 2.2 AA
            </text>
            <text x="14" y="37" className="fill-zinc-300 text-[11px]">
              Litery wyraźne także w pełnym słońcu
            </text>
          </g>

          <g
            transform="translate(386, 138)"
            className={`transition-opacity duration-500 delay-400 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <rect
              width="274"
              height="46"
              rx="10"
              className="fill-zinc-800/95 stroke-zinc-700"
              strokeWidth="1.25"
            />
            <text x="14" y="21" className="fill-emerald-400 text-[12px] font-bold">
              3. Odstępy i światło
            </text>
            <text x="14" y="37" className="fill-zinc-300 text-[11px]">
              Porządek wizualny bez ścisku na ekranie
            </text>
          </g>

          <g
            transform="translate(386, 196)"
            className={`transition-opacity duration-500 delay-500 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <rect
              width="274"
              height="46"
              rx="10"
              className="fill-emerald-950/70 stroke-emerald-500"
              strokeWidth="1.5"
            />
            <text x="14" y="21" className="fill-emerald-300 text-[12px] font-bold">
              4. Przycisk działania (CTA)
            </text>
            <text x="14" y="37" className="fill-zinc-200 text-[11px]">
              Wygodny cel pod kciuk na smartfonie
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}