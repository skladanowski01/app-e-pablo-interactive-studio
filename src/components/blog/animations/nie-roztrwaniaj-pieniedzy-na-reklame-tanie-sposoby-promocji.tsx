// src/components/blog/animations/nie-roztrwaniaj-pieniedzy-na-reklame-tanie-sposoby-promocji.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface LowCostPromoChannel {
  id: string;
  cost: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  delayClass: string;
}

const LOW_COST_CHANNELS: readonly LowCostPromoChannel[] = [
  {
    id: 'promo-gbp',
    cost: '0 zł',
    title: 'Profil Firmy w Google',
    detail: 'Opinie klientów, zdjęcia i widoczność na Mapach',
    x: 20,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'promo-seo',
    cost: '0 zł',
    title: 'Lokalne SEO i Schema.org',
    detail: 'Nazwa usługi + miasto w nagłówkach strony WWW',
    x: 350,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'promo-blog',
    cost: '0 zł',
    title: 'Własna baza wiedzy (Blog)',
    detail: 'Poradniki odpowiadające na realne pytania klientów',
    x: 20,
    y: 146,
    delayClass: 'delay-400',
  },
  {
    id: 'promo-qr',
    cost: '~50 zł',
    title: 'Wizytówka z kodem QR',
    detail: 'Bezpośredni skrót do kalkulatora i oferty w telefonie',
    x: 350,
    y: 146,
    delayClass: 'delay-550',
  },
];

export default function NieRoztrwaniajPieniedzyNaReklameAnimation() {
  return (
    <BlogAnimationWrapper
      title="4 skuteczne sposoby promocji małej firmy bez przepalania budżetu"
      subtitle="Zanim kupisz płatne kliknięcia, uruchom darmowe kanały pracujące przez lata"
      ariaSummary="Diagram czterech niskokosztowych kanałów promocji małej firmy: 1. Profil Firmy w Google za 0 złotych (opinie i widoczność na mapach), 2. Lokalne SEO i Schema.org za 0 złotych na własnej stronie WWW, 3. Własna baza wiedzy i poradniki za 0 złotych oraz 4. Papierowa wizytówka z kodem QR za około 50 złotych kierująca klienta prosto do oferty."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 262"
          className="w-full h-auto select-none"
        >
          {/* Linie łączące 4 kanały z centralnym węzłem */}
          <line
            x1="175"
            y1="116"
            x2="340"
            y2="131"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-200 ease-out motion-reduce:transition-none"
          />
          <line
            x1="505"
            y1="116"
            x2="340"
            y2="131"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-300 ease-out motion-reduce:transition-none"
          />
          <line
            x1="175"
            y1="146"
            x2="340"
            y2="131"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-400 ease-out motion-reduce:transition-none"
          />
          <line
            x1="505"
            y1="146"
            x2="340"
            y2="131"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={isVisible ? '0' : '170'}
            className="transition-[stroke-dashoffset] duration-700 delay-500 ease-out motion-reduce:transition-none"
          />

          {LOW_COST_CHANNELS.map((item) => (
            <g
              key={item.id}
              transform={`translate(${item.x}, ${item.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              } ${item.delayClass}`}
            >
              <rect
                width="310"
                height="94"
                rx="12"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <rect
                x="14"
                y="24"
                width="52"
                height="46"
                rx="9"
                className="fill-emerald-950/90 stroke-emerald-500/70"
                strokeWidth="1.25"
              />
              <text
                x="40"
                y="52"
                textAnchor="middle"
                className="fill-emerald-400 text-[13px] font-bold"
              >
                {item.cost}
              </text>
              <text
                x="78"
                y="43"
                className="fill-zinc-100 text-[12.5px] font-semibold"
              >
                {item.title}
              </text>
              <text x="78" y="63" className="fill-zinc-300 text-[10.5px]">
                {item.detail}
              </text>
            </g>
          ))}

          <g
            transform="translate(340, 131)"
            className={`transition-opacity duration-500 delay-600 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="28"
              className="fill-emerald-500 stroke-zinc-950"
              strokeWidth="3"
            />
            <text
              y="4"
              textAnchor="middle"
              className="fill-zinc-950 text-[10px] font-extrabold"
            >
              ZYSK
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}