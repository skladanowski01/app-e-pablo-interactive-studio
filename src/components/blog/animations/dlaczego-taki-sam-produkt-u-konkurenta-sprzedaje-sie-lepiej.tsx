// src/components/blog/animations/dlaczego-taki-sam-produkt-u-konkurenta-sprzedaje-sie-lepiej.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface ConversionStep {
  id: string;
  step: string;
  title: string;
  detail: string;
  y: number;
  delayClass: string;
}

const CONVERSION_FUNNEL: readonly ConversionStep[] = [
  {
    id: 'conv-1',
    step: '01',
    title: 'Widoczność w Google (SEO + Schema.org)',
    detail: 'Klient najpierw trafia na stronę w pierwszej trójce wyników',
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'conv-2',
    step: '02',
    title: 'Otwarcie w ułamku sekundy (95+ pkt)',
    detail: 'Brak zacinania i pełna czytelność WCAG 2.2 AA na telefonie',
    y: 80,
    delayClass: 'delay-250',
  },
  {
    id: 'conv-3',
    step: '03',
    title: 'Konkretny cennik i zdjęcia realizacji',
    detail: 'Rozwiewa obawy klienta zanim pojawi się wątpliwość',
    y: 138,
    delayClass: 'delay-400',
  },
  {
    id: 'conv-4',
    step: '04',
    title: 'Kontakt w jednym kliknięciu',
    detail: 'Wyraźny numer telefonu i prosty formularz bez szukania',
    y: 196,
    delayClass: 'delay-550',
  },
];

export default function DlaczegoProduktKonkurentaSprzedajeSieLepiejAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 powody, dla których ten sam produkt sprzedaje się lepiej u konkurenta"
      subtitle="Sama pozycja w Google to dopiero początek — o zleceniu decyduje przejrzystość oferty na stronie"
      ariaSummary="Schemat czterech kroków zamieniających odwiedzającego w klienta na skutecznej stronie konkurenta: 01 Widoczność w Google dzięki SEO i Schema.org, 02 Natychmiastowe otwarcie na telefonie z wynikiem 95+ punktów i czytelnością WCAG 2.2 AA, 03 Konkretny cennik i zdjęcia realizacji budujące zaufanie oraz 04 Kontakt w jednym kliknięciu."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* Pionowa linia łącząca etapy */}
          <line
            x1="44"
            y1="44"
            x2="44"
            y2="218"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeDasharray="180"
            strokeDashoffset={isVisible ? '0' : '180'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {CONVERSION_FUNNEL.map((item, idx) => {
            const isLast = idx === CONVERSION_FUNNEL.length - 1;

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
                  cy="22"
                  r="18"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2"
                />
                <text
                  x="22"
                  y="26"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[11.5px] font-bold'
                      : 'fill-emerald-300 text-[11.5px] font-bold'
                  }
                >
                  {item.step}
                </text>

                <rect
                  x="54"
                  y="0"
                  width="582"
                  height="44"
                  rx="10"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  x="70"
                  y="19"
                  className={
                    isLast
                      ? 'fill-emerald-300 text-[12.5px] font-bold'
                      : 'fill-zinc-100 text-[12.5px] font-semibold'
                  }
                >
                  {item.title}
                </text>
                <text x="70" y="35" className="fill-zinc-300 text-[11px]">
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