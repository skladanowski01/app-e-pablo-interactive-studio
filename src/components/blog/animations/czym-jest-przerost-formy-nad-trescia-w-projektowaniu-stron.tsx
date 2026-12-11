// src/components/blog/animations/czym-jest-przerost-formy-nad-trescia-w-projektowaniu-stron.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function CzymJestPrzerostFormyNadTresciaAnimation() {
  return (
    <BlogAnimationWrapper
      title="Przerost formy nad treścią kontra czytelny projekt oferty"
      subtitle="Dlaczego uporządkowany układ zdobywa więcej zapytań niż przeładowane fajerwerki"
      ariaSummary="Porównanie dwóch makiet stron internetowych: po lewej przerost formy nad treścią z ogromnym slajderem, ukrytym menu, wymyślną czcionką i brakiem widocznego kontaktu; po prawej zrównoważony projekt z konkretnym nagłówkiem oferty, jasnymi korzyściami i wyraźnym przyciskiem kontaktu zgodnym z WCAG 2.2 AA."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 268"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Przerost formy nad treścią */}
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
              height="228"
              rx="14"
              className="fill-zinc-900 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="146"
              y="28"
              textAnchor="middle"
              className="fill-zinc-300 text-[12.5px] font-semibold"
            >
              Przerost formy (fajerwerki)
            </text>

            {/* Wielki obraz bez komunikatu */}
            <rect
              x="18"
              y="44"
              width="256"
              height="96"
              rx="10"
              className="fill-zinc-800 stroke-zinc-600"
              strokeDasharray="4 4"
            />
            <text
              x="146"
              y="88"
              textAnchor="middle"
              className="fill-zinc-400 text-[11.5px]"
            >
              Ciężkie wideo / slajder 100% ekranu
            </text>
            <text
              x="146"
              y="106"
              textAnchor="middle"
              className="fill-amber-300 text-[11px]"
            >
              Brak jasnej informacji, co robi firma
            </text>

            {/* Schowana treść i niski kontrast */}
            <rect
              x="18"
              y="152"
              width="120"
              height="26"
              rx="6"
              className="fill-zinc-800"
            />
            <text x="78" y="169" textAnchor="middle" className="fill-zinc-400 text-[10.5px]">
              Ukryte menu
            </text>

            <rect
              x="154"
              y="152"
              width="120"
              height="26"
              rx="6"
              className="fill-zinc-800"
            />
            <text x="214" y="169" textAnchor="middle" className="fill-zinc-400 text-[10.5px]">
              Słaby kontrast
            </text>

            <text
              x="146"
              y="206"
              textAnchor="middle"
              className="fill-zinc-400 text-[11.5px]"
            >
              Efekt: klient wraca do Google po 5 s
            </text>
          </g>

          {/* ŚRODKOWY SEPARATOR */}
          <line
            x1="340"
            y1="30"
            x2="340"
            y2="238"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* PRAWA STRONA: Forma służąca treści */}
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
              height="228"
              rx="14"
              className="fill-emerald-950/35 stroke-emerald-500/80"
              strokeWidth="1.75"
            />
            <text
              x="146"
              y="28"
              textAnchor="middle"
              className="fill-emerald-300 text-[12.5px] font-bold"
            >
              Równowaga: forma wspiera treść
            </text>

            {/* Konkretny nagłówek */}
            <rect
              x="18"
              y="44"
              width="256"
              height="44"
              rx="8"
              className="fill-zinc-900 stroke-emerald-500/40"
            />
            <text x="32" y="64" className="fill-zinc-100 text-[12px] font-semibold">
              Konkretny nagłówek oferty (H1)
            </text>
            <text x="32" y="79" className="fill-zinc-300 text-[10.5px]">
              Od razu widać usługę, miasto i korzyść
            </text>

            {/* Cennik i dowody zaufania */}
            <rect
              x="18"
              y="98"
              width="256"
              height="38"
              rx="8"
              className="fill-zinc-900 stroke-zinc-700"
            />
            <text x="32" y="121" className="fill-zinc-200 text-[11.5px]">
              Jasne widełki cenowe i realizacje
            </text>

            {/* Wyraźny przycisk CTA */}
            <rect
              x="18"
              y="146"
              width="256"
              height="36"
              rx="8"
              className="fill-emerald-500"
            />
            <text
              x="146"
              y="168"
              textAnchor="middle"
              className="fill-zinc-950 text-[12px] font-bold"
            >
              Wyraźny kontakt (WCAG 2.2 AA)
            </text>

            <text
              x="146"
              y="206"
              textAnchor="middle"
              className="fill-emerald-300 text-[11.5px] font-semibold"
            >
              Efekt: zaufanie i telefon od klienta
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}