// src/components/blog/animations/co-jest-filarem-wydajnosci-strony-internetowej.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface PerformancePillar {
  id: string;
  number: string;
  title: string;
  detail: string;
  x: number;
  delayClass: string;
}

const PERFORMANCE_PILLARS: readonly PerformancePillar[] = [
  {
    id: 'pillar-1',
    number: '01',
    title: 'Minimalny JS',
    detail: 'Bez ciężkich wtyczek',
    x: 24,
    delayClass: 'delay-100',
  },
  {
    id: 'pillar-2',
    number: '02',
    title: 'SSR / Static',
    detail: 'Gotowy HTML z serwera',
    x: 184,
    delayClass: 'delay-200',
  },
  {
    id: 'pillar-3',
    number: '03',
    title: 'Lekkie media',
    detail: 'WebP i zero skoków CLS',
    x: 344,
    delayClass: 'delay-300',
  },
  {
    id: 'pillar-4',
    number: '04',
    title: 'Sieć CDN',
    detail: 'Szybki hosting blisko klienta',
    x: 504,
    delayClass: 'delay-400',
  },
];

export default function CoJestFilaremWydajnosciAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 filary stabilnej wydajności strony WWW"
      subtitle="Jak czysta architektura utrzymuje zielony wynik 95+ punktów w Google"
      ariaSummary="Diagram architektoniczny przedstawiający cztery filary wydajności (01 Minimalny JavaScript bez ciężkich wtyczek, 02 Gotowy HTML z serwera SSR i Static, 03 Lekkie media WebP i zero skoków CLS, 04 Szybka sieć CDN blisko klienta), na których opiera się belka z wynikiem 95+ punktów w Google PageSpeed Insights."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 672 260"
          className="w-full h-auto select-none"
        >
          {/* Górna belka podtrzymywana przez 4 filary */}
          <g
            className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : '-translate-y-4 opacity-0'
            } delay-500`}
          >
            <rect
              x="24"
              y="18"
              width="624"
              height="48"
              rx="12"
              className="fill-emerald-950/80 stroke-emerald-500"
              strokeWidth="2"
            />
            <text
              x="336"
              y="47"
              textAnchor="middle"
              className="fill-emerald-300 text-[14px] font-bold tracking-wide"
            >
              WYNIK: 95+ PUNKTÓW W GOOGLE PAGESPEED &amp; LIGHTHOUSE
            </text>
          </g>

          {/* 4 pionowe filary */}
          {PERFORMANCE_PILLARS.map((pillar) => (
            <g
              key={pillar.id}
              transform={`translate(${pillar.x}, 82)`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              } ${pillar.delayClass}`}
            >
              <rect
                width="144"
                height="136"
                rx="10"
                className="fill-zinc-800/95 stroke-zinc-700"
                strokeWidth="1.5"
              />
              {/* Górna głowica filaru */}
              <rect
                x="12"
                y="12"
                width="34"
                height="24"
                rx="6"
                className="fill-emerald-500/20 stroke-emerald-500/60"
                strokeWidth="1"
              />
              <text
                x="29"
                y="28"
                textAnchor="middle"
                className="fill-emerald-400 text-[12px] font-bold"
              >
                {pillar.number}
              </text>
              <text
                x="12"
                y="62"
                className="fill-zinc-100 text-[13px] font-semibold"
              >
                {pillar.title}
              </text>
              <text
                x="12"
                y="84"
                className="fill-zinc-300 text-[11px]"
              >
                {pillar.detail.split(' ').slice(0, 2).join(' ')}
              </text>
              <text
                x="12"
                y="100"
                className="fill-zinc-300 text-[11px]"
              >
                {pillar.detail.split(' ').slice(2).join(' ')}
              </text>
              {/* Dolna podstawa filaru */}
              <line
                x1="12"
                y1="120"
                x2="132"
                y2="120"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Fundament na dole */}
          <rect
            x="24"
            y="232"
            width="624"
            height="12"
            rx="6"
            className="fill-zinc-800 stroke-zinc-700"
            strokeWidth="1"
          />
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}