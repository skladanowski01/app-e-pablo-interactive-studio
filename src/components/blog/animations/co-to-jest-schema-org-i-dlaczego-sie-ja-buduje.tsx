// src/components/blog/animations/co-to-jest-schema-org-i-dlaczego-sie-ja-buduje.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface SchemaTagNode {
  id: string;
  tag: string;
  meaning: string;
  x: number;
  y: number;
  lineX2: number;
  lineY2: number;
  delayClass: string;
}

const SCHEMA_NODES: readonly SchemaTagNode[] = [
  {
    id: 'schema-business',
    tag: 'LocalBusiness',
    meaning: 'Nazwa, telefon i miasto',
    x: 20,
    y: 24,
    lineX2: 266,
    lineY2: 112,
    delayClass: 'delay-100',
  },
  {
    id: 'schema-service',
    tag: 'Service',
    meaning: 'Konkretny zakres usług',
    x: 452,
    y: 24,
    lineX2: 414,
    lineY2: 112,
    delayClass: 'delay-200',
  },
  {
    id: 'schema-article',
    tag: 'Article',
    meaning: 'Poradniki i autor wiedzy',
    x: 20,
    y: 176,
    lineX2: 266,
    lineY2: 148,
    delayClass: 'delay-300',
  },
  {
    id: 'schema-faq',
    tag: 'FAQPage',
    meaning: 'Pytania i odpowiedzi w Google',
    x: 452,
    y: 176,
    lineX2: 414,
    lineY2: 148,
    delayClass: 'delay-400',
  },
];

export default function CoToJestSchemaOrgAnimation() {
  return (
    <BlogAnimationWrapper
      title="Wspólny słownik Schema.org łączący Twoją stronę z Google"
      subtitle="Jak precyzyjne etykiety ułatwiają wyszukiwarce, Mapom Google i asystentom AI zrozumienie oferty"
      ariaSummary="Diagram sieciowy ze słownikiem Schema.org w centrum, do którego podłączone są cztery etykiety opisujące zawartość strony: LocalBusiness (nazwa, telefon i miasto), Service (konkretny zakres usług), Article (poradniki i autor wiedzy) oraz FAQPage (pytania i odpowiedzi wyświetlane w wynikach Google)."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* Linie łączące etykiety z centralnym węzłem Schema.org */}
          {SCHEMA_NODES.map((node) => {
            const startX = node.x < 340 ? node.x + 208 : node.x;
            const startY = node.y + 32;

            return (
              <line
                key={`line-${node.id}`}
                x1={startX}
                y1={startY}
                x2={node.lineX2}
                y2={node.lineY2}
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="120"
                strokeDashoffset={isVisible ? '0' : '120'}
                className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${node.delayClass}`}
              />
            );
          })}

          {/* Centralny węzeł Schema.org */}
          <g
            transform="translate(340, 132)"
            className={`transition-opacity duration-500 delay-200 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="68"
              className="fill-zinc-950 stroke-emerald-500/35"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <circle
              r="54"
              className="fill-emerald-950/90 stroke-emerald-400"
              strokeWidth="2"
            />
            <text
              y="-6"
              textAnchor="middle"
              className="fill-emerald-300 text-[13px] font-bold"
            >
              Schema.org
            </text>
            <text
              y="12"
              textAnchor="middle"
              className="fill-zinc-200 text-[10.5px]"
            >
              Google • Mapy • AI
            </text>
          </g>

          {/* 4 kafelki etykiet Schema.org */}
          {SCHEMA_NODES.map((node) => (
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
                width="208"
                height="64"
                rx="12"
                className="fill-zinc-800/95 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <text
                x="14"
                y="26"
                className="fill-emerald-400 font-mono text-[12.5px] font-bold"
              >
                @{node.tag}
              </text>
              <text
                x="14"
                y="46"
                className="fill-zinc-200 text-[11.5px]"
              >
                {node.meaning}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}