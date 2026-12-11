// src/components/blog/animations/kazdy-moze-byc-twoim-klientem-dlaczego-wcag-sie-oplaca.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface AudienceGroup {
  id: string;
  tag: string;
  title: string;
  benefit: string;
  x: number;
  y: number;
  delayClass: string;
}

const AUDIENCE_GROUPS: readonly AudienceGroup[] = [
  {
    id: 'aud-seniors',
    tag: '60+',
    title: 'Seniorzy i osoby słabowidzące',
    benefit: 'Wyraźne litery, powiększanie i wysoki kontrast',
    x: 20,
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'aud-mobile',
    tag: 'Mobile',
    title: 'Klienci w pełnym słońcu na telefonie',
    benefit: 'Czytelność na zewnątrz i wygodne przyciski',
    x: 350,
    y: 22,
    delayClass: 'delay-250',
  },
  {
    id: 'aud-assist',
    tag: 'NVDA',
    title: 'Osoby niewidome i z dysfunkcją ruchu',
    benefit: 'Pełna obsługa klawiaturą i czytnikiem ekranu',
    x: 20,
    y: 146,
    delayClass: 'delay-400',
  },
  {
    id: 'aud-busy',
    tag: '1 ręka',
    title: 'Zabiegani rodzice i kierowcy (postój)',
    benefit: 'Prosty formularz i szybkie połączenie 1 kliknięciem',
    x: 350,
    y: 146,
    delayClass: 'delay-550',
  },
];

export default function KazdyMozeBycKlientemWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="Dlaczego dostępność WCAG 2.2 AA po prostu się opłaca?"
      subtitle="Usuwając bariery na stronie, otwierasz swoją firmę na cztery szerokie grupy klientów"
      ariaSummary="Diagram pokazujący cztery grupy odbiorców korzystających na wdrożeniu standardu WCAG 2.2 AA: 1. Seniorzy i osoby słabowidzące dzięki wyraźnym literom i wysokiemu kontrastowi; 2. Klienci przeglądający stronę na smartfonie w pełnym słońcu; 3. Osoby niewidome i z dysfunkcją ruchu obsługujące witrynę klawiaturą i czytnikiem ekranu; 4. Zabiegani użytkownicy korzystający z telefonu jedną ręką."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 262"
          className="w-full h-auto select-none"
        >
          {/* Linie łączące 4 grupy klientów ze znakiem dostępności w centrum */}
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

          {AUDIENCE_GROUPS.map((group) => (
            <g
              key={group.id}
              transform={`translate(${group.x}, ${group.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              } ${group.delayClass}`}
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
                width="54"
                height="46"
                rx="9"
                className="fill-emerald-950/90 stroke-emerald-500/70"
                strokeWidth="1.25"
              />
              <text
                x="41"
                y="51"
                textAnchor="middle"
                className="fill-emerald-400 text-[12px] font-bold"
              >
                {group.tag}
              </text>
              <text
                x="80"
                y="43"
                className="fill-zinc-100 text-[12.5px] font-semibold"
              >
                {group.title}
              </text>
              <text x="80" y="63" className="fill-zinc-300 text-[10.5px]">
                {group.benefit}
              </text>
            </g>
          ))}

          {/* Centralny węzeł */}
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
              100%
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}