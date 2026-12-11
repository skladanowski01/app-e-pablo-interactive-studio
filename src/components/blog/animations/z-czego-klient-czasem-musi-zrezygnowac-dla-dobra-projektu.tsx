// src/components/blog/animations/z-czego-klient-czasem-musi-zrezygnowac-dla-dobra-projektu.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface SmartTradeOffRow {
  id: string;
  dropItem: string;
  gainItem: string;
  y: number;
  delayClass: string;
}

const SMART_TRADEOFFS: readonly SmartTradeOffRow[] = [
  {
    id: 'to-1',
    dropItem: '✕ Wyskakujący pop-up na start',
    gainItem: 'Spokojne czytanie oferty i zgodność z WCAG',
    y: 48,
    delayClass: 'delay-100',
  },
  {
    id: 'to-2',
    dropItem: '✕ Długa historia firmy na samej górze',
    gainItem: 'Natychmiastowa odpowiedź, w czym pomagasz',
    y: 102,
    delayClass: 'delay-250',
  },
  {
    id: 'to-3',
    dropItem: '✕ Ciężkie wideo z dźwiękiem w tle',
    gainItem: 'Szybkość 95+ pkt i oszczędność baterii',
    y: 156,
    delayClass: 'delay-400',
  },
  {
    id: 'to-4',
    dropItem: '✕ 10 pól w formularzu kontaktowym',
    gainItem: '2× więcej wysłanych zapytań od klientów',
    y: 210,
    delayClass: 'delay-550',
  },
];

export default function ZCzegoKlientMusiZrezygnowacAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 mądre rezygnacje, które zwiększają skuteczność strony WWW"
      subtitle="Czasami usunięcie jednego zbędnego elementu daje lepszy efekt niż dopisanie trzech nowych"
      ariaSummary="Zestawienie czterech elementów, z których warto zrezygnować dla dobra projektu strony internetowej: 1. Rezygnacja z wyskakujących pop-upów na start zapewnia spokojne czytanie i zgodność z WCAG; 2. Rezygnacja z długiej historii firmy na górze daje natychmiastową odpowiedź na problem klienta; 3. Rezygnacja z ciężkiego wideo w tle gwarantuje wynik 95+ punktów w PageSpeed; 4. Skrócenie formularza z 10 pól do 3–4 zwiększa liczbę wysłanych zapytań."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 266"
          className="w-full h-auto select-none"
        >
          <text
            x="155"
            y="24"
            textAnchor="middle"
            className="fill-zinc-400 text-[11px] font-semibold uppercase tracking-wider"
          >
            Z czego rezygnujemy
          </text>
          <text
            x="525"
            y="24"
            textAnchor="middle"
            className="fill-emerald-400 text-[11px] font-bold uppercase tracking-wider"
          >
            Co zyskuje Twoja firma
          </text>

          {SMART_TRADEOFFS.map((row) => (
            <g
              key={row.id}
              className={`transition-opacity duration-500 motion-reduce:transition-none ${
                isVisible ? 'opacity-100' : 'opacity-0'
              } ${row.delayClass}`}
            >
              <rect
                x="16"
                y={row.y}
                width="278"
                height="42"
                rx="9"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.25"
              />
              <text x="30" y={row.y + 25} className="fill-zinc-300 text-[11.5px]">
                {row.dropItem}
              </text>

              <line
                x1="302"
                y1={row.y + 21}
                x2="376"
                y2={row.y + 21}
                stroke="#10b981"
                strokeWidth="2.25"
                strokeDasharray="74"
                strokeDashoffset={isVisible ? '0' : '74'}
                className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${row.delayClass}`}
              />
              <polygon
                points={`378,${row.y + 21} 370,${row.y + 16} 370,${row.y + 26}`}
                className="fill-emerald-400"
              />

              <rect
                x="386"
                y={row.y}
                width="278"
                height="42"
                rx="9"
                className="fill-emerald-950/65 stroke-emerald-500/80"
                strokeWidth="1.5"
              />
              <text
                x="400"
                y={row.y + 25}
                className="fill-emerald-300 text-[11.5px] font-semibold"
              >
                {row.gainItem}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}
