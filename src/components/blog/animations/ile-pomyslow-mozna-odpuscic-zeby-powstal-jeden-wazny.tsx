// src/components/blog/animations/ile-pomyslow-mozna-odpuscic-zeby-powstal-jeden-wazny.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

const DROPPED_NOISE: readonly string[] = [
  'Wyskakujące pop-upy',
  'Latające napisy 3D',
  '5 kolorów przycisków',
  'Muzyka i wideo w tle',
];

export default function IlePomyslowOdpuscicJedenWaznyAnimation() {
  return (
    <BlogAnimationWrapper
      title="Zasada selekcji 90/10: odrzuć szum, wyeksponuj konkret"
      subtitle="Jak rezygnacja ze zbędnych ozdobników zwiększa czytelność i liczbę zapytań od klientów"
      ariaSummary="Schemat selekcji projektowej 90 na 10: po lewej stronie znajduje się dziesięć surowych pomysłów i rozpraszaczy, z których odrzucamy zbędne elementy takie jak wyskakujące pop-upy, latające napisy 3D, pięć kolorów przycisków czy muzyka w tle, aby po prawej stronie pozostał jeden kluczowy przekaz: jasna oferta i wyraźny przycisk kontaktu."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 250"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Odrzucone rozpraszacze */}
          <g
            transform="translate(20, 22)"
            className={`transition-opacity duration-500 delay-100 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <text
              x="120"
              y="16"
              textAnchor="middle"
              className="fill-zinc-400 text-[11px] font-semibold uppercase tracking-wider"
            >
              Odrzucone rozpraszacze (90%)
            </text>

            {DROPPED_NOISE.map((noise, idx) => (
              <g key={noise} transform={`translate(0, ${28 + idx * 44})`}>
                <rect
                  width="240"
                  height="34"
                  rx="8"
                  className="fill-zinc-900/70 stroke-zinc-800"
                  strokeDasharray="4 3"
                />
                <text
                  x="16"
                  y="21"
                  className="fill-zinc-400 text-[11.5px] line-through"
                >
                  {noise}
                </text>
              </g>
            ))}
          </g>

          {/* LEJEK SELEKCJI W CENTRUM */}
          <path
            d="M 278 64 L 382 110 L 382 146 L 278 192 Z"
            className="fill-zinc-800/80 stroke-emerald-500/60"
            strokeWidth="1.5"
          />
          <text
            x="328"
            y="132"
            textAnchor="middle"
            className="fill-emerald-400 text-[11px] font-bold"
          >
            FILTR UX
          </text>

          {/* Animowana strzałka do finalnego pomysłu */}
          <line
            x1="382"
            y1="128"
            x2="436"
            y2="128"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeDasharray="54"
            strokeDashoffset={isVisible ? '0' : '54'}
            className="transition-[stroke-dashoffset] duration-700 delay-300 ease-out motion-reduce:transition-none"
          />

          {/* PRAWA STRONA: Jeden najważniejszy komunikat */}
          <g
            transform="translate(438, 56)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'scale-100 opacity-100'
                : 'scale-95 opacity-0'
            } delay-400`}
          >
            <rect
              width="222"
              height="144"
              rx="14"
              className="fill-emerald-950/65 stroke-emerald-400"
              strokeWidth="2"
            />
            <text
              x="111"
              y="34"
              textAnchor="middle"
              className="fill-emerald-300 text-[13px] font-bold"
            >
              1 KLUCZOWY CEL
            </text>
            <text
              x="111"
              y="58"
              textAnchor="middle"
              className="fill-zinc-100 text-[12px]"
            >
              Konkretny problem klienta
            </text>
            <text
              x="111"
              y="76"
              textAnchor="middle"
              className="fill-zinc-100 text-[12px]"
            >
              + Twoje uczciwe rozwiązanie
            </text>
            <rect
              x="26"
              y="94"
              width="170"
              height="32"
              rx="8"
              className="fill-emerald-500"
            />
            <text
              x="111"
              y="114"
              textAnchor="middle"
              className="fill-zinc-950 text-[11.5px] font-bold"
            >
              Wyraźny kontakt 95+ pkt
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}