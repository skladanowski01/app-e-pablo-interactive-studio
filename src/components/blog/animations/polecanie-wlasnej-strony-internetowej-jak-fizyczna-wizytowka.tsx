// src/components/blog/animations/polecanie-wlasnej-strony-internetowej-jak-fizyczna-wizytowka.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function PolecanieStronyJakWizytowkaAnimation() {
  return (
    <BlogAnimationWrapper
      title="Most między rozmową na żywo a Twoją stroną WWW"
      subtitle="Jak fizyczna wizytówka z prostym adresem i kodem QR zamienia spotkanie w zlecenie"
      ariaSummary="Diagram przepływu od spotkania na żywo do zlecenia: krok 1 Wręczenie papierowej wizytówki z krótkim adresem domeny i kodem QR; krok 2 Błyskawiczne otwarcie lekkiej strony WWW na smartfonie klienta w 0,8 sekundy z czytelnym kontrastem WCAG 2.2 AA; krok 3 Szybki zapis numeru telefonu i wysłanie zapytania."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 226"
          className="w-full h-auto select-none"
        >
          {/* Animowana linia łącząca 3 etapy */}
          <line
            x1="112"
            y1="82"
            x2="568"
            y2="82"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="456"
            strokeDashoffset={isVisible ? '0' : '456'}
            className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          />

          {/* Krok 1: Wizytówka i QR */}
          <g
            transform="translate(112, 82)"
            className={`transition-opacity duration-500 delay-100 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle r="30" className="fill-zinc-900 stroke-emerald-400" strokeWidth="2.25" />
            <text y="5" textAnchor="middle" className="fill-emerald-300 font-mono text-[12px] font-bold">
              QR
            </text>
            <rect x="-96" y="44" width="192" height="66" rx="10" className="fill-zinc-900 stroke-zinc-700" strokeWidth="1.5" />
            <text y="70" textAnchor="middle" className="fill-zinc-100 text-[12px] font-semibold">
              1. Wizytówka / QR
            </text>
            <text y="90" textAnchor="middle" className="fill-zinc-300 text-[11px]">
              Krótki adres na spotkaniu
            </text>
          </g>

          {/* Krok 2: Błyskawiczny podgląd na telefonie */}
          <g
            transform="translate(340, 82)"
            className={`transition-opacity duration-500 delay-350 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle r="30" className="fill-zinc-900 stroke-emerald-400" strokeWidth="2.25" />
            <text y="5" textAnchor="middle" className="fill-emerald-300 text-[12px] font-bold">
              0,8 s
            </text>
            <rect x="-96" y="44" width="192" height="66" rx="10" className="fill-zinc-900 stroke-zinc-700" strokeWidth="1.5" />
            <text y="70" textAnchor="middle" className="fill-zinc-100 text-[12px] font-semibold">
              2. Oferta w telefonie
            </text>
            <text y="90" textAnchor="middle" className="fill-zinc-300 text-[11px]">
              Czytelny układ WCAG 2.2 AA
            </text>
          </g>

          {/* Krok 3: Kontakt i zlecenie */}
          <g
            transform="translate(568, 82)"
            className={`transition-opacity duration-500 delay-600 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle r="30" className="fill-emerald-500" />
            <text y="5" textAnchor="middle" className="fill-zinc-950 text-[12px] font-extrabold">
              OK
            </text>
            <rect x="-96" y="44" width="192" height="66" rx="10" className="fill-emerald-950/65 stroke-emerald-500" strokeWidth="1.5" />
            <text y="70" textAnchor="middle" className="fill-emerald-300 text-[12px] font-bold">
              3. Zaufanie i telefon
            </text>
            <text y="90" textAnchor="middle" className="fill-zinc-200 text-[11px]">
              Polecenie zamienia się w klienta
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}