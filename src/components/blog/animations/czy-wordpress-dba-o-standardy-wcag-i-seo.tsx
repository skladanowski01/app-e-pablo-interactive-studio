// src/components/blog/animations/czy-wordpress-dba-o-standardy-wcag-i-seo.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface PlatformAuditRow {
  id: string;
  criterion: string;
  wpStatus: string;
  reactStatus: string;
  y: number;
  delayClass: string;
}

const PLATFORM_AUDIT_ROWS: readonly PlatformAuditRow[] = [
  {
    id: 'audit-keyboard',
    criterion: 'Klawiatura i fokus WCAG 2.2 AA',
    wpStatus: 'Często psują gotowe motywy',
    reactStatus: 'Wbudowane w każdy przycisk',
    y: 48,
    delayClass: 'delay-100',
  },
  {
    id: 'audit-contrast',
    criterion: 'Czytelny kontrast i etykiety',
    wpStatus: 'Wymaga ręcznych poprawek CSS',
    reactStatus: 'Stała kontrola kontrastu AA/AAA',
    y: 102,
    delayClass: 'delay-250',
  },
  {
    id: 'audit-schema',
    criterion: 'Dane Schema.org i JSON-LD',
    wpStatus: 'Brak w bazie — potrzebne wtyczki',
    reactStatus: 'Czysty JSON-LD w kodzie strony',
    y: 156,
    delayClass: 'delay-400',
  },
  {
    id: 'audit-speed',
    criterion: 'Szybkość na smartfonie (95+ pkt)',
    wpStatus: 'Obciążona przez kreatory i skrypty',
    reactStatus: 'Lekki kod 95+ pkt w Lighthouse',
    y: 210,
    delayClass: 'delay-550',
  },
];

export default function CzyWordpressDbaOWcagISeoAnimation() {
  return (
    <BlogAnimationWrapper
      title="WCAG 2.2 AA i SEO w praktyce: WordPress z gotowcem kontra dedykowany kod"
      subtitle="Dlaczego zainstalowanie samego WordPressa nie gwarantuje jeszcze dostępności ani pełnego SEO"
      ariaSummary="Tabela porównawcza czterech kryteriów jakości technicznej między stroną na WordPressie z gotowym motywem a dedykowaną stroną w React i Next.js: 1. Klawiatura i fokus WCAG 2.2 AA — gotowe motywy WordPress często je psują, w React są wbudowane w każdy przycisk; 2. Kontrast i etykiety — w WordPress wymagają ręcznych poprawek, w React mają stałą kontrolę AA i AAA; 3. Dane Schema.org i JSON-LD — w czystym WordPressie wymagają dodatkowych wtyczek, w React są zapisane bezpośrednio w kodzie; 4. Szybkość na smartfonie — w WordPressie spada przez kreatory, w React osiąga 95+ punktów."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 266"
          className="w-full h-auto select-none"
        >
          {/* Nagłówki 3 kolumn */}
          <text
            x="116"
            y="24"
            textAnchor="middle"
            className="fill-zinc-400 text-[11px] font-semibold uppercase tracking-wider"
          >
            Standard / Kryterium
          </text>
          <text
            x="342"
            y="24"
            textAnchor="middle"
            className="fill-zinc-300 text-[11px] font-semibold uppercase tracking-wider"
          >
            WordPress + gotowy motyw
          </text>
          <text
            x="564"
            y="24"
            textAnchor="middle"
            className="fill-emerald-400 text-[11px] font-bold uppercase tracking-wider"
          >
            Dedykowany React / Next.js
          </text>

          {PLATFORM_AUDIT_ROWS.map((row) => (
            <g
              key={row.id}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-3 opacity-0'
              } ${row.delayClass}`}
            >
              {/* Kolumna 1: Kryterium */}
              <rect
                x="14"
                y={row.y}
                width="204"
                height="42"
                rx="8"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.25"
              />
              <text
                x="26"
                y={row.y + 25}
                className="fill-zinc-100 text-[11.5px] font-semibold"
              >
                {row.criterion}
              </text>

              {/* Kolumna 2: WordPress */}
              <rect
                x="228"
                y={row.y}
                width="228"
                height="42"
                rx="8"
                className="fill-zinc-800/75 stroke-zinc-700"
                strokeWidth="1.25"
              />
              <text
                x="240"
                y={row.y + 25}
                className="fill-zinc-300 text-[11.5px]"
              >
                {row.wpStatus}
              </text>

              {/* Kolumna 3: Dedykowany React / Next.js */}
              <rect
                x="466"
                y={row.y}
                width="200"
                height="42"
                rx="8"
                className="fill-emerald-950/65 stroke-emerald-500/80"
                strokeWidth="1.5"
              />
              <text
                x="478"
                y={row.y + 25}
                className="fill-emerald-300 text-[11.5px] font-semibold"
              >
                {row.reactStatus}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}