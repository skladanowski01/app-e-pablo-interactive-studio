// src/components/blog/animations/co-przedsiebiorca-zyskuje-majac-strone-internetowa.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface BusinessBenefit {
  id: string;
  metric: string;
  title: string;
  description: string;
  x: number;
  y: number;
  delayClass: string;
}

const BUSINESS_BENEFITS: readonly BusinessBenefit[] = [
  {
    id: 'benefit-time',
    metric: '24/7',
    title: 'Oszczędność czasu',
    description: 'Oferta i wycena odpowiadają za Ciebie',
    x: 20,
    y: 20,
    delayClass: 'delay-100',
  },
  {
    id: 'benefit-trust',
    metric: '+Zaufanie',
    title: 'Wyższa wiarygodność',
    description: 'Uczciwe stawki zamiast wojny cenowej',
    x: 344,
    y: 20,
    delayClass: 'delay-250',
  },
  {
    id: 'benefit-ownership',
    metric: '100%',
    title: 'Majątek na własność',
    description: 'Niezależność od algorytmów social media',
    x: 20,
    y: 136,
    delayClass: 'delay-400',
  },
  {
    id: 'benefit-wcag',
    metric: 'WCAG AA',
    title: 'Dostęp dla każdego',
    description: 'Wygoda na telefonie i dla seniorów',
    x: 344,
    y: 136,
    delayClass: 'delay-550',
  },
];

export default function CoPrzedsiebiorcaZyskujeAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 realne zyski przedsiębiorcy z własnej strony WWW"
      subtitle="Jak dobrze zaprojektowana witryna pracuje na Twoją firmę każdego dnia"
      ariaSummary="Diagram czterech kluczowych korzyści z posiadania własnej strony internetowej: 1. Praca 24 godziny na dobę i oszczędność czasu na powtarzalnych pytaniach, 2. Wyższa wiarygodność pozwalająca uczciwie wyceniać usługi, 3. Sto procent własności cyfrowej niezależnej od social mediów, 4. Dostępność WCAG 2.2 AA otwierająca firmę na wszystkich klientów."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 668 252"
          className="w-full h-auto select-none"
        >
          {/* Centralne linie krzyżowe łączące karty */}
          <line
            x1="334"
            y1="30"
            x2="334"
            y2="222"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <line
            x1="30"
            y1="126"
            x2="638"
            y2="126"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* 4 karty korzyści */}
          {BUSINESS_BENEFITS.map((benefit) => (
            <g
              key={benefit.id}
              transform={`translate(${benefit.x}, ${benefit.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'scale-100 opacity-100'
                  : 'scale-95 opacity-0'
              } ${benefit.delayClass}`}
            >
              <rect
                width="304"
                height="96"
                rx="14"
                className="fill-zinc-800/90 stroke-zinc-700"
                strokeWidth="1.5"
              />
              {/* Wyróżniona plakietka po lewej */}
              <rect
                x="14"
                y="18"
                width="76"
                height="60"
                rx="10"
                className="fill-emerald-950/90 stroke-emerald-500/70"
                strokeWidth="1.5"
              />
              <text
                x="52"
                y="53"
                textAnchor="middle"
                className="fill-emerald-400 text-[13px] font-bold"
              >
                {benefit.metric}
              </text>

              {/* Opis korzyści */}
              <text
                x="104"
                y="42"
                className="fill-zinc-100 text-[14px] font-semibold"
              >
                {benefit.title}
              </text>
              <text
                x="104"
                y="64"
                className="fill-zinc-300 text-[11.5px]"
              >
                {benefit.description}
              </text>
            </g>
          ))}

          {/* Centralny węzeł spinający */}
          <g
            transform="translate(334, 126)"
            className={`transition-opacity duration-500 delay-700 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="22"
              className="fill-zinc-950 stroke-emerald-400"
              strokeWidth="2"
            />
            <text
              y="4"
              textAnchor="middle"
              className="fill-emerald-400 text-[10px] font-bold"
            >
              WWW
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}