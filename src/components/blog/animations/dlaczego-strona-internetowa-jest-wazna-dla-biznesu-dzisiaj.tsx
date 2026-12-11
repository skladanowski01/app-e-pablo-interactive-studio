// src/components/blog/animations/dlaczego-strona-internetowa-jest-wazna-dla-biznesu-dzisiaj.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface TrafficChannel {
  id: string;
  label: string;
  x: number;
  y: number;
  delayClass: string;
}

const TRAFFIC_CHANNELS: readonly TrafficChannel[] = [
  { id: 'ch-google', label: 'Wyszukiwarka Google', x: 20, y: 28, delayClass: 'delay-100' },
  { id: 'ch-maps', label: 'Wizytówka Google Firma', x: 20, y: 184, delayClass: 'delay-250' },
  { id: 'ch-ref', label: 'Polecenia i kody QR', x: 462, y: 28, delayClass: 'delay-400' },
  { id: 'ch-ai', label: 'Asystenci i odpowiedzi AI', x: 462, y: 184, delayClass: 'delay-550' },
];

export default function DlaczegoStronaWaznaDzisiajAnimation() {
  return (
    <BlogAnimationWrapper
      title="Własna strona WWW jako centrum Twojej firmy w sieci"
      subtitle="Wszystkie kanały pozyskiwania klientów prowadzą do jednego miejsca, które należy w 100% do Ciebie"
      ariaSummary="Schemat sieciowy z własną stroną WWW w centrum jako biurem firmy czynnym 24 godziny na dobę, do którego doprowadzają ruch cztery kanały: wyszukiwarka Google, wizytówka Google Firma, polecenia i kody QR na wizytówkach oraz asystenci i odpowiedzi AI."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* Linie łączące 4 kanały z centralną stroną WWW */}
          {TRAFFIC_CHANNELS.map((ch) => {
            const startX = ch.x < 340 ? ch.x + 198 : ch.x;
            const startY = ch.y + 26;

            return (
              <line
                key={`hub-${ch.id}`}
                x1={startX}
                y1={startY}
                x2="340"
                y2="132"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="160"
                strokeDashoffset={isVisible ? '0' : '160'}
                className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${ch.delayClass}`}
              />
            );
          })}

          {/* Centrum: Twoja Strona WWW */}
          <g
            transform="translate(340, 132)"
            className={`transition-opacity duration-500 delay-200 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="66"
              className="fill-zinc-950 stroke-emerald-500/35"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <circle
              r="54"
              className="fill-emerald-950/90 stroke-emerald-400"
              strokeWidth="2"
            />
            <text
              y="-6"
              textAnchor="middle"
              className="fill-emerald-300 text-[12.5px] font-bold"
            >
              TWOJA STRONA
            </text>
            <text
              y="12"
              textAnchor="middle"
              className="fill-zinc-200 text-[10.5px]"
            >
              Biuro 24/7 na własność
            </text>
          </g>

          {/* 4 kafelki kanałów */}
          {TRAFFIC_CHANNELS.map((ch) => (
            <g
              key={ch.id}
              transform={`translate(${ch.x}, ${ch.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              } ${ch.delayClass}`}
            >
              <rect
                width="198"
                height="52"
                rx="11"
                className="fill-zinc-900 stroke-zinc-700"
                strokeWidth="1.5"
              />
              <text
                x="99"
                y="30"
                textAnchor="middle"
                className="fill-zinc-100 text-[12px] font-semibold"
              >
                {ch.label}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}