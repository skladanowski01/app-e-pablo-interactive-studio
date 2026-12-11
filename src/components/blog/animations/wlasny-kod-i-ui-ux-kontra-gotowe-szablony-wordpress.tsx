// src/components/blog/animations/wlasny-kod-i-ui-ux-kontra-gotowe-szablony-wordpress.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface CustomVsTemplateRow {
  id: string;
  aspect: string;
  templateWay: string;
  customWay: string;
  y: number;
  delayClass: string;
}

const CUSTOM_VS_TEMPLATE: readonly CustomVsTemplateRow[] = [
  {
    id: 'cvt-1',
    aspect: 'Waga strony i szybkość',
    templateWay: '2–4 MB skryptów (50–65 pkt)',
    customWay: 'Poniżej 150 KB (95+ pkt)',
    y: 48,
    delayClass: 'delay-100',
  },
  {
    id: 'cvt-2',
    aspect: 'Wygląd i dopasowanie UX',
    templateWay: 'Sztywny układ jak u innych',
    customWay: 'Szyty na miarę pod Twoją ofertę',
    y: 102,
    delayClass: 'delay-250',
  },
  {
    id: 'cvt-3',
    aspect: 'Dostępność WCAG 2.2 AA',
    templateWay: 'Częste błędy kontrastu i Tab',
    customWay: 'Pełna kontrola kodu od zera',
    y: 156,
    delayClass: 'delay-400',
  },
  {
    id: 'cvt-4',
    aspect: 'Bezpieczeństwo i utrzymanie',
    templateWay: 'Ciągłe łatanie 15 wtyczek',
    customWay: 'Statyczny React / Next.js bez luk',
    y: 210,
    delayClass: 'delay-550',
  },
];

export default function WlasnyKodKontraWordpressAnimation() {
  return (
    <BlogAnimationWrapper
      title="Własny kod i autorskie UI/UX kontra gotowy szablon WordPress"
      subtitle="Porównanie jakości technicznej, szybkości i bezpieczeństwa w codziennym działaniu firmy"
      ariaSummary="Tabela porównawcza czterech obszarów między gotowym szablonem WordPress a dedykowanym kodem i UI/UX w React: 1. Waga i szybkość — szablon to 2 do 4 megabajtów i 50–65 punktów, własny kod to poniżej 150 kilobajtów i 95+ punktów; 2. Wygląd i UX — szablon ma sztywny układ, własny projekt jest szyty na miarę oferty; 3. Dostępność WCAG 2.2 AA — szablon generuje błędy kontrastu i klawiatury, własny kod daje pełną kontrolę; 4. Bezpieczeństwo — szablon wymaga aktualizacji wtyczek, statyczny React działa bez luk."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 266"
          className="w-full h-auto select-none"
        >
          <text
            x="104"
            y="24"
            textAnchor="middle"
            className="fill-zinc-400 text-[11px] font-semibold uppercase tracking-wider"
          >
            Kryterium
          </text>
          <text
            x="324"
            y="24"
            textAnchor="middle"
            className="fill-zinc-300 text-[11px] font-semibold uppercase tracking-wider"
          >
            Gotowy szablon WordPress
          </text>
          <text
            x="558"
            y="24"
            textAnchor="middle"
            className="fill-emerald-400 text-[11px] font-bold uppercase tracking-wider"
          >
            Własny kod React + UI/UX
          </text>

          {CUSTOM_VS_TEMPLATE.map((row) => (
            <g
              key={row.id}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-3 opacity-0'
              } ${row.delayClass}`}
            >
              <rect x="14" y={row.y} width="180" height="42" rx="8" className="fill-zinc-900 stroke-zinc-700" strokeWidth="1.25" />
              <text x="26" y={row.y + 25} className="fill-zinc-100 text-[11.5px] font-semibold">
                {row.aspect}
              </text>

              <rect x="204" y={row.y} width="240" height="42" rx="8" className="fill-zinc-800/75 stroke-zinc-700" strokeWidth="1.25" />
              <text x="216" y={row.y + 25} className="fill-zinc-300 text-[11.5px]">
                {row.templateWay}
              </text>

              <rect x="454" y={row.y} width="212" height="42" rx="8" className="fill-emerald-950/65 stroke-emerald-500/80" strokeWidth="1.5" />
              <text x="466" y={row.y + 25} className="fill-emerald-300 text-[11.5px] font-semibold">
                {row.customWay}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}