// src/components/blog/animations/czy-ai-zastapi-programiste-i-budowanie-strony-internetowej.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function CzyAiZastapiProgramisteAnimation() {
  return (
    <BlogAnimationWrapper
      title="Narzędzie AI kontra Programista — podział ról przy budowie strony"
      subtitle="Dlaczego sztuczna inteligencja przyspiesza szkicowanie, ale za jakość i bezpieczeństwo odpowiada człowiek"
      ariaSummary="Schemat podziału odpowiedzialności przy tworzeniu strony internetowej: po lewej narzędzie AI wspierające burzę mózgów, wstępny szkic i wyszukiwanie literówek; po prawej programista i projektant odpowiadający za logikę biznesową firmy, testy WCAG 2.2 AA na smartfonie i czytniku ekranu, bezpieczeństwo oraz umowę i prawa autorskie."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {/* LEWA KOLUMNA: Narzędzie AI (Asystent) */}
          <g
            transform="translate(20, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-100`}
          >
            <rect
              width="276"
              height="224"
              rx="14"
              className="fill-zinc-800/80 stroke-zinc-700"
              strokeWidth="1.5"
            />
            <text
              x="138"
              y="32"
              textAnchor="middle"
              className="fill-zinc-200 text-[13.5px] font-semibold"
            >
              Narzędzie AI (Asystent)
            </text>

            <rect
              x="18"
              y="52"
              width="240"
              height="40"
              rx="8"
              className="fill-zinc-900 stroke-zinc-700"
            />
            <text x="32" y="76" className="fill-zinc-300 text-[12px]">
              • Wstępna lista pytań i konspekt
            </text>

            <rect
              x="18"
              y="104"
              width="240"
              height="40"
              rx="8"
              className="fill-zinc-900 stroke-zinc-700"
            />
            <text x="32" y="128" className="fill-zinc-300 text-[12px]">
              • Szybki szkic prostego kodu
            </text>

            <rect
              x="18"
              y="156"
              width="240"
              height="40"
              rx="8"
              className="fill-zinc-900 stroke-zinc-700"
            />
            <text x="32" y="180" className="fill-zinc-300 text-[12px]">
              • Brak wiedzy o Twoim kliencie
            </text>
          </g>

          {/* ŚRODKOWY MOST WSPÓŁPRACY */}
          <line
            x1="296"
            y1="132"
            x2="384"
            y2="132"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeDasharray="88"
            strokeDashoffset={isVisible ? '0' : '88'}
            className="transition-[stroke-dashoffset] duration-700 delay-300 ease-out motion-reduce:transition-none"
          />
          <g
            transform="translate(340, 132)"
            className={`transition-opacity duration-500 delay-400 motion-reduce:transition-none ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <circle
              r="20"
              className="fill-zinc-950 stroke-emerald-400"
              strokeWidth="2"
            />
            <text
              y="4"
              textAnchor="middle"
              className="fill-emerald-300 text-[11px] font-bold"
            >
              +
            </text>
          </g>

          {/* PRAWA KOLUMNA: Programista i Projektant (Odpowiedzialność) */}
          <g
            transform="translate(384, 20)"
            className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            } delay-300`}
          >
            <rect
              width="276"
              height="224"
              rx="14"
              className="fill-emerald-950/40 stroke-emerald-500"
              strokeWidth="1.75"
            />
            <text
              x="138"
              y="32"
              textAnchor="middle"
              className="fill-emerald-300 text-[13.5px] font-bold"
            >
              Człowiek (Architekt i Twórca)
            </text>

            <rect
              x="18"
              y="52"
              width="240"
              height="40"
              rx="8"
              className="fill-zinc-900/90 stroke-emerald-500/40"
            />
            <text x="32" y="76" className="fill-zinc-100 text-[12px]">
              ✓ Strategia firmy i lokalne SEO
            </text>

            <rect
              x="18"
              y="104"
              width="240"
              height="40"
              rx="8"
              className="fill-zinc-900/90 stroke-emerald-500/40"
            />
            <text x="32" y="128" className="fill-zinc-100 text-[12px]">
              ✓ Audyt WCAG 2.2 AA i 95+ pkt
            </text>

            <rect
              x="18"
              y="156"
              width="240"
              height="40"
              rx="8"
              className="fill-zinc-900/90 stroke-emerald-500/40"
            />
            <text x="32" y="180" className="fill-emerald-300 text-[12px] font-semibold">
              ✓ Bezpieczeństwo i prawa na własność
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}