// src/components/blog/animations/duza-galeria-zdjec-a-green-95-pagespeed-i-dobre-seo.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface GalleryPipelineStep {
  id: string;
  step: string;
  title: string;
  detail: string;
  cx: number;
  delayClass: string;
}

const GALLERY_PIPELINE: readonly GalleryPipelineStep[] = [
  {
    id: 'gal-1',
    step: 'WebP',
    title: 'Kompresja 6 MB → 65 KB',
    detail: 'Dopasowany rozmiar srcset',
    cx: 112,
    delayClass: 'delay-100',
  },
  {
    id: 'gal-2',
    step: 'Lazy',
    title: 'Leniwe ładowanie',
    detail: 'Pobiera tylko widoczne kadry',
    cx: 340,
    delayClass: 'delay-350',
  },
  {
    id: 'gal-3',
    step: 'Alt',
    title: 'Kategorie i opisy SEO',
    detail: 'Wynik 95+ pkt i Google Grafika',
    cx: 568,
    delayClass: 'delay-600',
  },
];

export default function DuzaGaleriaZdjecGreen95SeoAnimation() {
  return (
    <BlogAnimationWrapper
      title="100+ zdjęć w portfolio i wynik 95+ pkt w PageSpeed Insights"
      subtitle="3-etapowy proces optymalizacji dużej bazy zdjęć pod szybkość smartfona i SEO"
      ariaSummary="Diagram trzyetapowej optymalizacji dużej galerii zdjęć: etap 1 WebP — kompresja zdjęć z 6 megabajtów do około 65 kilobajtów i dopasowanie szerokości srcset; etap 2 Lazy — leniwe ładowanie wyłącznie zdjęć widocznych aktualnie na ekranie; etap 3 Alt — podział na kategorie i rzeczowe opisy Alt zapewniające wynik 95+ punktów oraz ruch z Google Grafika."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 224"
          className="w-full h-auto select-none"
        >
          {/* Animowana linia przepływu */}
          <line
            x1="112"
            y1="82"
            x2="568"
            y2="82"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="456"
            strokeDashoffset={isVisible ? '0' : '456'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {GALLERY_PIPELINE.map((item, idx) => {
            const isLast = idx === GALLERY_PIPELINE.length - 1;

            return (
              <g
                key={item.id}
                transform={`translate(${item.cx}, 82)`}
                className={`transition-opacity duration-500 motion-reduce:transition-none ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                } ${item.delayClass}`}
              >
                <circle
                  r="30"
                  className={
                    isLast
                      ? 'fill-emerald-500'
                      : 'fill-zinc-900 stroke-emerald-400'
                  }
                  strokeWidth="2.25"
                />
                <text
                  y="5"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 font-mono text-[12px] font-extrabold'
                      : 'fill-emerald-300 font-mono text-[12px] font-bold'
                  }
                >
                  {item.step}
                </text>

                <rect
                  x="-96"
                  y="44"
                  width="192"
                  height="66"
                  rx="10"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <text
                  y="70"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-emerald-300 text-[12px] font-bold'
                      : 'fill-zinc-100 text-[12px] font-semibold'
                  }
                >
                  {item.title}
                </text>
                <text
                  y="90"
                  textAnchor="middle"
                  className="fill-zinc-300 text-[11px]"
                >
                  {item.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}