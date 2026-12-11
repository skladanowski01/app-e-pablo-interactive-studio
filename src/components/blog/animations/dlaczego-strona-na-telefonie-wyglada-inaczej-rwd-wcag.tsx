// src/components/blog/animations/dlaczego-strona-na-telefonie-wyglada-inaczej-rwd-wcag.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function DlaczegoStronaNaTelefonieRwdWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="Responsywność RWD i standard WCAG 2.2 AA na ekranie smartfona"
      subtitle="Jak 3 kolumny z monitora układają się w 1 wygodną kolumnę pod kciuk bez powiększania ekranu"
      ariaSummary="Diagram pokazujący dopasowanie responsywne RWD i WCAG 2.2 AA: po lewej ekran monitora z trzema kolumnami kart obok siebie; po prawej ekran smartfona, na którym te same trzy karty układają się pionowo jedna pod drugą w jednej kolumnie, a przycisk kontaktu ma minimalny wygodny rozmiar 44 na 44 piksele pod kciuk."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Monitor (Desktop) */}
          <g
            transform="translate(20, 22)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-100`}
          >
            <text
              x="165"
              y="16"
              textAnchor="middle"
              className="fill-zinc-300 text-[12px] font-semibold"
            >
              Monitor (układ poziomy 3 kolumny)
            </text>
            <rect
              x="0"
              y="28"
              width="330"
              height="168"
              rx="12"
              className="fill-zinc-950 stroke-zinc-700"
              strokeWidth="1.75"
            />
            {/* 3 kolumny obok siebie */}
            <rect x="16" y="48" width="92" height="86" rx="8" className="fill-zinc-800 stroke-zinc-600" />
            <text x="62" y="95" textAnchor="middle" className="fill-zinc-200 text-[11px]">Karta 1</text>

            <rect x="119" y="48" width="92" height="86" rx="8" className="fill-zinc-800 stroke-zinc-600" />
            <text x="165" y="95" textAnchor="middle" className="fill-zinc-200 text-[11px]">Karta 2</text>

            <rect x="222" y="48" width="92" height="86" rx="8" className="fill-zinc-800 stroke-zinc-600" />
            <text x="268" y="95" textAnchor="middle" className="fill-zinc-200 text-[11px]">Karta 3</text>

            <rect x="110" y="148" width="110" height="30" rx="7" className="fill-emerald-500" />
            <text x="165" y="167" textAnchor="middle" className="fill-zinc-950 text-[11px] font-bold">Kontakt</text>
          </g>

          {/* STRZAŁKA TRANSFORMACJI RWD */}
          <line
            x1="364"
            y1="132"
            x2="434"
            y2="132"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeDasharray="70"
            strokeDashoffset={isVisible ? '0' : '70'}
            className="transition-[stroke-dashoffset] duration-700 delay-300 ease-out motion-reduce:transition-none"
          />
          <polygon points="436,132 428,127 428,137" className="fill-emerald-400" />

          {/* PRAWA STRONA: Smartfon (1 kolumna + wygodny przycisk 44x44) */}
          <g
            transform="translate(454, 16)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-400`}
          >
            <text
              x="98"
              y="18"
              textAnchor="middle"
              className="fill-emerald-400 text-[12px] font-bold"
            >
              Smartfon (1 kolumna WCAG)
            </text>
            <rect
              x="28"
              y="28"
              width="140"
              height="212"
              rx="18"
              className="fill-zinc-950 stroke-emerald-500"
              strokeWidth="2"
            />

            {/* Karty ułożone pionowo jedna pod drugą */}
            <rect x="42" y="44" width="112" height="34" rx="6" className="fill-zinc-800 stroke-zinc-700" />
            <text x="98" y="65" textAnchor="middle" className="fill-zinc-200 text-[11px]">Karta 1 (100%)</text>

            <rect x="42" y="84" width="112" height="34" rx="6" className="fill-zinc-800 stroke-zinc-700" />
            <text x="98" y="105" textAnchor="middle" className="fill-zinc-200 text-[11px]">Karta 2 (100%)</text>

            <rect x="42" y="124" width="112" height="34" rx="6" className="fill-zinc-800 stroke-zinc-700" />
            <text x="98" y="145" textAnchor="middle" className="fill-zinc-200 text-[11px]">Karta 3 (100%)</text>

            {/* Przycisk pod kciuk >= 44px */}
            <rect x="42" y="170" width="112" height="44" rx="9" className="fill-emerald-500" />
            <text x="98" y="196" textAnchor="middle" className="fill-zinc-950 text-[11px] font-bold">
              Zadzwoń (44px+)
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}