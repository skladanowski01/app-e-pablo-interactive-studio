// src/components/blog/animations/poczatek-dzialalnosci-czy-wystarczy-sama-wizytowka-google.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function PoczatekDzialalnosciWizytowkaGoogleAnimation() {
  return (
    <BlogAnimationWrapper
      title="Sama wizytówka Google kontra duet: Profil Firmy + własna strona WWW"
      subtitle="Dlaczego własna strona zamienia przeglądających Mapy Google w zdecydowanych klientów"
      ariaSummary="Porównanie dwóch wariantów obecności nowej firmy w sieci: po lewej sam Profil Firmy w Google (szybki start na Mapach, ale brak miejsca na pełną ofertę, cennik i brak pełnej własności platformy); po prawej połączenie Profilu Firmy w Google z własną lekką stroną WWW, które daje szczegółową ofertę, kalkulator wyceny i znacznie wyższą konwersję zapytań."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 250"
          className="w-full h-auto select-none"
        >
          {/* LEWA STRONA: Sama wizytówka Google */}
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
              className="fill-zinc-200 text-[13px] font-semibold"
            >
              Tylko Profil Firmy w Google
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-zinc-700" />
            <text x="32" y="72" className="fill-zinc-200 text-[11.5px]">
              + Darmowy start i pinezka na Mapach
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-amber-500/40" />
            <text x="32" y="122" className="fill-amber-300 text-[11.5px]">
              − Mało miejsca na opis usług i ceny
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-zinc-800/80 stroke-amber-500/40" />
            <text x="32" y="172" className="fill-amber-300 text-[11.5px]">
              − Brak pozycji na dziesiątki pytań SEO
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

          {/* PRAWA STRONA: Wizytówka + Strona WWW */}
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
              Profil Google + Własna Strona WWW
            </text>

            <rect x="18" y="48" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="72" className="fill-zinc-100 text-[11.5px]">
              ✓ Mapy Google + pełna oferta i cennik
            </text>

            <rect x="18" y="98" width="266" height="40" rx="8" className="fill-zinc-900 stroke-emerald-500/40" />
            <text x="32" y="122" className="fill-zinc-100 text-[11.5px]">
              ✓ 2× wyższe zaufanie przed telefonem
            </text>

            <rect x="18" y="148" width="266" height="40" rx="8" className="fill-emerald-500/20 stroke-emerald-400" />
            <text x="32" y="172" className="fill-emerald-300 text-[11.5px] font-semibold">
              ✓ 100% własności (95+ pkt i WCAG AA)
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}