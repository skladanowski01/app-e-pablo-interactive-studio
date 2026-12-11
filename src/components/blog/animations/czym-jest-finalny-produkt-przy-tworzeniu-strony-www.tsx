// src/components/blog/animations/czym-jest-finalny-produkt-przy-tworzeniu-strony-www.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface DeliverableItem {
  id: string;
  badge: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  delayClass: string;
}

const FINAL_DELIVERABLES: readonly DeliverableItem[] = [
  {
    id: 'del-code',
    badge: '01',
    title: 'Kod źródłowy na własność',
    detail: 'Pełne prawa i brak abonamentu',
    x: 20,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'del-ssl',
    badge: '02',
    title: 'Domena + SSL (HTTPS)',
    detail: 'Bezpieczny hosting i poczta',
    x: 350,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'del-seo',
    badge: '03',
    title: 'Pakiet startowy SEO',
    detail: 'Schema.org + Search Console',
    x: 20,
    y: 146,
    delayClass: 'delay-400',
  },
  {
    id: 'del-qa',
    badge: '04',
    title: 'Audyt 95+ pkt i WCAG',
    detail: 'Przetestowana na telefonach',
    x: 350,
    y: 146,
    delayClass: 'delay-550',
  },
];

export default function CzymJestFinalnyProduktAnimation() {
  return (
    <BlogAnimationWrapper
      title="Co wchodzi w skład kompletnego finalnego produktu?"
      subtitle="4 elementy, które otrzymujesz przy odbiorze gotowej strony internetowej"
      ariaSummary="Schemat czterech składników kompletnego produktu końcowego przy odbiorze strony WWW: 01 Kod źródłowy na własność bez abonamentu, 02 Skonfigurowana domena i certyfikat SSL HTTPS, 03 Pakiet startowy SEO z danymi Schema.org i Google Search Console, 04 Potwierdzony audyt szybkości 95+ punktów i dostępności WCAG 2.2 AA."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 262"
          className="w-full h-auto select-none"
        >
          {/* Linie łączące 4 elementy z centralnym pakietem odbiorczym */}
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

          {/* 4 kafelki składników */}
          {FINAL_DELIVERABLES.map((item) => (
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
                {item.badge}
              </text>
              <text
                x="72"
                y="43"
                className="fill-zinc-100 text-[13px] font-semibold"
              >
                {item.title}
              </text>
              <text x="72" y="63" className="fill-zinc-300 text-[11.5px]">
                {item.detail}
              </text>
            </g>
          ))}

          {/* Centralny znak odbioru */}
          <g
            transform="translate(340, 131)"
            className={`transition-opacity duration-500 delay-600 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="24"
              className="fill-emerald-500 stroke-zinc-950"
              strokeWidth="3"
            />
            <text
              y="4"
              textAnchor="middle"
              className="fill-zinc-950 text-[10.5px] font-extrabold"
            >
              100%
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}