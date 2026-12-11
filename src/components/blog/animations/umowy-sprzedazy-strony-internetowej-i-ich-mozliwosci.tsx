// src/components/blog/animations/umowy-sprzedazy-strony-internetowej-i-ich-mozliwosci.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface ContractClause {
  id: string;
  num: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  delayClass: string;
}

const CONTRACT_CLAUSES: readonly ContractClause[] = [
  {
    id: 'con-1',
    num: '01',
    title: 'Forma rozliczenia',
    detail: 'Faktura B2B, umowa o dzieło lub Useme',
    x: 20,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'con-2',
    num: '02',
    title: 'Prawa autorskie na własność',
    detail: 'Przeniesienie majątkowych praw do kodu i grafiki',
    x: 350,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'con-3',
    num: '03',
    title: 'Płatność w przejrzystych etapach',
    detail: 'Start prac → akceptacja projektu → publikacja',
    x: 20,
    y: 146,
    delayClass: 'delay-400',
  },
  {
    id: 'con-4',
    num: '04',
    title: 'Domena i hosting na Twoje dane',
    detail: 'Pełna niezależność i dostęp do kont od 1. dnia',
    x: 350,
    y: 146,
    delayClass: 'delay-550',
  },
];

export default function UmowySprzedazyStronyWwwAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 kluczowe zapisy bezpiecznej umowy na stronę internetową"
      subtitle="Jak upewnić się, że po zapłacie witryna i kod źródłowy należą w 100% do Twojej firmy"
      ariaSummary="Diagram czterech filarów bezpiecznej umowy na stworzenie i sprzedaż strony WWW: 01 Forma rozliczenia (faktura B2B, umowa o dzieło lub platforma Useme), 02 Przeniesienie majątkowych praw autorskich do kodu i grafiki na zamawiającego, 03 Płatność podzielona na jasne etapy prac oraz 04 Domena i konto hostingowe zarejestrowane bezpośrednio na dane klienta."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 262"
          className="w-full h-auto select-none"
        >
          <line
            x1="175"
            y1="116"
            x2="340"
            y2="131"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-200 ease-out motion-reduce:transition-none"
          />
          <line
            x1="505"
            y1="116"
            x2="340"
            y2="131"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-300 ease-out motion-reduce:transition-none"
          />
          <line
            x1="175"
            y1="146"
            x2="340"
            y2="131"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-400 ease-out motion-reduce:transition-none"
          />
          <line
            x1="505"
            y1="146"
            x2="340"
            y2="131"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-500 ease-out motion-reduce:transition-none"
          />

          {CONTRACT_CLAUSES.map((clause) => (
            <g
              key={clause.id}
              transform={`translate(${clause.x}, ${clause.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              } ${clause.delayClass}`}
            >
              <rect
                width="310"
                height="94"
                rx="12"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <rect
                x="14"
                y="24"
                width="44"
                height="46"
                rx="9"
                className="fill-emerald-950/90 stroke-emerald-500/70"
                strokeWidth="1.25"
              />
              <text
                x="36"
                y="52"
                textAnchor="middle"
                className="fill-emerald-400 text-[14px] font-bold"
              >
                {clause.num}
              </text>
              <text
                x="72"
                y="43"
                className="fill-zinc-100 text-[12.5px] font-semibold"
              >
                {clause.title}
              </text>
              <text x="72" y="63" className="fill-zinc-300 text-[10.5px]">
                {clause.detail}
              </text>
            </g>
          ))}

          <g
            transform="translate(340, 131)"
            className={`transition-opacity duration-500 delay-600 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="28"
              className="fill-emerald-500 stroke-zinc-950"
              strokeWidth="3"
            />
            <text
              y="4"
              textAnchor="middle"
              className="fill-zinc-950 text-[10px] font-extrabold"
            >
              UMOWA
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}