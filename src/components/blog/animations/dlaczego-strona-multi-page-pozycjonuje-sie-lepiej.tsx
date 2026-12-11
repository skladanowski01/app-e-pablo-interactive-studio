// src/components/blog/animations/dlaczego-strona-multi-page-pozycjonuje-sie-lepiej.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface MultiPageRoute {
  id: string;
  route: string;
  keyword: string;
  y: number;
  delayClass: string;
}

const MULTI_PAGE_ROUTES: readonly MultiPageRoute[] = [
  {
    id: 'mp-home',
    route: '/',
    keyword: 'Główna marka + miasto (Rzeszów)',
    y: 26,
    delayClass: 'delay-100',
  },
  {
    id: 'mp-offer',
    route: '/strony-internetowe',
    keyword: 'Zapytania o tworzenie stron WWW',
    y: 84,
    delayClass: 'delay-250',
  },
  {
    id: 'mp-wcag',
    route: '/audyt-wcag',
    keyword: 'Zapytania o dostępność WCAG 2.2 AA',
    y: 142,
    delayClass: 'delay-400',
  },
  {
    id: 'mp-blog',
    route: '/blog/poradniki',
    keyword: 'Dziesiątki pytań klientów (Long-Tail)',
    y: 200,
    delayClass: 'delay-550',
  },
];

export default function DlaczegoMultiPagePozycjonujeSieLepiejAnimation() {
  return (
    <BlogAnimationWrapper
      title="Architektura Multi Page: wiele podstron = wiele bram z Google"
      subtitle="Każda dedykowana podstrona odpowiada na inne zapytanie klienta i buduje widoczność"
      ariaSummary="Diagram drzewa strony wielostronicowej Multi Page: z głównego adresu twojafirma.pl rozchodzą się cztery dedykowane adresy URL — strona główna na frazę marka i miasto, podstrona /strony-internetowe na zapytania o tworzenie stron, podstrona /audyt-wcag na zapytania o dostępność WCAG 2.2 AA oraz sekcja /blog/poradniki na dziesiątki szczegółowych pytań klientów."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* Główna domena po lewej */}
          <g
            transform="translate(18, 102)"
            className={`transition-opacity duration-500 delay-100 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <rect
              width="164"
              height="62"
              rx="12"
              className="fill-emerald-950/80 stroke-emerald-400"
              strokeWidth="1.75"
            />
            <text
              x="82"
              y="28"
              textAnchor="middle"
              className="fill-emerald-300 text-[12px] font-bold"
            >
              Domena główna
            </text>
            <text
              x="82"
              y="46"
              textAnchor="middle"
              className="fill-zinc-200 font-mono text-[11px]"
            >
              e-pablo.pl
            </text>
          </g>

          {/* Gałęzie łączące domenę z 4 podstronami */}
          {MULTI_PAGE_ROUTES.map((item) => (
            <path
              key={`branch-${item.id}`}
              d={`M 182 133 C 222 133, 228 ${item.y + 21}, 264 ${item.y + 21}`}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="120"
              strokeDashoffset={isVisible ? '0' : '120'}
              className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${item.delayClass}`}
            />
          ))}

          {/* 4 dedykowane podstrony po prawej */}
          {MULTI_PAGE_ROUTES.map((item) => (
            <g
              key={item.id}
              transform={`translate(264, ${item.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-4 opacity-0'
              } ${item.delayClass}`}
            >
              <rect
                width="396"
                height="42"
                rx="9"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <text
                x="14"
                y="25"
                className="fill-emerald-400 font-mono text-[11.5px] font-bold"
              >
                {item.route}
              </text>
              <text
                x="166"
                y="25"
                className="fill-zinc-200 text-[11.5px]"
              >
                → {item.keyword}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}