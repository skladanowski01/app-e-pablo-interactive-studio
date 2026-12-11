// src/components/blog/animations/czy-warto-na-start-zakladac-strone-internetowa.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface StartReasonNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  y: number;
  delayClass: string;
}

const START_REASONS: readonly StartReasonNode[] = [
  {
    id: 'start-1',
    step: '01',
    title: 'Weryfikacja po poleceniu',
    subtitle: '8 na 10 klientów sprawdza firmę w Google przed telefonem',
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'start-2',
    step: '02',
    title: 'Własne miejsce bez algorytmów',
    subtitle: 'Oferta i kontakt zawsze widoczne 24/7 na własnych zasadach',
    y: 80,
    delayClass: 'delay-250',
  },
  {
    id: 'start-3',
    step: '03',
    title: 'Lekki start bez abonamentu',
    subtitle: 'Prosta witryna na własność (95+ pkt i WCAG 2.2 AA)',
    y: 138,
    delayClass: 'delay-400',
  },
  {
    id: 'start-4',
    step: '04',
    title: 'Czas pracuje na Twoje SEO',
    subtitle: 'Domena buduje historię w Google od pierwszego dnia',
    y: 196,
    delayClass: 'delay-550',
  },
];

export default function CzyWartoNaStartStroneAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 powody, dla których warto mieć stronę WWW od pierwszego dnia"
      subtitle="Jak prosta, lekka witryna pomaga nowej firmie zdobywać zaufanie i klientów"
      ariaSummary="Diagram czterech filarów startu z własną stroną internetową: 01 Weryfikacja po poleceniu, ponieważ 8 na 10 klientów sprawdza firmę w Google przed telefonem; 02 Własne miejsce bez algorytmów social mediów; 03 Lekki start na własność bez abonamentu; 04 Czas pracujący na historię domeny w wyszukiwarce Google."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* Pionowa oś czasu łącząca kolejne powody */}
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

          {START_REASONS.map((reason, index) => {
            const isLast = index === START_REASONS.length - 1;

            return (
              <g
                key={reason.id}
                transform={`translate(22, ${reason.y})`}
                className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-4 opacity-0'
                } ${reason.delayClass}`}
              >
                {/* Kółko z numerem kroku */}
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
                  {reason.step}
                </text>

                {/* Kafelek z treścią */}
                <rect
                  x="54"
                  y="0"
                  width="582"
                  height="44"
                  rx="10"
                  className={
                    isLast
                      ? 'fill-emerald-950/60 stroke-emerald-500'
                      : 'fill-zinc-800/90 stroke-zinc-700'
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
                  {reason.title}
                </text>
                <text
                  x="70"
                  y="35"
                  className="fill-zinc-300 text-[11px]"
                >
                  {reason.subtitle}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}