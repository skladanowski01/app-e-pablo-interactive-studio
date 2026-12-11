// src/components/blog/animations/burza-mozgow-podczas-planowania-strony-internetowej.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface BrainstormNode {
  id: string;
  label: string;
  y: number;
  delayClass: string;
}

const RAW_IDEAS: readonly BrainstormNode[] = [
  { id: 'idea-1', label: 'Pytania z telefonu', y: 48, delayClass: 'delay-100' },
  { id: 'idea-2', label: 'Błędy konkurencji', y: 112, delayClass: 'delay-200' },
  { id: 'idea-3', label: 'Obawy przed ceną', y: 176, delayClass: 'delay-300' },
  { id: 'idea-4', label: 'Lokalne potrzeby', y: 240, delayClass: 'delay-400' },
];

const STRUCTURED_OUTCOMES: readonly BrainstormNode[] = [
  { id: 'out-1', label: '1. Jasna oferta główna', y: 68, delayClass: 'delay-500' },
  { id: 'out-2', label: '2. Kalkulator wyceny', y: 144, delayClass: 'delay-600' },
  { id: 'out-3', label: '3. Konkretne FAQ', y: 220, delayClass: 'delay-700' },
];

export default function BurzaMozgowPlanowanieAnimation() {
  return (
    <BlogAnimationWrapper
      title="Od chaosu pomysłów do konkretnej struktury strony"
      subtitle="Jak 1-godzinna burza mózgów zamienia luźne pytania klientów w przejrzyste sekcje witryny"
      ariaSummary="Diagram przepływu pokazujący, jak cztery surowe źródła pomysłów (pytania z telefonu, błędy konkurencji, obawy przed ceną i lokalne potrzeby) przechodzą przez filtr selekcji i zamieniają się w trzy uporządkowane elementy strony WWW: jasną ofertę główną, kalkulator wyceny oraz sekcję pytań i odpowiedzi FAQ."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 288"
          className="w-full h-auto select-none"
        >
          {/* Nagłówki kolumn nad diagramem */}
          <text
            x="95"
            y="18"
            textAnchor="middle"
            className="fill-zinc-400 text-[11px] font-semibold uppercase tracking-wider"
          >
            Surowe pomysły
          </text>
          <text
            x="340"
            y="18"
            textAnchor="middle"
            className="fill-emerald-400 text-[11px] font-semibold uppercase tracking-wider"
          >
            Selekcja UX
          </text>
          <text
            x="575"
            y="18"
            textAnchor="middle"
            className="fill-zinc-200 text-[11px] font-semibold uppercase tracking-wider"
          >
            Gotowe sekcje WWW
          </text>

          {/* Linie łączące lewe punkty z centralnym filtrem */}
          {RAW_IDEAS.map((idea) => (
            <path
              key={`left-path-${idea.id}`}
              d={`M 180 ${idea.y} C 235 ${idea.y}, 245 144, 292 144`}
              fill="none"
              stroke="#52525b"
              strokeWidth="2"
              strokeDasharray="160"
              strokeDashoffset={isVisible ? '0' : '160'}
              className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${idea.delayClass}`}
            />
          ))}

          {/* Linie łączące centralny filtr z gotowymi sekcjami po prawej */}
          {STRUCTURED_OUTCOMES.map((outcome) => (
            <path
              key={`right-path-${outcome.id}`}
              d={`M 388 144 C 430 144, 438 ${outcome.y}, 480 ${outcome.y}`}
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="160"
              strokeDashoffset={isVisible ? '0' : '160'}
              className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${outcome.delayClass}`}
            />
          ))}

          {/* Kolumna lewa: rozproszone notatki i pytania klientów */}
          {RAW_IDEAS.map((idea) => (
            <g
              key={idea.id}
              transform={`translate(10, ${idea.y - 20})`}
              className={`transition-opacity duration-500 motion-reduce:transition-none ${
                isVisible ? 'opacity-100' : 'opacity-0'
              } ${idea.delayClass}`}
            >
              <rect
                width="170"
                height="40"
                rx="10"
                className="fill-zinc-800/90 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <circle cx="16" cy="20" r="4" className="fill-zinc-400" />
              <text
                x="28"
                y="24"
                className="fill-zinc-200 text-[12px] font-medium"
              >
                {idea.label}
              </text>
            </g>
          ))}

          {/* Centrum: Węzeł priorytetyzacji i porządkowania */}
          <g
            transform="translate(340, 144)"
            className={`transition-opacity duration-500 delay-300 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="48"
              className="fill-zinc-950 stroke-emerald-500/40"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <circle
              r="38"
              className="fill-zinc-800 stroke-emerald-400"
              strokeWidth="2"
            />
            <text
              y="-4"
              textAnchor="middle"
              className="fill-emerald-400 text-[11px] font-bold"
            >
              FILTR
            </text>
            <text
              y="12"
              textAnchor="middle"
              className="fill-zinc-200 text-[10px] font-medium"
            >
              Priorytet
            </text>
          </g>

          {/* Kolumna prawa: uporządkowane sekcje strony WWW */}
          {STRUCTURED_OUTCOMES.map((outcome) => (
            <g
              key={outcome.id}
              transform={`translate(480, ${outcome.y - 22})`}
              className={`transition-opacity duration-500 motion-reduce:transition-none ${
                isVisible ? 'opacity-100' : 'opacity-0'
              } ${outcome.delayClass}`}
            >
              <rect
                width="190"
                height="44"
                rx="10"
                className="fill-emerald-950/70 stroke-emerald-500"
                strokeWidth="1.75"
              />
              <text
                x="16"
                y="26"
                className="fill-emerald-300 text-[12.5px] font-semibold"
              >
                {outcome.label}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}