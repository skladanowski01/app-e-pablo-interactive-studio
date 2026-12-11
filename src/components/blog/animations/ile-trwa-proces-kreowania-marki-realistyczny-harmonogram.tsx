// src/components/blog/animations/ile-trwa-proces-kreowania-marki-realistyczny-harmonogram.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface BrandMilestone {
  id: string;
  period: string;
  title: string;
  detail: string;
  cx: number;
  delayClass: string;
}

const BRAND_TIMELINE: readonly BrandMilestone[] = [
  {
    id: 'brand-1',
    period: '2–6 tyg.',
    title: 'Fundament WWW',
    detail: 'Strona + Google Firma',
    cx: 96,
    delayClass: 'delay-100',
  },
  {
    id: 'brand-2',
    period: '2–6 mies.',
    title: 'Indeksowanie',
    detail: 'Pierwsze opinie i ruch',
    cx: 260,
    delayClass: 'delay-250',
  },
  {
    id: 'brand-3',
    period: '6–12 mies.',
    title: 'Stabilne SEO',
    detail: 'Regularne polecenia',
    cx: 424,
    delayClass: 'delay-400',
  },
  {
    id: 'brand-4',
    period: '1–3 lata',
    title: 'Marka ekspercka',
    detail: 'Klienci szukają Ciebie',
    cx: 588,
    delayClass: 'delay-550',
  },
];

export default function IleTrwaKreowanieMarkiAnimation() {
  return (
    <BlogAnimationWrapper
      title="Realistyczny harmonogram budowania rozpoznawalnej marki"
      subtitle="Od uruchomienia strony internetowej do ugruntowanej pozycji eksperta na lokalnym rynku"
      ariaSummary="Oś czasu budowania marki w czterech etapach: 1. Od 2 do 6 tygodni — fundament WWW i wizytówka Google Firma; 2. Od 2 do 6 miesięcy — indeksowanie w Google i pierwsze opinie klientów; 3. Od 6 do 12 miesięcy — stabilne SEO i regularne polecenia; 4. Od 1 do 3 lat — ugruntowana marka ekspercka, której klienci szukają po nazwie."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 684 226"
          className="w-full h-auto select-none"
        >
          {/* Pozioma linia osi czasu */}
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

          {BRAND_TIMELINE.map((milestone, idx) => {
            const isLast = idx === BRAND_TIMELINE.length - 1;

            return (
              <g
                key={milestone.id}
                transform={`translate(${milestone.cx}, 72)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${milestone.delayClass}`}
              >
                {/* Plakietka okresu czasu na osi */}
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
                  {milestone.period}
                </text>

                {/* Karta etapu pod osią */}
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
                  {milestone.title}
                </text>
                <text
                  y="80"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[10.5px]"
                >
                  {milestone.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}