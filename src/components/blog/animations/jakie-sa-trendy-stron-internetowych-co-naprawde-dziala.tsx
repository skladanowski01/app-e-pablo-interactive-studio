// src/components/blog/animations/jakie-sa-trendy-stron-internetowych-co-naprawde-dziala.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function TrendyStronInternetowychAnimation() {
  return (
    <BlogAnimationWrapper
      title="Chwilowa moda kontra standardy, które naprawdę przynoszą klientów"
      subtitle="Na co warto postawić w projekcie strony WWW, żeby nie poprawiać jej za rok"
      ariaSummary="Porównanie chwilowych mód projektowych po lewej ze sprawdzonymi standardami po prawej. Przemijające mody to agresywne wyskakujące okienka, ciężkie wideo w tle obciążające baterię oraz nieczytelne ozdobne fonty. Skuteczne standardy to przejrzysty minimalizm, szybkość 95+ punktów na smartfonie, dostępność WCAG 2.2 AA oraz proste kalkulatory wyceny."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 250"
          className="w-full h-auto select-none"
        >
          {/* LEWA KOLUMNA: Przemijające mody */}
          <g
            transform="translate(20, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-100`}
          >
            <rect
              width="302"
              height="210"
              rx="14"
              className="fill-zinc-900 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-zinc-400 text-[13px] font-semibold"
            >
              Przemijające mody (szum)
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-800/75 stroke-zinc-700" />
            <text x="32" y="72" className="fill-zinc-300 text-[11.5px]">
              • Ciężkie filmy w tle i hałaśliwe efekty
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-800/75 stroke-zinc-700" />
            <text x="32" y="122" className="fill-zinc-300 text-[11.5px]">
              • Ukryte menu i wymyślne kroje pisma
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-zinc-800/75 stroke-zinc-700" />
            <text x="32" y="172" className="fill-zinc-300 text-[11.5px]">
              • Agresywne pop-upy na dzień dobry
            </text>
          </g>

          {/* SEPARATOR */}
          <line
            x1="340"
            y1="30"
            x2="340"
            y2="220"
            stroke="#27272a"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* PRAWA KOLUMNA: Standardy, które działają */}
          <g
            transform="translate(358, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-300`}
          >
            <rect
              width="302"
              height="210"
              rx="14"
              className="fill-emerald-950/35 stroke-emerald-500/80"
              strokeWidth="1.75"
            />
            <text
              x="151"
              y="32"
              textAnchor="middle"
              className="fill-emerald-300 text-[13px] font-bold"
            >
              Ponadczasowe standardy (wyniki)
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="72" className="fill-zinc-100 text-[11.5px]">
              ✓ Czysty minimalizm i wysoki kontrast
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="122" className="fill-zinc-100 text-[11.5px]">
              ✓ Szybkość 95+ pkt i WCAG 2.2 AA
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-emerald-500/20 stroke-emerald-400" />
            <text x="32" y="172" className="fill-emerald-300 text-[11.5px] font-semibold">
              ✓ Praktyczne kalkulatory i baza wiedzy
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}