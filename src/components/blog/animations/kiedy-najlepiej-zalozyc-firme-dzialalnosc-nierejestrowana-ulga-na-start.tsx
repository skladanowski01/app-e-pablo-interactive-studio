// src/components/blog/animations/kiedy-najlepiej-zalozyc-firme-dzialalnosc-nierejestrowana-ulga-na-start.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface BusinessRegistrationStep {
  id: string;
  badge: string;
  title: string;
  rule: string;
  detail: string;
  cx: number;
  delayClass: string;
}

const REGISTRATION_STEPS: readonly BusinessRegistrationStep[] = [
  {
    id: 'reg-1',
    badge: 'Etap 1',
    title: 'Działalność nierejestrowana',
    rule: 'Do 10 813,50 zł / kwartał',
    detail: 'Bez rejestracji i składek ZUS (2026)',
    cx: 112,
    delayClass: 'delay-100',
  },
  {
    id: 'reg-2',
    badge: 'Etap 2',
    title: 'Ulga na start (CEIDG)',
    rule: '6 pełnych miesięcy bez ZUS społ.',
    detail: 'Opłacasz tylko składkę zdrowotną',
    cx: 340,
    delayClass: 'delay-350',
  },
  {
    id: 'reg-3',
    badge: 'Etap 3',
    title: 'Preferencyjny ZUS',
    rule: 'Kolejne 24 miesiące ulgi',
    detail: 'Obniżone składki na rozwój firmy',
    cx: 568,
    delayClass: 'delay-600',
  },
];

export default function KiedyNajlepiejZalozycFirmeAnimation() {
  return (
    <BlogAnimationWrapper
      title="Bezpieczna ścieżka startu firmy w Polsce (zasady 2026)"
      subtitle="Od testowania pomysłu bez ZUS, przez Ulgę na start, aż po pełny rozwój działalności"
      ariaSummary="Oś czasu pokazująca trzy bezpieczne etapy zakładania firmy w Polsce według zasad z 2026 roku: Etap 1 to działalność nierejestrowana z kwartalnym limitem przychodów do 10 813,50 złotych bez rejestracji i składek ZUS; Etap 2 to rejestracja w CEIDG i Ulga na start zwalniająca ze składek społecznych ZUS przez 6 pełnych miesięcy; Etap 3 to Preferencyjny ZUS przez kolejne 24 miesiące."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 236"
          className="w-full h-auto select-none"
        >
          {/* Pozioma linia łącząca etapy */}
          <line
            x1="112"
            y1="72"
            x2="568"
            y2="72"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="456"
            strokeDashoffset={isVisible ? '0' : '456'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {REGISTRATION_STEPS.map((step, idx) => {
            const isLast = idx === REGISTRATION_STEPS.length - 1;

            return (
              <g
                key={step.id}
                transform={`translate(${step.cx}, 72)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${step.delayClass}`}
              >
                <circle
                  r="28"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2.25"
                />
                <text
                  y="4"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[11.5px] font-extrabold'
                      : 'fill-emerald-300 text-[11.5px] font-bold'
                  }
                >
                  {step.badge}
                </text>

                <rect
                  x="-102"
                  y="40"
                  width="204"
                  height="96"
                  rx="11"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  y="64"
                  textAnchor="middle"
                  className="fill-zinc-100 text-[12px] font-semibold"
                >
                  {step.title}
                </text>
                <text
                  y="85"
                  textAnchor="middle"
                  className="fill-emerald-400 text-[11.5px] font-bold"
                >
                  {step.rule}
                </text>
                <text
                  y="105"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[10.5px]"
                >
                  {step.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}