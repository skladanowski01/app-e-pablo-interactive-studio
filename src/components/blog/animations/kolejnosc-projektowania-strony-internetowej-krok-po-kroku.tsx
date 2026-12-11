// src/components/blog/animations/kolejnosc-projektowania-strony-internetowej-krok-po-kroku.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface DesignSequenceStep {
  id: string;
  num: string;
  title: string;
  detail: string;
  y: number;
  delayClass: string;
}

const DESIGN_SEQUENCE: readonly DesignSequenceStep[] = [
  {
    id: 'seq-1',
    num: '01',
    title: 'Cel biznesowy i grupa odbiorców',
    detail: 'Ustalamy, co klient ma zrobić na stronie (telefon, formularz, wycena)',
    y: 18,
    delayClass: 'delay-100',
  },
  {
    id: 'seq-2',
    num: '02',
    title: 'Struktura podstron i treść oferty',
    detail: 'Porządkujemy nagłówki H1–H3 i główne argumenty przed rysowaniem',
    y: 72,
    delayClass: 'delay-200',
  },
  {
    id: 'seq-3',
    num: '03',
    title: 'Szkielet wygody (UX) dla smartfona i komputera',
    detail: 'Planujemy kolejność sekcji bez przeładowania i zbędnych pop-upów',
    y: 126,
    delayClass: 'delay-300',
  },
  {
    id: 'seq-4',
    num: '04',
    title: 'Oprawa wizualna (UI) z kontrolą WCAG 2.2 AA',
    detail: 'Dobieramy kolory, typografię i kontrast spełniający wymogi dostępności',
    y: 180,
    delayClass: 'delay-400',
  },
  {
    id: 'seq-5',
    num: '05',
    title: 'Czysty kod React / Next.js i start na 95+ pkt',
    detail: 'Programowanie, dane Schema.org, testy na telefonach i publikacja',
    y: 234,
    delayClass: 'delay-500',
  },
];

export default function KolejnoscProjektowaniaStronyAnimation() {
  return (
    <BlogAnimationWrapper
      title="Prawidłowa kolejność projektowania strony internetowej (5 kroków)"
      subtitle="Dlaczego zaczynamy od celu i struktury treści, a programowanie zostawiamy na finał"
      ariaSummary="Pionowa sekwencja pięciu kroków projektowania strony internetowej: 01 Cel biznesowy i grupa odbiorców, 02 Struktura podstron i treść oferty z nagłówkami H1 do H3, 03 Szkielet wygody UX dla smartfona i komputera, 04 Oprawa wizualna UI z kontrolą kontrastu WCAG 2.2 AA oraz 05 Czysty kod React i Next.js z wynikiem 95+ punktów."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 294"
          className="w-full h-auto select-none"
        >
          {/* Pionowa linia łącząca 5 kroków */}
          <line
            x1="44"
            y1="38"
            x2="44"
            y2="254"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeDasharray="220"
            strokeDashoffset={isVisible ? '0' : '220'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {DESIGN_SEQUENCE.map((item, idx) => {
            const isLast = idx === DESIGN_SEQUENCE.length - 1;

            return (
              <g
                key={item.id}
                transform={`translate(22, ${item.y})`}
                className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-4 opacity-0'
                } ${item.delayClass}`}
              >
                <circle
                  cx="22"
                  cy="21"
                  r="17"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2"
                />
                <text
                  x="22"
                  y="25"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[11px] font-extrabold'
                      : 'fill-emerald-300 text-[11px] font-bold'
                  }
                >
                  {item.num}
                </text>

                <rect
                  x="52"
                  y="0"
                  width="584"
                  height="42"
                  rx="9"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  x="68"
                  y="18"
                  className={
                    isLast
                      ? 'fill-emerald-300 text-[12px] font-bold'
                      : 'fill-zinc-100 text-[12px] font-semibold'
                  }
                >
                  {item.title}
                </text>
                <text x="68" y="34" className="fill-zinc-300 text-[10.5px]">
                  {item.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}