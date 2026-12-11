// src/components/blog/animations/pierwsza-strona-www-i-google-firma-od-zera.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface ZeroToOnlineStep {
  id: string;
  step: string;
  title: string;
  detail: string;
  cx: number;
  delayClass: string;
}

const START_FROM_ZERO_STEPS: readonly ZeroToOnlineStep[] = [
  {
    id: 'z0-1',
    step: '01',
    title: 'Profil Firmy w Google',
    detail: 'Darmowa pinezka na Mapach i opinie',
    cx: 112,
    delayClass: 'delay-100',
  },
  {
    id: 'z0-2',
    step: '02',
    title: 'Lekka strona WWW',
    detail: 'Własna domena, WCAG AA i 95+ pkt',
    cx: 340,
    delayClass: 'delay-350',
  },
  {
    id: 'z0-3',
    step: '03',
    title: 'Pełna widoczność',
    detail: 'Spójne dane Schema.org i klienci',
    cx: 568,
    delayClass: 'delay-600',
  },
];

export default function PierwszaStronaGoogleFirmaAnimation() {
  return (
    <BlogAnimationWrapper
      title="Pierwsza strona WWW i Profil Firmy w Google od zera"
      subtitle="3 proste kroki, aby Twoja nowa firma była widoczna w wyszukiwarce i na Mapach Google"
      ariaSummary="Diagram startu obecności firmy w internecie od zera w trzech krokach: 01 Założenie darmowego Profilu Firmy w Google z pinezką na Mapach i opiniami, 02 Uruchomienie lekkiej strony internetowej na własnej domenie ze standardem WCAG 2.2 AA i wynikiem 95+ punktów, 03 Połączenie obu miejsc spójnymi danymi Schema.org dla pełnej widoczności."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 224"
          className="w-full h-auto select-none"
        >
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

          {START_FROM_ZERO_STEPS.map((item, idx) => {
            const isLast = idx === START_FROM_ZERO_STEPS.length - 1;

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
                  height="66"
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
                      ? 'fill-emerald-300 text-[12px] font-bold'
                      : 'fill-zinc-100 text-[12px] font-semibold'
                  }
                >
                  {item.title}
                </text>
                <text
                  y="90"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[11px]"
                >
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