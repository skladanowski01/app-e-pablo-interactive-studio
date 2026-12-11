// src/components/blog/animations/dostepnosc-cyfrowa-wcag-2-2-aa-dla-kazdego.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface WcagPrinciple {
  id: string;
  number: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  delayClass: string;
}

const WCAG_PRINCIPLES: readonly WcagPrinciple[] = [
  {
    id: 'wcag-p1',
    number: '01',
    title: 'Postrzegalność',
    detail: 'Wysoki kontrast i opisy Alt zdjęć',
    x: 20,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'wcag-p2',
    number: '02',
    title: 'Funkcjonalność',
    detail: 'Pełna obsługa klawiaturą i fokus',
    x: 350,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'wcag-p3',
    number: '03',
    title: 'Zrozumiałość',
    detail: 'Prosty język i jasne komunikaty',
    x: 20,
    y: 146,
    delayClass: 'delay-400',
  },
  {
    id: 'wcag-p4',
    number: '04',
    title: 'Solidność',
    detail: 'Zgodność z czytnikami ekranu',
    x: 350,
    y: 146,
    delayClass: 'delay-550',
  },
];

export default function DostepnoscWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 fundamenty standardu dostępności cyfrowej WCAG 2.2 AA"
      subtitle="Projektowanie bez barier — wygoda dla seniorów, osób z niepełnosprawnościami i użytkowników smartfonów"
      ariaSummary="Diagram czterech fundamentów standardu WCAG 2.2 AA połączonych ze znakiem dostępności w centrum: 01 Postrzegalność (wysoki kontrast i opisy zdjęć Alt), 02 Funkcjonalność (pełna obsługa klawiaturą i widoczny fokus), 03 Zrozumiałość (prosty język i jasne komunikaty formularzy) oraz 04 Solidność (pełna zgodność z czytnikami ekranu i nowoczesnymi przeglądarkami)."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 262"
          className="w-full h-auto select-none"
        >
          {/* Linie łączące 4 fundamenty z centralnym węzłem WCAG */}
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

          {/* 4 kafelki zasad WCAG */}
          {WCAG_PRINCIPLES.map((item) => (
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
                {item.number}
              </text>
              <text
                x="72"
                y="43"
                className="fill-zinc-100 text-[13px] font-semibold"
              >
                {item.title}
              </text>
              <text x="72" y="63" className="fill-zinc-300 text-[11.5px]">
                {item.detail}
              </text>
            </g>
          ))}

          {/* Centralny węzeł WCAG 2.2 AA */}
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
              WCAG
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}