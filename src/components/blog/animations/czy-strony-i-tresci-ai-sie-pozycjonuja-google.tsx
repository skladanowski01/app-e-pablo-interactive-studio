// src/components/blog/animations/czy-strony-i-tresci-ai-sie-pozycjonuja-google.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function CzyStronyAiSiePozycjonujaAnimation() {
  return (
    <BlogAnimationWrapper
      title="Jak algorytm Google ocenia treści stworzone z pomocą AI?"
      subtitle="Zasada People-First: surowy automat kontra rzetelny materiał zweryfikowany przez człowieka"
      ariaSummary="Porównanie dwóch ścieżek oceny treści w wyszukiwarce Google: na górze masowy tekst wygenerowany przez AI bez autora i weryfikacji, który zatrzymuje się na niskiej widoczności; na dole treść wspierana przez AI, ale sprawdzona przez eksperta i wzbogacona o realne przykłady, która zdobywa wysokie pozycje w Google."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 256"
          className="w-full h-auto select-none"
        >
          {/* GÓRNA ŚCIEŻKA: Surowy tekst z generatora AI */}
          <g
            transform="translate(20, 20)"
            className={`transition-opacity duration-500 delay-100 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <rect
              width="640"
              height="94"
              rx="12"
              className="fill-zinc-800/75 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="20"
              y="28"
              className="fill-zinc-300 text-[12.5px] font-semibold"
            >
              Ścieżka 1: Surowy generator AI bez nadzoru człowieka
            </text>

            {/* Krok 1A */}
            <rect
              x="20"
              y="42"
              width="176"
              height="36"
              rx="8"
              className="fill-zinc-900 stroke-zinc-700"
            />
            <text x="108" y="64" textAnchor="middle" className="fill-zinc-300 text-[11.5px]">
              100 ogólnikowych tekstów
            </text>

            <line x1="196" y1="60" x2="232" y2="60" stroke="#71717a" strokeWidth="2" />

            {/* Krok 1B */}
            <rect
              x="232"
              y="42"
              width="176"
              height="36"
              rx="8"
              className="fill-zinc-900 stroke-zinc-700"
            />
            <text x="320" y="64" textAnchor="middle" className="fill-zinc-400 text-[11.5px]">
              Brak autora i doświadczenia
            </text>

            <line x1="408" y1="60" x2="444" y2="60" stroke="#71717a" strokeWidth="2" />

            {/* Rezultat 1 */}
            <rect
              x="444"
              y="42"
              width="176"
              height="36"
              rx="8"
              className="fill-zinc-900 stroke-amber-500/50"
            />
            <text x="532" y="64" textAnchor="middle" className="fill-amber-300 text-[11.5px] font-medium">
              Spadek i brak zaufania
            </text>
          </g>

          {/* DOLNA ŚCIEŻKA: Ludzka ekspertyza + wsparcie AI */}
          <g
            transform="translate(20, 136)"
            className={`transition-opacity duration-500 delay-300 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <rect
              width="640"
              height="100"
              rx="12"
              className="fill-emerald-950/35 stroke-emerald-500/80"
              strokeWidth="1.75"
            />
            <text
              x="20"
              y="28"
              className="fill-emerald-300 text-[12.5px] font-bold"
            >
              Ścieżka 2: Zasada People-First (Wiedza eksperta + porządek AI)
            </text>

            {/* Krok 2A */}
            <rect
              x="20"
              y="44"
              width="176"
              height="38"
              rx="8"
              className="fill-zinc-900 stroke-emerald-500/40"
            />
            <text x="108" y="67" textAnchor="middle" className="fill-zinc-100 text-[11.5px]">
              Własna praktyka i liczby
            </text>

            <line
              x1="196"
              y1="63"
              x2="232"
              y2="63"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="36"
              strokeDashoffset={isVisible ? '0' : '36'}
              className="transition-[stroke-dashoffset] duration-700 delay-400 ease-out motion-reduce:transition-none"
            />

            {/* Krok 2B */}
            <rect
              x="232"
              y="44"
              width="176"
              height="38"
              rx="8"
              className="fill-zinc-900 stroke-emerald-500/40"
            />
            <text x="320" y="67" textAnchor="middle" className="fill-zinc-100 text-[11.5px]">
              Kod React + WCAG 2.2 AA
            </text>

            <line
              x1="408"
              y1="63"
              x2="444"
              y2="63"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="36"
              strokeDashoffset={isVisible ? '0' : '36'}
              className="transition-[stroke-dashoffset] duration-700 delay-600 ease-out motion-reduce:transition-none"
            />

            {/* Rezultat 2 */}
            <rect
              x="444"
              y="44"
              width="176"
              height="38"
              rx="8"
              className="fill-emerald-500/20 stroke-emerald-400"
              strokeWidth="1.5"
            />
            <text x="532" y="67" textAnchor="middle" className="fill-emerald-300 text-[11.5px] font-bold">
              Top Google &amp; Cytowania AI
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}