// src/components/blog/animations/subtelna-animacja-w-designie-przyciaga-uwage-wcag.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function SubtelnaAnimacjaWDesignieAnimation() {
  return (
    <BlogAnimationWrapper
      title="Subtelny mikro-ruch w UI kontra chaotyczne efekty"
      subtitle="Jak delikatna animacja kieruje wzrok na przycisk oferty, zachowując pełny komfort WCAG 2.2 AA"
      ariaSummary="Diagram pokazujący 3 zasady subtelnej animacji w projektowaniu stron internetowych: 1. Celowość — ruch prowadzi wzrok użytkownika bezpośrednio do przycisku kontaktu; 2. Płynność — lekkie przejścia GPU bez zacinania smartfona; 3. Bezpieczeństwo WCAG — pełne wyłączenie ruchu przy włączonym ustawieniu prefers-reduced-motion."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 232"
          className="w-full h-auto select-none"
        >
          {/* Podgląd karty oferty po lewej */}
          <g transform="translate(20, 20)">
            <rect
              width="310"
              height="192"
              rx="14"
              className="fill-zinc-950 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <rect x="22" y="24" width="180" height="14" rx="4" className="fill-zinc-200" />
            <rect x="22" y="48" width="240" height="9" rx="3" className="fill-zinc-500" />
            <rect x="22" y="65" width="210" height="9" rx="3" className="fill-zinc-500" />

            {/* Subtelna linia prowadząca wzrok do przycisku */}
            <path
              d="M 40 92 C 40 122, 85 138, 120 138"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="110"
              strokeDashoffset={isVisible ? '0' : '110'}
              className="transition-[stroke-dashoffset] duration-700 delay-200 ease-out motion-reduce:transition-none"
            />

            {/* Przycisk CTA z subtelnym obrysem */}
            <rect
              x="126"
              y="120"
              width="156"
              height="40"
              rx="9"
              className="fill-emerald-500"
            />
            <text
              x="204"
              y="144"
              textAnchor="middle"
              className="fill-zinc-950 text-[12px] font-bold"
            >
              Sprawdź ofertę →
            </text>
          </g>

          {/* 3 zasady dobrego ruchu po prawej */}
          <g
            transform="translate(354, 22)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : 'translate-x-4 opacity-0'
            } delay-250`}
          >
            <rect width="306" height="54" rx="10" className="fill-zinc-900 stroke-zinc-700" />
            <text x="16" y="23" className="fill-emerald-400 text-[12px] font-bold">
              1. Prowadzi wzrok do celu
            </text>
            <text x="16" y="41" className="fill-zinc-300 text-[11px]">
              Delikatnie wskazuje najważniejszy przycisk
            </text>

            <rect y="68" width="306" height="54" rx="10" className="fill-zinc-900 stroke-zinc-700" />
            <text x="16" y="91" className="fill-emerald-400 text-[12px] font-bold">
              2. Nie obciąża procesora (60 FPS)
            </text>
            <text x="16" y="109" className="fill-zinc-300 text-[11px]">
              Płynna praca nawet na starszych telefonach
            </text>

            <rect y="136" width="306" height="54" rx="10" className="fill-emerald-950/65 stroke-emerald-500/80" />
            <text x="16" y="159" className="fill-emerald-300 text-[12px] font-bold">
              3. Zgodność z WCAG 2.2 AA
            </text>
            <text x="16" y="177" className="fill-zinc-200 text-[11px]">
              Szanuje ustawienie prefers-reduced-motion
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}