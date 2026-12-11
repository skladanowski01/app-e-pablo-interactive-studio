// src/components/blog/animations/pierwsze-kroki-budowania-marki-proces-kreowania-wizerunku.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface BrandPillar {
  id: string;
  tag: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  delayClass: string;
}

const BRAND_PILLARS: readonly BrandPillar[] = [
  {
    id: 'bp-1',
    tag: '01',
    title: 'Jasna obietnica wartości',
    detail: 'Z czego Twoja firma ma być znana na rynku',
    x: 20,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'bp-2',
    tag: '02',
    title: 'Spójność wizualna i słowna',
    detail: 'Ten sam styl na WWW, wizytówce i w Google',
    x: 350,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'bp-3',
    tag: '03',
    title: 'Obsługa bez barier (WCAG)',
    detail: 'Szacunek do każdego klienta i szybki kontakt',
    x: 20,
    y: 146,
    delayClass: 'delay-400',
  },
  {
    id: 'bp-4',
    tag: '04',
    title: 'Opinie i dzielenie się wiedzą',
    detail: 'Konsekwentne budowanie zaufania miesiąc po miesiącu',
    x: 350,
    y: 146,
    delayClass: 'delay-550',
  },
];

export default function PierwszeKrokiBudowaniaMarkiAnimation() {
  return (
    <BlogAnimationWrapper
      title="Marka to coś więcej niż samo logo — 4 filary wizerunku"
      subtitle="Jak codzienna spójność na stronie WWW i w kontakcie z klientem buduje silną markę"
      ariaSummary="Diagram czterech filarów kreowania wizerunku marki: 01 Jasna obietnica wartości czyli z czego firma ma być znana; 02 Spójność wizualna i słowna na stronie WWW, wizytówce i w Google; 03 Obsługa bez barier WCAG 2.2 AA; 04 Regularne opinie klientów oraz dzielenie się wiedzą."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 262"
          className="w-full h-auto select-none"
        >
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

          {BRAND_PILLARS.map((item) => (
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
                width="44"
                height="46"
                rx="9"
                className="fill-emerald-950/90 stroke-emerald-500/70"
                strokeWidth="1.25"
              />
              <text
                x="36"
                y="52"
                textAnchor="middle"
                className="fill-emerald-400 text-[14px] font-bold"
              >
                {item.tag}
              </text>
              <text
                x="72"
                y="43"
                className="fill-zinc-100 text-[12.5px] font-semibold"
              >
                {item.title}
              </text>
              <text x="72" y="63" className="fill-zinc-300 text-[10.5px]">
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
              MARKA
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}