// src/components/blog/animations/jak-google-rozpoznaje-czy-strona-jest-generowana-w-ai.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface AiDetectionSignal {
  id: string;
  code: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  delayClass: string;
}

const AI_DETECTION_SIGNALS: readonly AiDetectionSignal[] = [
  {
    id: 'sig-1',
    code: '01',
    title: 'Szablonowy styl i lanie wody',
    detail: 'Powtarzalne wstępy bez konkretnych liczb',
    x: 20,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'sig-2',
    code: '02',
    title: 'Brak sygnałów E-E-A-T',
    detail: 'Brak autora, lokalizacji i realizacji',
    x: 350,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'sig-3',
    code: '03',
    title: 'Hurtowa publikacja naraz',
    detail: 'Dziesiątki podobnych podstron w 1 dzień',
    x: 20,
    y: 146,
    delayClass: 'delay-400',
  },
  {
    id: 'sig-4',
    code: '04',
    title: 'Szybkie powroty (Pogo-sticking)',
    detail: 'Czytelnik wraca do Google po 5 sekundach',
    x: 350,
    y: 146,
    delayClass: 'delay-550',
  },
];

export default function JakGoogleRozpoznajeAiAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 sygnały, po których Google rozpoznaje masowe treści z AI"
      subtitle="Algorytmy oceniają wiarygodność autora (E-E-A-T) i zachowanie czytelnika na stronie"
      ariaSummary="Schemat czterech sygnałów analizowanych przez wyszukiwarkę Google w celu wykrycia masowych stron AI: 01 Szablonowy styl i lanie wody bez konkretnych danych, 02 Brak sygnałów E-E-A-T czyli brak prawdziwego autora i dowodów doświadczenia, 03 Hurtowa publikacja dziesiątek podstron naraz oraz 04 Szybkie powroty użytkowników do wyników Google."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 262"
          className="w-full h-auto select-none"
        >
          {/* Centralne linie analizy */}
          <line
            x1="175"
            y1="116"
            x2="340"
            y2="131"
            stroke="#f59e0b"
            strokeWidth="1.75"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-200 ease-out motion-reduce:transition-none"
          />
          <line
            x1="505"
            y1="116"
            x2="340"
            y2="131"
            stroke="#f59e0b"
            strokeWidth="1.75"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-300 ease-out motion-reduce:transition-none"
          />
          <line
            x1="175"
            y1="146"
            x2="340"
            y2="131"
            stroke="#f59e0b"
            strokeWidth="1.75"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-400 ease-out motion-reduce:transition-none"
          />
          <line
            x1="505"
            y1="146"
            x2="340"
            y2="131"
            stroke="#f59e0b"
            strokeWidth="1.75"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-500 ease-out motion-reduce:transition-none"
          />

          {/* 4 kafelki sygnałów */}
          {AI_DETECTION_SIGNALS.map((sig) => (
            <g
              key={sig.id}
              transform={`translate(${sig.x}, ${sig.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              } ${sig.delayClass}`}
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
                className="fill-amber-950/80 stroke-amber-500/60"
                strokeWidth="1.25"
              />
              <text
                x="36"
                y="52"
                textAnchor="middle"
                className="fill-amber-300 text-[14px] font-bold"
              >
                {sig.code}
              </text>
              <text
                x="72"
                y="43"
                className="fill-zinc-100 text-[12.5px] font-semibold"
              >
                {sig.title}
              </text>
              <text x="72" y="63" className="fill-zinc-300 text-[11px]">
                {sig.detail}
              </text>
            </g>
          ))}

          {/* Centralny radar Google */}
          <g
            transform="translate(340, 131)"
            className={`transition-opacity duration-500 delay-600 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="28"
              className="fill-zinc-950 stroke-amber-400"
              strokeWidth="2.5"
            />
            <text
              y="4"
              textAnchor="middle"
              className="fill-amber-300 text-[10px] font-bold"
            >
              GOOGLE
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}