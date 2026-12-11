// src/components/blog/animations/nawigacja-klawiatura-i-przyciski-wcag-2-2-aa.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface FocusControlNode {
  id: string;
  order: string;
  label: string;
  x: number;
  width: number;
  delayClass: string;
}

const FOCUS_SEQUENCE: readonly FocusControlNode[] = [
  { id: 'tab-1', order: 'Tab 1', label: 'Menu: Oferta', x: 36, width: 132, delayClass: 'delay-100' },
  { id: 'tab-2', order: 'Tab 2', label: 'Kalkulator', x: 192, width: 124, delayClass: 'delay-300' },
  { id: 'tab-3', order: 'Tab 3', label: 'Zadzwoń (44px+)', x: 340, width: 152, delayClass: 'delay-500' },
  { id: 'tab-4', order: 'Enter', label: 'Wyślij formularz', x: 516, width: 132, delayClass: 'delay-700' },
];

export default function NawigacjaKlawiaturaWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="Nawigacja klawiaturą i widoczny fokus (WCAG 2.2 AA)"
      subtitle="Logiczna kolejność przejść klawiszem Tab oraz bezpieczny rozmiar klikalny przycisków"
      ariaSummary="Schemat obsługi strony internetowej samą klawiaturą zgodnie ze standardem WCAG 2.2 AA: użytkownik przechodzi klawiszem Tab kolejno przez cztery elementy z wyraźną ramką fokusu — 1. Menu Oferta, 2. Kalkulator, 3. Przycisk Zadzwoń o wysokości minimum 44 pikseli oraz 4. Zatwierdzenie formularza klawiszem Enter."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 232"
          className="w-full h-auto select-none"
        >
          {/* Ramka paska nawigacyjnego */}
          <rect
            x="20"
            y="24"
            width="640"
            height="112"
            rx="14"
            className="fill-zinc-950 stroke-zinc-700"
            strokeWidth="1.5"
          />

          {/* Animowana linia ścieżki Tab */}
          <line
            x1="102"
            y1="82"
            x2="582"
            y2="82"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeDasharray="480"
            strokeDashoffset={isVisible ? '0' : '480'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {FOCUS_SEQUENCE.map((item, idx) => {
            const isActive = idx === 2;

            return (
              <g
                key={item.id}
                transform={`translate(${item.x}, 58)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${item.delayClass}`}
              >
                {/* Wyraźna obwódka focus-visible */}
                <rect
                  x="-4"
                  y="-4"
                  width={item.width + 8}
                  height="52"
                  rx="11"
                  fill="none"
                  stroke={isActive ? '#34d399' : '#10b981'}
                  strokeWidth={isActive ? '2.5' : '1.5'}
                  strokeDasharray={isActive ? undefined : '4 3'}
                />
                <rect
                  width={item.width}
                  height="44"
                  rx="8"
                  className={
                    isActive
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                />
                <text
                  x={item.width / 2}
                  y="26"
                  textAnchor="middle"
                  className={
                    isActive
                      ? 'fill-zinc-950 text-[11.5px] font-extrabold'
                      : 'fill-zinc-100 text-[11.5px] font-semibold'
                  }
                >
                  {item.label}
                </text>

                {/* Etykieta klawisza nad przyciskiem */}
                <text
                  x={item.width / 2}
                  y="-12"
                  textAnchor="middle"
                  className="fill-emerald-400 font-mono text-[10.5px] font-bold"
                >
                  {item.order}
                </text>
              </g>
            );
          })}

          {/* Dolne podsumowanie wymogów WCAG 2.2 AA */}
          <rect
            x="20"
            y="156"
            width="640"
            height="54"
            rx="10"
            className="fill-zinc-900 stroke-zinc-800"
            strokeWidth="1.25"
          />
          <text
            x="340"
            y="180"
            textAnchor="middle"
            className="fill-emerald-300 text-[12px] font-bold"
          >
            Wymóg WCAG 2.2 AA: min. 24×24 px (komfortowo 44×44 px pod kciuk)
          </text>
          <text
            x="340"
            y="198"
            textAnchor="middle"
            className="fill-zinc-300 text-[11px]"
          >
            Brak pułapek klawiatury • Zawsze widoczna ramka fokusu • Pełne etykiety pól
          </text>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}