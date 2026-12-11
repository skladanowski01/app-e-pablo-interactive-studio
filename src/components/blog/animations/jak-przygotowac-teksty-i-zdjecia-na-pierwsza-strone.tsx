// src/components/blog/animations/jak-przygotowac-teksty-i-zdjecia-na-pierwsza-strone.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface MaterialPackItem {
  id: string;
  step: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  delayClass: string;
}

const MATERIAL_PACK: readonly MaterialPackItem[] = [
  {
    id: 'mat-1',
    step: '01',
    title: 'Konkretny opis usług',
    detail: 'Co robisz, dla kogo i w jakim mieście',
    x: 20,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'mat-2',
    step: '02',
    title: '5 pytań od klientów',
    detail: 'Proste odpowiedzi na wątpliwości przed zakupem',
    x: 350,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'mat-3',
    step: '03',
    title: 'Autentyczne zdjęcia',
    detail: 'Jasne kadry realizacji lub biura (bez filtrów)',
    x: 20,
    y: 146,
    delayClass: 'delay-400',
  },
  {
    id: 'mat-4',
    step: '04',
    title: 'Dane kontaktowe i ceny',
    detail: 'Telefon, e-mail oraz orientacyjne widełki',
    x: 350,
    y: 146,
    delayClass: 'delay-550',
  },
];

export default function JakPrzygotowacTekstyIZdjeciaAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 rzeczy, które warto przygotować na pierwszą stronę WWW"
      subtitle="Nie musisz pisać wypracowań — wystarczą konkretne fakty i naturalne zdjęcia"
      ariaSummary="Diagram czterech elementów składających się na komplet materiałów na pierwszą stronę internetową: 01 Konkretny opis usług i lokalizacji firmy, 02 Pięć najczęstszych pytań klientów z prostymi odpowiedziami, 03 Autentyczne zdjęcia z pracy lub realizacji wykonane w świetle dziennym oraz 04 Dane kontaktowe i orientacyjne widełki cenowe."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 262"
          className="w-full h-auto select-none"
        >
          {/* Linie łączące 4 elementy z centralną paczką startową */}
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

          {MATERIAL_PACK.map((item) => (
            <g
              key={item.id}
              transform={`translate(${item.x}, ${item.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              } ${item.delayClass}`}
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
                {item.step}
              </text>
              <text
                x="72"
                y="43"
                className="fill-zinc-100 text-[13px] font-semibold"
              >
                {item.title}
              </text>
              <text x="72" y="63" className="fill-zinc-300 text-[11px]">
                {item.detail}
              </text>
            </g>
          ))}

          {/* Centralny węzeł */}
          <g
            transform="translate(340, 131)"
            className={`transition-opacity duration-500 delay-600 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="26"
              className="fill-emerald-500 stroke-zinc-950"
              strokeWidth="3"
            />
            <text
              y="4"
              textAnchor="middle"
              className="fill-zinc-950 text-[10px] font-extrabold"
            >
              START
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}