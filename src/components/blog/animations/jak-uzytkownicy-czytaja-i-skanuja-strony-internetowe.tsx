// src/components/blog/animations/jak-uzytkownicy-czytaja-i-skanuja-strony-internetowe.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function JakUzytkownicySkanujaStronyAnimation() {
  return (
    <BlogAnimationWrapper
      title="Jak wzrok użytkownika skanuje ekran? Wzorzec litery F i litery Z"
      subtitle="Odwiedzający nie czytają od deski do deski — wyłapują nagłówki, punkty i przyciski"
      ariaSummary="Porównanie dwóch wzorców skanowania stron internetowych wzrokiem: po lewej wzorzec litery F stosowany podczas przeglądania ofert i artykułów (dwa poziome ruchy po nagłówkach na górze oraz pionowe skanowanie lewej krawędzi tekstu); po prawej wzorzec litery Z stosowany na stronach głównych (od logo w lewym górnym rogu do menu po prawej, po przekątnej przez główną obietnicę oferty do przycisku kontaktu w prawym dolnym rogu)."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* LEWA KARTA: Wzorzec litery F */}
          <g transform="translate(20, 20)">
            <rect
              width="302"
              height="224"
              rx="14"
              className="fill-zinc-950 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="28"
              textAnchor="middle"
              className="fill-emerald-400 text-[12.5px] font-bold"
            >
              Wzorzec F (Oferty i artykuły)
            </text>

            {/* Symulowane wiersze tekstu w tle */}
            <rect x="34" y="48" width="234" height="14" rx="4" className="fill-zinc-800" />
            <rect x="34" y="76" width="210" height="10" rx="3" className="fill-zinc-800/80" />
            <rect x="34" y="98" width="180" height="12" rx="4" className="fill-zinc-800" />
            <rect x="34" y="124" width="224" height="10" rx="3" className="fill-zinc-800/80" />
            <rect x="34" y="148" width="196" height="10" rx="3" className="fill-zinc-800/80" />
            <rect x="34" y="172" width="160" height="10" rx="3" className="fill-zinc-800/80" />

            {/* Animowana ścieżka wzroku F */}
            <path
              d="M 42 55 L 256 55 M 42 55 L 42 104 L 200 104 M 42 104 L 42 182"
              fill="none"
              stroke="#10b981"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="520"
              strokeDashoffset={isVisible ? '0' : '520'}
              className="transition-[stroke-dashoffset] duration-1000 delay-150 ease-out motion-reduce:transition-none"
            />

            <text
              x="151"
              y="208"
              textAnchor="middle"
              className="fill-zinc-300 text-[11px]"
            >
              Kluczowe słowa na początku nagłówków
            </text>
          </g>

          {/* PRAWA KARTA: Wzorzec litery Z */}
          <g transform="translate(358, 20)">
            <rect
              width="302"
              height="224"
              rx="14"
              className="fill-zinc-950 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="28"
              textAnchor="middle"
              className="fill-emerald-400 text-[12.5px] font-bold"
            >
              Wzorzec Z (Strona główna)
            </text>

            {/* Punkty układu strony głównej */}
            <rect x="32" y="46" width="64" height="20" rx="5" className="fill-zinc-800" />
            <text x="64" y="60" textAnchor="middle" className="fill-zinc-300 text-[10px]">Logo</text>

            <rect x="196" y="46" width="74" height="20" rx="5" className="fill-zinc-800" />
            <text x="233" y="60" textAnchor="middle" className="fill-zinc-300 text-[10px]">Menu</text>

            <rect x="66" y="96" width="170" height="34" rx="8" className="fill-zinc-900 stroke-zinc-700" />
            <text x="151" y="117" textAnchor="middle" className="fill-zinc-200 text-[11px]">Główna obietnica</text>

            <rect x="180" y="156" width="90" height="26" rx="7" className="fill-emerald-500/25 stroke-emerald-400" />
            <text x="225" y="173" textAnchor="middle" className="fill-emerald-300 text-[10.5px] font-bold">Kontakt</text>

            {/* Animowana ścieżka wzroku Z */}
            <path
              d="M 46 56 L 254 56 L 46 168 L 254 168"
              fill="none"
              stroke="#10b981"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="660"
              strokeDashoffset={isVisible ? '0' : '660'}
              className="transition-[stroke-dashoffset] duration-1000 delay-350 ease-out motion-reduce:transition-none"
            />

            <text
              x="151"
              y="208"
              textAnchor="middle"
              className="fill-zinc-300 text-[11px]"
            >
              Przycisk działania na końcu ścieżki wzroku
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}