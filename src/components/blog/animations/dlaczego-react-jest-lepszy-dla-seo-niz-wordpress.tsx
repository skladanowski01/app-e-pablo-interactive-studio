// src/components/blog/animations/dlaczego-react-jest-lepszy-dla-seo-niz-wordpress.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface SeoFactorBar {
  id: string;
  label: string;
  reactValue: number;
  wpValue: number;
  y: number;
  delayClass: string;
}

const SEO_COMPARISON_BARS: readonly SeoFactorBar[] = [
  {
    id: 'seo-bar-speed',
    label: 'Szybkość mobilna (Core Web Vitals)',
    reactValue: 98,
    wpValue: 54,
    y: 44,
    delayClass: 'delay-100',
  },
  {
    id: 'seo-bar-code',
    label: 'Czystość kodu HTML bez zbędnych skryptów',
    reactValue: 96,
    wpValue: 48,
    y: 118,
    delayClass: 'delay-300',
  },
  {
    id: 'seo-bar-schema',
    label: 'Wbudowane dane Schema.org & WCAG 2.2 AA',
    reactValue: 100,
    wpValue: 42,
    y: 192,
    delayClass: 'delay-500',
  },
];

export default function DlaczegoReactLepszyDlaSeoAnimation() {
  return (
    <BlogAnimationWrapper
      title="Techniczne fundamenty SEO: React / Next.js kontra WordPress"
      subtitle="Porównanie kluczowych czynników rankingowych Google (w skali 0–100)"
      ariaSummary="Wykres porównawczy trzech fundamentów SEO w skali od 0 do 100: Szybkość mobilna Core Web Vitals (React 98 punktów vs WordPress 54 punkty), Czystość kodu HTML bez zbędnych skryptów (React 96 vs WordPress 48) oraz Wbudowane dane Schema.org i WCAG 2.2 AA (React 100 vs WordPress 42)."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* Legenda na górze */}
          <g transform="translate(20, 14)">
            <rect width="12" height="12" rx="3" className="fill-emerald-500" />
            <text x="18" y="10" className="fill-zinc-200 text-[11.5px] font-semibold">
              React / Next.js (E-Pablo)
            </text>

            <rect x="210" width="12" height="12" rx="3" className="fill-zinc-600" />
            <text x="228" y="10" className="fill-zinc-300 text-[11.5px]">
              Typowy szablon WordPress
            </text>
          </g>

          {SEO_COMPARISON_BARS.map((bar) => {
            const reactWidth = Math.round((bar.reactValue / 100) * 540);
            const wpWidth = Math.round((bar.wpValue / 100) * 540);

            return (
              <g key={bar.id} transform={`translate(20, ${bar.y})`}>
                <text
                  x="0"
                  y="14"
                  className="fill-zinc-100 text-[12px] font-semibold"
                >
                  {bar.label}
                </text>

                {/* Pasek React / Next.js */}
                <rect
                  x="0"
                  y="22"
                  width="540"
                  height="14"
                  rx="4"
                  className="fill-zinc-800"
                />
                <rect
                  x="0"
                  y="22"
                  width={isVisible ? reactWidth : 0}
                  height="14"
                  rx="4"
                  className={`fill-emerald-500 transition-[width] duration-700 ease-out motion-reduce:transition-none ${bar.delayClass}`}
                />
                <text
                  x="552"
                  y="33"
                  className="fill-emerald-400 text-[11.5px] font-bold"
                >
                  {bar.reactValue} pkt
                </text>

                {/* Pasek WordPress */}
                <rect
                  x="0"
                  y="40"
                  width="540"
                  height="12"
                  rx="4"
                  className="fill-zinc-800/60"
                />
                <rect
                  x="0"
                  y="40"
                  width={isVisible ? wpWidth : 0}
                  height="12"
                  rx="4"
                  className={`fill-zinc-500 transition-[width] duration-700 ease-out motion-reduce:transition-none ${bar.delayClass}`}
                />
                <text
                  x="552"
                  y="50"
                  className="fill-zinc-400 text-[11px]"
                >
                  {bar.wpValue} pkt
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}