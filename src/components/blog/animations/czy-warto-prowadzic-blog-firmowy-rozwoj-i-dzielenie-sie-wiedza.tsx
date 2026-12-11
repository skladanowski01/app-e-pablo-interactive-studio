// src/components/blog/animations/czy-warto-prowadzic-blog-firmowy-rozwoj-i-dzielenie-sie-wiedza.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface KnowledgeCycleNode {
  id: string;
  badge: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  delayClass: string;
}

const KNOWLEDGE_CYCLE: readonly KnowledgeCycleNode[] = [
  {
    id: 'cycle-1',
    badge: '1. Rozwój',
    title: 'Porządkujesz własny warsztat',
    detail: 'Tłumaczysz trudne tematy prosto',
    x: 24,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'cycle-2',
    badge: '2. Wsparcie',
    title: 'Pomagasz początkującym',
    detail: 'Dajesz realną wartość bez żargonu',
    x: 376,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'cycle-3',
    badge: '3. Zaufanie',
    title: 'Budujesz relację z odbiorcą',
    detail: 'Klient widzi Twoje podejście i empatię',
    x: 376,
    y: 164,
    delayClass: 'delay-400',
  },
  {
    id: 'cycle-4',
    badge: '4. Wzrost',
    title: 'Zyskujesz stałych klientów',
    detail: 'Wracają do Ciebie, gdy firma rośnie',
    x: 24,
    y: 164,
    delayClass: 'delay-550',
  },
];

export default function CzyWartoProwadzicBlogDzielenieWiedzaAnimation() {
  return (
    <BlogAnimationWrapper
      title="Koło zamachowe dzielenia się wiedzą na blogu firmowym"
      subtitle="Jak bezinteresowna pomoc osobom początkującym rozwija Ciebie i przyciąga klientów"
      ariaSummary="Diagram cyklu korzyści z prowadzenia bloga i dzielenia się wiedzą: krok 1 Rozwój — porządkujesz własny warsztat tłumacząc trudne tematy prostym językiem; krok 2 Wsparcie — pomagasz początkującym bez żargonu; krok 3 Zaufanie — budujesz relację z odbiorcą; krok 4 Wzrost — zyskujesz stałych klientów, którzy wracają wraz z rozwojem swojej firmy."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* Ramka łącząca 4 etapy w zamknięty obieg */}
          <rect
            x="164"
            y="64"
            width="352"
            height="140"
            rx="24"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.25"
            strokeDasharray="960"
            strokeDashoffset={isVisible ? '0' : '960'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {/* Centralny rdzeń: Baza wiedzy */}
          <g
            transform="translate(340, 134)"
            className={`transition-opacity duration-500 delay-300 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="42"
              className="fill-zinc-950 stroke-emerald-400"
              strokeWidth="2"
            />
            <text
              y="-4"
              textAnchor="middle"
              className="fill-emerald-300 text-[11.5px] font-bold"
            >
              BAZA
            </text>
            <text
              y="11"
              textAnchor="middle"
              className="fill-zinc-200 text-[11px]"
            >
              WIEDZY
            </text>
          </g>

          {/* 4 kafelki cyklu */}
          {KNOWLEDGE_CYCLE.map((node) => (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'scale-100 opacity-100'
                  : 'scale-95 opacity-0'
              } ${node.delayClass}`}
            >
              <rect
                width="280"
                height="78"
                rx="12"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <text
                x="14"
                y="22"
                className="fill-emerald-400 text-[11px] font-bold uppercase tracking-wider"
              >
                {node.badge}
              </text>
              <text
                x="14"
                y="43"
                className="fill-zinc-100 text-[13px] font-semibold"
              >
                {node.title}
              </text>
              <text
                x="14"
                y="62"
                className="fill-zinc-300 text-[11px]"
              >
                {node.detail}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}