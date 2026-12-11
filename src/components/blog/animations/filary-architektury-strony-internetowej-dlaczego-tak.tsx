// src/components/blog/animations/filary-architektury-strony-internetowej-dlaczego-tak.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface ArchitectureLayer {
  id: string;
  level: string;
  title: string;
  detail: string;
  y: number;
  delayClass: string;
}

const ARCHITECTURE_LAYERS: readonly ArchitectureLayer[] = [
  {
    id: 'arch-top',
    level: 'Warstwa 4',
    title: 'Widoczność SEO i dane Schema.org',
    detail: 'Czytelna metryczka dla wyszukiwarki Google i asystentów AI',
    y: 22,
    delayClass: 'delay-550',
  },
  {
    id: 'arch-ui',
    level: 'Warstwa 3',
    title: 'Interfejs UI/UX i dostępność WCAG 2.2 AA',
    detail: 'Wygodna nawigacja na smartfonie, wysoki kontrast i czytelność',
    y: 80,
    delayClass: 'delay-400',
  },
  {
    id: 'arch-perf',
    level: 'Warstwa 2',
    title: 'Wydajność i szybkość (Green 95+ pkt)',
    detail: 'Lekkie obrazy WebP, brak zbędnych wtyczek i zero skoków CLS',
    y: 138,
    delayClass: 'delay-250',
  },
  {
    id: 'arch-base',
    level: 'Fundament',
    title: 'Semantyczny kod HTML / React / Next.js',
    detail: 'Czysta hierarchia nagłówków H1–H3 i bezpieczna struktura',
    y: 196,
    delayClass: 'delay-100',
  },
];

export default function FilaryArchitekturyStronyAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 warstwy spójnej architektury nowoczesnej strony WWW"
      subtitle="Dlaczego kolejność budowania od czystego fundamentu decyduje o trwałości i wynikach witryny"
      ariaSummary="Diagram czterech warstw architektury strony internetowej ułożonych od fundamentu ku górze: Fundament to semantyczny kod HTML, React i Next.js z hierarchią nagłówków H1 do H3; Warstwa 2 to wydajność i szybkość 95+ punktów; Warstwa 3 to interfejs UI/UX i dostępność WCAG 2.2 AA; Warstwa 4 na szczycie to widoczność SEO i dane strukturalne Schema.org."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {ARCHITECTURE_LAYERS.map((layer, idx) => {
            const isBase = idx === ARCHITECTURE_LAYERS.length - 1;
            const isTop = idx === 0;

            return (
              <g
                key={layer.id}
                transform={`translate(20, ${layer.y})`}
                className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                } ${layer.delayClass}`}
              >
                <rect
                  width="640"
                  height="46"
                  rx="10"
                  className={
                    isBase || isTop
                      ? 'fill-emerald-950/65 stroke-emerald-500/80'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <rect
                  x="12"
                  y="10"
                  width="88"
                  height="26"
                  rx="6"
                  className={
                    isBase ? 'fill-emerald-500' : 'fill-zinc-800'
                  }
                />
                <text
                  x="56"
                  y="27"
                  textAnchor="middle"
                  className={
                    isBase
                      ? 'fill-zinc-950 text-[11px] font-extrabold'
                      : 'fill-emerald-400 text-[11px] font-bold'
                  }
                >
                  {layer.level}
                </text>
                <text
                  x="116"
                  y="21"
                  className="fill-zinc-100 text-[12.5px] font-semibold"
                >
                  {layer.title}
                </text>
                <text x="116" y="37" className="fill-zinc-300 text-[11px]">
                  {layer.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}