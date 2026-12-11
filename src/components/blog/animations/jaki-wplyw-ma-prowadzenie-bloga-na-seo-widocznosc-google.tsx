// src/components/blog/animations/jaki-wplyw-ma-prowadzenie-bloga-na-seo-widocznosc-google.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface BlogSeoMechanism {
  id: string;
  badge: string;
  title: string;
  detail: string;
  y: number;
  delayClass: string;
}

const BLOG_SEO_EFFECTS: readonly BlogSeoMechanism[] = [
  {
    id: 'bseo-1',
    badge: 'Long-Tail',
    title: 'Dziesiątki zapytań z długiego ogona',
    detail: 'Każdy poradnik odpowiada na konkretne pytanie klienta w Google',
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'bseo-2',
    badge: 'Świeżość',
    title: 'Sygnał aktywnej, rozwijanej witryny',
    detail: 'Roboty Google częściej indeksują strony z regularną bazą wiedzy',
    y: 80,
    delayClass: 'delay-250',
  },
  {
    id: 'bseo-3',
    badge: 'Linki',
    title: 'Wzmocnienie podstron ofertowych',
    detail: 'Naturalne odsyłacze z artykułów kierują ruch do wyceny i kontaktu',
    y: 138,
    delayClass: 'delay-400',
  },
  {
    id: 'bseo-4',
    badge: 'AI / SGE',
    title: 'Cytowania w odpowiedziach AI i Google',
    detail: 'Uporządkowane nagłówki i Schema.org budują autorytet eksperta',
    y: 196,
    delayClass: 'delay-550',
  },
];

export default function WplywProwadzeniaBlogaNaSeoAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 mechanizmy, dzięki którym blog firmowy napędza SEO"
      subtitle="Jak rozbudowana baza wiedzy zamienia pytania użytkowników w stały ruch organiczny"
      ariaSummary="Schemat czterech mechanizmów wpływu bloga firmowego na SEO: 1. Long-Tail — zdobywanie ruchu na dziesiątki szczegółowych pytań z długiego ogona; 2. Świeżość — sygnał dla robotów Google, że strona jest regularnie aktualizowana; 3. Linkowanie wewnętrzne wzmacniające podstrony ofertowe; 4. Cytowania w odpowiedziach AI i podsumowaniach Google dzięki strukturze i Schema.org."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {BLOG_SEO_EFFECTS.map((effect, idx) => {
            const isLast = idx === BLOG_SEO_EFFECTS.length - 1;

            return (
              <g
                key={effect.id}
                transform={`translate(20, ${effect.y})`}
                className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-4 opacity-0'
                } ${effect.delayClass}`}
              >
                <rect
                  width="640"
                  height="46"
                  rx="10"
                  className={
                    isLast
                      ? 'fill-emerald-950/65 stroke-emerald-500/80'
                      : 'fill-zinc-900 stroke-zinc-700'
                  }
                  strokeWidth="1.5"
                />
                <rect
                  x="12"
                  y="10"
                  width="82"
                  height="26"
                  rx="6"
                  className={isLast ? 'fill-emerald-500' : 'fill-zinc-800'}
                />
                <text
                  x="53"
                  y="27"
                  textAnchor="middle"
                  className={
                    isLast
                      ? 'fill-zinc-950 text-[11px] font-extrabold'
                      : 'fill-emerald-400 text-[11px] font-bold'
                  }
                >
                  {effect.badge}
                </text>
                <text
                  x="110"
                  y="21"
                  className="fill-zinc-100 text-[12.5px] font-semibold"
                >
                  {effect.title}
                </text>
                <text x="110" y="37" className="fill-zinc-300 text-[11px]">
                  {effect.detail}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}