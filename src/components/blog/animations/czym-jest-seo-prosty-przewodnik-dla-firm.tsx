// src/components/blog/animations/czym-jest-seo-prosty-przewodnik-dla-firm.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface SeoFlowStep {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  cx: number;
  delayClass: string;
}

const SEO_FLOW_STEPS: readonly SeoFlowStep[] = [
  {
    id: 'seo-1',
    step: '01',
    title: 'Pytanie klienta',
    subtitle: 'Wpisuje usługę w Google',
    cx: 112,
    delayClass: 'delay-100',
  },
  {
    id: 'seo-2',
    step: '02',
    title: 'Czytelny kod i H1–H3',
    subtitle: 'Schema.org + 95+ pkt',
    cx: 340,
    delayClass: 'delay-350',
  },
  {
    id: 'seo-3',
    step: '03',
    title: 'Darmowe wejścia',
    subtitle: 'Top Google i Mapy firmy',
    cx: 568,
    delayClass: 'delay-600',
  },
];

export default function CzymJestSeoAnimation() {
  return (
    <BlogAnimationWrapper
      title="Jak działa SEO? Droga od pytania w Google do Twojej firmy"
      subtitle="Organiczna widoczność bez płacenia za każde kliknięcie w płatnych reklamach"
      ariaSummary="Schemat działania pozycjonowania SEO w trzech krokach: 01 Pytanie klienta wpisującego usługę w wyszukiwarkę Google, 02 Czytelny kod strony, nagłówki H1 do H3, dane Schema.org oraz szybkość 95+ punktów, 03 Darmowe wejścia z wysokich pozycji w Google i Mapach Google."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 220"
          className="w-full h-auto select-none"
        >
          {/* Animowana linia łącząca 3 etapy */}
          <line
            x1="112"
            y1="82"
            x2="568"
            y2="82"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="456"
            strokeDashoffset={isVisible ? '0' : '456'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {SEO_FLOW_STEPS.map((item, idx) => {
            const isLast = idx === SEO_FLOW_STEPS.length - 1;

            return (
              <g
                key={item.id}
                transform={`translate(${item.cx}, 82)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${item.delayClass}`}
              >
                <circle
                  r="30"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2.25"
                />
                <text
                  y="5"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[13px] font-extrabold'
                      : 'fill-emerald-300 text-[13px] font-bold'
                  }
                >
                  {item.step}
                </text>

                <rect
                  x="-96"
                  y="44"
                  width="192"
                  height="64"
                  rx="10"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  y="70"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-emerald-300 text-[12.5px] font-bold'
                      : 'fill-zinc-100 text-[12.5px] font-semibold'
                  }
                >
                  {item.title}
                </text>
                <text
                  y="90"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[11px]"
                >
                  {item.subtitle}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}