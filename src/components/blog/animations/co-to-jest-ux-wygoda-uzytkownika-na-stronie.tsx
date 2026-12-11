// src/components/blog/animations/co-to-jest-ux-wygoda-uzytkownika-na-stronie.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface UxStep {
  id: string;
  step: string;
  label: string;
  cx: number;
  delayClass: string;
}

const GOOD_UX_STEPS: readonly UxStep[] = [
  { id: 'ux-1', step: '01', label: 'Jasny nagłówek', cx: 110, delayClass: 'delay-150' },
  { id: 'ux-2', step: '02', label: 'Konkretny cennik', cx: 340, delayClass: 'delay-350' },
  { id: 'ux-3', step: '03', label: 'Kontakt w 1 klik', cx: 570, delayClass: 'delay-550' },
];

export default function CoToJestUxAnimation() {
  return (
    <BlogAnimationWrapper
      title="Ścieżka użytkownika (UX): błądzenie kontra intuicyjny układ"
      subtitle="Dlaczego wygoda i porządek na stronie decydują o tym, czy odwiedzający zamieni się w klienta"
      ariaSummary="Diagram porównujący dwa doświadczenia użytkownika UX: na górze chaotyczna ścieżka na nieprzemyślanej stronie prowadząca od wejścia przez gąszcz zakładek do opuszczenia witryny; na dole prosta, intuicyjna ścieżka dobrego UX prowadząca w trzech krokach od jasnego nagłówka przez konkretny cennik do kontaktu jednym kliknięciem."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 260"
          className="w-full h-auto select-none"
        >
          {/* GÓRNA ŚCIEŻKA: Słaby UX (błądzenie i wyjście) */}
          <g
            className={`transition-opacity duration-500 delay-100 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <text
              x="24"
              y="26"
              className="fill-zinc-400 text-[11.5px] font-semibold uppercase tracking-wider"
            >
              Słaby UX: brak logiki i szukanie po omacku
            </text>

            {/* Zygzakowata ścieżka błądzenia */}
            <path
              d="M 70 68 L 195 44 L 315 88 L 445 48 L 575 72"
              fill="none"
              stroke="#71717a"
              strokeWidth="2"
              strokeDasharray="6 5"
            />

            <circle cx="70" cy="68" r="7" className="fill-zinc-500" />
            <text x="70" y="96" textAnchor="middle" className="fill-zinc-400 text-[11px]">
              Wejście
            </text>

            <circle cx="315" cy="88" r="7" className="fill-zinc-600" />
            <text x="315" y="112" textAnchor="middle" className="fill-zinc-400 text-[11px]">
              Gdzie jest oferta?
            </text>

            <rect
              x="530"
              y="52"
              width="126"
              height="36"
              rx="8"
              className="fill-zinc-800 stroke-zinc-600"
              strokeWidth="1.25"
            />
            <text
              x="593"
              y="74"
              textAnchor="middle"
              className="fill-zinc-300 text-[11.5px] font-medium"
            >
              Wyjście (Wstecz)
            </text>
          </g>

          {/* SEPARATOR */}
          <line
            x1="24"
            y1="132"
            x2="656"
            y2="132"
            stroke="#27272a"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* DOLNA ŚCIEŻKA: Dobry UX (prosta droga do celu) */}
          <text
            x="24"
            y="160"
            className="fill-emerald-400 text-[11.5px] font-semibold uppercase tracking-wider"
          >
            Dobry UX: naturalny krok po kroku
          </text>

          {/* Animowana prosta linia prowadząca użytkownika */}
          <line
            x1="110"
            y1="200"
            x2="570"
            y2="200"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="460"
            strokeDashoffset={isVisible ? '0' : '460'}
            className="transition-[stroke-dashoffset] duration-1000 delay-200 ease-out motion-reduce:transition-none"
          />

          {/* 3 kroki dobrego UX */}
          {GOOD_UX_STEPS.map((item, idx) => {
            const isLast = idx === GOOD_UX_STEPS.length - 1;

            return (
              <g
                key={item.id}
                transform={`translate(${item.cx}, 200)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${item.delayClass}`}
              >
                <circle
                  r="22"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2"
                />
                <text
                  y="4"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[12px] font-bold'
                      : 'fill-emerald-300 text-[12px] font-bold'
                  }
                >
                  {item.step}
                </text>
                <text
                  y="42"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-emerald-300 text-[12px] font-semibold'
                      : 'fill-zinc-200 text-[12px] font-medium'
                  }
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}