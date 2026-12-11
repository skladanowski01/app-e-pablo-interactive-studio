// src/components/blog/animations/na-co-zwrocic-uwage-pod-katem-seo-checklista.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface SeoChecklistItem {
  id: string;
  title: string;
  detail: string;
  y: number;
  delayClass: string;
}

const SEO_CHECKLIST_ITEMS: readonly SeoChecklistItem[] = [
  {
    id: 'chk-1',
    title: '1. Unikalne tytuły (Title) i opisy (Description) każdej podstrony',
    detail: 'Zawierają nazwę konkretnej usługi oraz miasto działania firmy',
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'chk-2',
    title: '2. Jednoznaczna hierarchia nagłówków H1 → H2 → H3',
    detail: 'Jeden główny nagłówek H1 na podstronę oraz logiczny podział sekcji',
    y: 80,
    delayClass: 'delay-250',
  },
  {
    id: 'chk-3',
    title: '3. Czytelne adresy URL i opisy zdjęć (Alt) zgodne z WCAG 2.2 AA',
    detail: 'Zrozumiałe linki (/oferta-strony-www) oraz rzeczowe opisy wszystkich grafik',
    y: 138,
    delayClass: 'delay-400',
  },
  {
    id: 'chk-4',
    title: '4. Dane strukturalne JSON-LD (Schema.org) i mapa witryny sitemap.xml',
    detail: 'Gotowa metryczka firmy podpięta do Google Search Console od dnia startu',
    y: 196,
    delayClass: 'delay-550',
  },
];

export default function NaCoZwrocicUwageSeoChecklistaAnimation() {
  return (
    <BlogAnimationWrapper
      title="Checklista SEO przed uruchomieniem strony internetowej"
      subtitle="4 techniczne elementy, które sprawdzamy na każdej podstronie przed publikacją"
      ariaSummary="Lista kontrolna czterech elementów SEO przed publikacją strony WWW: 1. Unikalne tytuły Title i opisy Description każdej podstrony z usługą i miastem; 2. Jednoznaczna hierarchia nagłówków od H1 do H3; 3. Czytelne adresy URL i opisy zdjęć Alt zgodne z WCAG 2.2 AA; 4. Dane strukturalne JSON-LD Schema.org i mapa witryny zgłoszona do Google Search Console."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {SEO_CHECKLIST_ITEMS.map((item) => (
            <g
              key={item.id}
              transform={`translate(20, ${item.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-4 opacity-0'
              } ${item.delayClass}`}
            >
              <rect
                width="640"
                height="46"
                rx="10"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.5"
              />
              {/* Zielone pole wyboru z ptaszkiem */}
              <rect
                x="14"
                y="11"
                width="24"
                height="24"
                rx="6"
                className="fill-emerald-500/20 stroke-emerald-400"
                strokeWidth="1.5"
              />
              <path
                d="M 20 23 L 24 27 L 32 19"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <text
                x="50"
                y="21"
                className="fill-zinc-100 text-[12px] font-semibold"
              >
                {item.title}
              </text>
              <text x="50" y="37" className="fill-zinc-300 text-[11px]">
                {item.detail}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}