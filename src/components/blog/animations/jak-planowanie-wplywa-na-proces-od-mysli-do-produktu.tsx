// src/components/blog/animations/jak-planowanie-wplywa-na-proces-od-mysli-do-produktu.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface PlanningStage {
  id: string;
  step: string;
  title: string;
  benefit: string;
  cx: number;
  delayClass: string;
}

const PLANNING_CHAIN: readonly PlanningStage[] = [
  {
    id: 'plan-1',
    step: '1. Myśl',
    title: 'Cel i plan',
    benefit: 'Jasny zakres i budżet',
    cx: 96,
    delayClass: 'delay-100',
  },
  {
    id: 'plan-2',
    step: '2. Szkic',
    title: 'Architektura UX',
    benefit: 'Logiczny układ sekcji',
    cx: 260,
    delayClass: 'delay-250',
  },
  {
    id: 'plan-3',
    step: '3. Kod',
    title: 'Czysty React',
    benefit: 'WCAG AA + 95+ pkt',
    cx: 424,
    delayClass: 'delay-400',
  },
  {
    id: 'plan-4',
    step: '4. Efekt',
    title: 'Gotowy produkt',
    benefit: 'Gotowy na rozwój firmy',
    cx: 588,
    delayClass: 'delay-550',
  },
];

export default function JakPlanowanieWplywaNaProcesAnimation() {
  return (
    <BlogAnimationWrapper
      title="Od pierwszej myśli do gotowej strony: jak planowanie chroni kod i budżet"
      subtitle="Każda godzina dobrego planowania oszczędza kilka godzin poprawek na etapie programowania"
      ariaSummary="Diagram czterech etapów procesu od pomysłu do gotowego produktu: 1. Myśl — określenie celu i jasnego zakresu budżetu; 2. Szkic — zaprojektowanie architektury UX i logicznego układu sekcji; 3. Kod — napisanie czystego kodu React z wbudowanym WCAG 2.2 AA i wynikiem 95+ punktów; 4. Efekt — gotowy produkt przygotowany na dalszy rozwój firmy."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 684 226"
          className="w-full h-auto select-none"
        >
          {/* Animowana linia łącząca 4 etapy */}
          <line
            x1="96"
            y1="72"
            x2="588"
            y2="72"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="492"
            strokeDashoffset={isVisible ? '0' : '492'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {PLANNING_CHAIN.map((stage, idx) => {
            const isLast = idx === PLANNING_CHAIN.length - 1;

            return (
              <g
                key={stage.id}
                transform={`translate(${stage.cx}, 72)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${stage.delayClass}`}
              >
                <rect
                  x="-42"
                  y="-18"
                  width="84"
                  height="36"
                  rx="18"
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
                      ? 'fill-zinc-950 text-[11px] font-extrabold'
                      : 'fill-emerald-300 text-[11px] font-bold'
                  }
                >
                  {stage.step}
                </text>

                <rect
                  x="-72"
                  y="32"
                  width="144"
                  height="82"
                  rx="10"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  y="60"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-emerald-300 text-[12px] font-bold'
                      : 'fill-zinc-100 text-[12px] font-semibold'
                  }
                >
                  {stage.title}
                </text>
                <text
                  y="80"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[10.5px]"
                >
                  {stage.benefit}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}