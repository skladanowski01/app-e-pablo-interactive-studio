// src/components/blog/animations/lekkie-strony-na-smartfonie-szybkosc-i-seo.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function LekkieStronyNaSmartfonieSeoAnimation() {
  return (
    <BlogAnimationWrapper
      title="Szybkość otwierania na smartfonie (LTE / 5G) a utrata klientów"
      subtitle="Google ocenia stronę najpierw w wersji mobilnej (Mobile-First Indexing)"
      ariaSummary="Wykres porównujący czas ładowania strony na smartfonie i reakcję klientów: ciężki szablon otwierający się w 5,2 sekundy powoduje rezygnację ponad połowy odwiedzających przed zobaczeniem oferty; lekka strona React i Next.js otwierająca się w 0,8 sekundy utrzymuje uwagę klienta i zdobywa wysoką ocenę Google."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 246"
          className="w-full h-auto select-none"
        >
          {/* GÓRNY PASEK: Ciężka strona (5.2 s) */}
          <g transform="translate(20, 22)">
            <text x="0" y="16" className="fill-zinc-100 text-[12.5px] font-semibold">
              Ciężka strona z kreatorem i niezmniejszonymi zdjęciami
            </text>
            <rect
              x="0"
              y="26"
              width="510"
              height="24"
              rx="6"
              className="fill-zinc-800"
            />
            <rect
              x="0"
              y="26"
              width={isVisible ? 470 : 0}
              height="24"
              rx="6"
              className="fill-rose-500 transition-[width] duration-1000 delay-150 ease-out motion-reduce:transition-none"
            />
            <text x="526" y="43" className="fill-rose-300 text-[13.5px] font-bold">
              5,2 sekundy
            </text>
            <text x="0" y="68" className="fill-zinc-300 text-[11px]">
              Ponad 50% użytkowników zamyka kartę w telefonie po 3 sekundach czekania
            </text>
          </g>

          {/* SEPARATOR */}
          <line
            x1="20"
            y1="114"
            x2="660"
            y2="114"
            stroke="#27272a"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* DOLNY PASEK: Lekka strona React / Next.js (0.8 s) */}
          <g transform="translate(20, 134)">
            <text x="0" y="16" className="fill-emerald-300 text-[12.5px] font-bold">
              Lekka strona React / Next.js (waga poniżej 150 KB na start)
            </text>
            <rect
              x="0"
              y="26"
              width="510"
              height="24"
              rx="6"
              className="fill-zinc-800"
            />
            <rect
              x="0"
              y="26"
              width={isVisible ? 74 : 0}
              height="24"
              rx="6"
              className="fill-emerald-500 transition-[width] duration-700 delay-350 ease-out motion-reduce:transition-none"
            />
            <text x="526" y="43" className="fill-emerald-400 text-[13.5px] font-bold">
              0,8 sekundy
            </text>
            <text x="0" y="68" className="fill-zinc-200 text-[11px]">
              Natychmiastowe wyświetlenie oferty + zielona strefa 95+ pkt w Google PageSpeed
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}