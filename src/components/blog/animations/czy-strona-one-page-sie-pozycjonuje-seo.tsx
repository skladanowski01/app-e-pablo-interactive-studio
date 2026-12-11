// src/components/blog/animations/czy-strona-one-page-sie-pozycjonuje-seo.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface OnePageSectionNode {
  id: string;
  tag: string;
  title: string;
  y: number;
  delayClass: string;
}

const ONE_PAGE_SECTIONS: readonly OnePageSectionNode[] = [
  {
    id: 'op-h1',
    tag: 'H1',
    title: 'Główna usługa + miasto (np. Rzeszów)',
    y: 44,
    delayClass: 'delay-100',
  },
  {
    id: 'op-h2-1',
    tag: 'H2',
    title: 'Zakres prac i korzyści dla klienta',
    y: 98,
    delayClass: 'delay-250',
  },
  {
    id: 'op-h2-2',
    tag: 'H2',
    title: 'Przejrzysty cennik i opinie',
    y: 152,
    delayClass: 'delay-400',
  },
  {
    id: 'op-h2-3',
    tag: 'H2',
    title: 'Szybki kontakt + Schema.org',
    y: 206,
    delayClass: 'delay-550',
  },
];

export default function CzyStronaOnePageSiePozycjonujeAnimation() {
  return (
    <BlogAnimationWrapper
      title="Jak Google czyta dobrze ułożoną stronę One Page?"
      subtitle="Skupienie całej mocy lokalnego SEO na jednym adresie URL i czystej hierarchii nagłówków"
      ariaSummary="Schemat struktury strony typu One Page pokazujący po lewej pojedynczy ekran przeglądarki z uporządkowanymi nagłówkami H1 (główna usługa i miasto) oraz trzema sekcjami H2 (zakres prac, cennik i opinie, szybki kontakt z danymi Schema.org), połączonymi liniami skupiającymi widoczność na jednym adresie URL w Google."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 272"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Ekran jednej strony One Page */}
          <rect
            x="20"
            y="18"
            width="386"
            height="238"
            rx="14"
            className="fill-zinc-950 stroke-zinc-700"
            strokeWidth="1.75"
          />
          <text
            x="38"
            y="34"
            className="fill-zinc-400 font-mono text-[10.5px]"
          >
            https://twojafirma.pl/ (1 adres URL)
          </text>

          {/* 4 poziome sekcje wewnątrz jednego dokumentu */}
          {ONE_PAGE_SECTIONS.map((sec, idx) => {
            const isHero = idx === 0;

            return (
              <g
                key={sec.id}
                transform={`translate(34, ${sec.y})`}
                className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-4 opacity-0'
                } ${sec.delayClass}`}
              >
                <rect
                  width="358"
                  height="42"
                  rx="8"
                  className={
                    isHero
                      ? 'fill-emerald-950/75 stroke-emerald-500'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.25"
                />
                <rect
                  x="10"
                  y="10"
                  width="34"
                  height="22"
                  rx="5"
                  className={
                    isHero ? 'fill-emerald-500' : 'fill-zinc-800'
                  }
                />
                <text
                  x="27"
                  y="25"
                  textAnchor="middle"
                  className={
                    isHero
                      ? 'fill-zinc-950 font-mono text-[11px] font-bold'
                      : 'fill-emerald-400 font-mono text-[11px] font-bold'
                  }
                >
                  {sec.tag}
                </text>
                <text
                  x="56"
                  y="25"
                  className={
                    isHero
                      ? 'fill-emerald-200 text-[12px] font-semibold'
                      : 'fill-zinc-200 text-[12px]'
                  }
                >
                  {sec.title}
                </text>
              </g>
            );
          })}

          {/* Linie skupiające sygnały w jednym punkcie Google */}
          {ONE_PAGE_SECTIONS.map((sec) => (
            <path
              key={`focus-${sec.id}`}
              d={`M 406 ${sec.y + 21} C 455 ${sec.y + 21}, 465 137, 505 137`}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="130"
              strokeDashoffset={isVisible ? '0' : '130'}
              className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${sec.delayClass}`}
            />
          ))}

          {/* PRAWA STRONA: Skoncentrowany wynik lokalny w Google */}
          <g
            transform="translate(505, 82)"
            className={`transition-opacity duration-500 delay-500 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <rect
              width="156"
              height="110"
              rx="14"
              className="fill-emerald-950/60 stroke-emerald-400"
              strokeWidth="1.75"
            />
            <text
              x="78"
              y="34"
              textAnchor="middle"
              className="fill-emerald-300 text-[13px] font-bold"
            >
              100% mocy
            </text>
            <text
              x="78"
              y="54"
              textAnchor="middle"
              className="fill-zinc-100 text-[11.5px]"
            >
              na jedną usługę
            </text>
            <text
              x="78"
              y="72"
              textAnchor="middle"
              className="fill-zinc-100 text-[11.5px]"
            >
              lokalną + 95+ pkt
            </text>
            <text
              x="78"
              y="92"
              textAnchor="middle"
              className="fill-emerald-400 text-[11px] font-semibold"
            >
              Google Firma
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}