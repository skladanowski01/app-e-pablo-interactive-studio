// src/components/blog/animations/czym-jest-react-proste-wyjasnienie-dla-klienta.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface ReactBrick {
  id: string;
  name: string;
  role: string;
  x: number;
  y: number;
  delayClass: string;
}

const REACT_COMPONENTS: readonly ReactBrick[] = [
  {
    id: 'brick-nav',
    name: '<Navbar />',
    role: 'Menu i szybki telefon',
    x: 24,
    y: 24,
    delayClass: 'delay-100',
  },
  {
    id: 'brick-offer',
    name: '<OfferCards />',
    role: 'Karty usług firmy',
    x: 364,
    y: 24,
    delayClass: 'delay-250',
  },
  {
    id: 'brick-calc',
    name: '<PriceCalc />',
    role: 'Kalkulator wyceny',
    x: 24,
    y: 174,
    delayClass: 'delay-400',
  },
  {
    id: 'brick-form',
    name: '<ContactForm />',
    role: 'Bezpieczny formularz',
    x: 364,
    y: 174,
    delayClass: 'delay-550',
  },
];

export default function CzymJestReactAnimation() {
  return (
    <BlogAnimationWrapper
      title="Jak działa React? Budowa strony z niezależnych klocków"
      subtitle="Zmiana lub aktualizacja jednego elementu nie psuje reszty witryny i nie wymaga przeładowania"
      ariaSummary="Diagram pokazujący architekturę biblioteki React jako czterech niezależnych komponentów (klocków): Navbar odpowiadający za menu i szybki telefon, OfferCards odpowiadający za karty usług, PriceCalc odpowiadający za kalkulator wyceny oraz ContactForm odpowiadający za formularz kontaktowy, połączonych ze wspólną stroną WWW w centrum."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 266"
          className="w-full h-auto select-none"
        >
          {/* Linie łączące 4 klocki z centralnym ekranem strony */}
          {REACT_COMPONENTS.map((brick) => {
            const startX = brick.x < 340 ? brick.x + 292 : brick.x;
            const startY = brick.y + 34;

            return (
              <line
                key={`wire-${brick.id}`}
                x1={startX}
                y1={startY}
                x2="340"
                y2="133"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="90"
                strokeDashoffset={isVisible ? '0' : '90'}
                className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${brick.delayClass}`}
              />
            );
          })}

          {/* Centralny węzeł: Strona WWW */}
          <g
            transform="translate(340, 133)"
            className={`transition-opacity duration-500 delay-200 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="46"
              className="fill-emerald-950/90 stroke-emerald-400"
              strokeWidth="2"
            />
            <text
              y="-4"
              textAnchor="middle"
              className="fill-emerald-300 text-[12px] font-bold"
            >
              REACT
            </text>
            <text
              y="12"
              textAnchor="middle"
              className="fill-zinc-200 text-[10.5px]"
            >
              Płynna strona
            </text>
          </g>

          {/* 4 niezależne komponenty */}
          {REACT_COMPONENTS.map((brick) => (
            <g
              key={brick.id}
              transform={`translate(${brick.x}, ${brick.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-3 opacity-0'
              } ${brick.delayClass}`}
            >
              <rect
                width="292"
                height="68"
                rx="12"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <text
                x="16"
                y="28"
                className="fill-emerald-400 font-mono text-[12.5px] font-bold"
              >
                {brick.name}
              </text>
              <text x="16" y="49" className="fill-zinc-200 text-[12px]">
                {brick.role}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}