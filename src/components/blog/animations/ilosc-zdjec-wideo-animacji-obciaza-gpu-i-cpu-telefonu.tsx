// src/components/blog/animations/ilosc-zdjec-wideo-animacji-obciaza-gpu-i-cpu-telefonu.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

export default function ZdjeciaWideoAnimacjeObciazenieGpuCpuAnimation() {
  return (
    <BlogAnimationWrapper
      title="Obciążenie procesora (CPU) i grafiki (GPU) w smartfonie klienta"
      subtitle="Porównanie strony przeładowanej multimediami ze stroną zoptymalizowaną w React i WebP"
      ariaSummary="Wykres porównujący zużycie zasobów smartfona klienta: na górze przeładowana strona z filmem w tle, zdjęciami 4K i ciężkimi efektami generuje 88 procent obciążenia procesora CPU i układu GPU oraz spadek płynności klatek; na dole zoptymalizowana strona w React z obrazami WebP zużywa tylko 16 procent zasobów i utrzymuje płynne 60 klatek na sekundę."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 246"
          className="w-full h-auto select-none"
        >
          {/* GÓRNY BLOK: Przeładowana strona */}
          <g transform="translate(20, 22)">
            <text x="0" y="16" className="fill-zinc-100 text-[12.5px] font-semibold">
              Strona przeładowana: wideo w tle + zdjęcia 4K + ciężkie skrypty
            </text>
            <rect
              x="0"
              y="26"
              width="520"
              height="24"
              rx="6"
              className="fill-zinc-800"
            />
            <rect
              x="0"
              y="26"
              width={isVisible ? 458 : 0}
              height="24"
              rx="6"
              className="fill-rose-500 transition-[width] duration-700 delay-150 ease-out motion-reduce:transition-none"
            />
            <text x="536" y="43" className="fill-rose-300 text-[13px] font-bold">
              88% CPU/GPU
            </text>
            <text x="0" y="68" className="fill-zinc-300 text-[11px]">
              Skutek: klatkowanie przy przewijaniu, nagrzewanie telefonu i słaby wynik INP w Google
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

          {/* DOLNY BLOK: Lekka strona React + WebP + SVG */}
          <g transform="translate(20, 134)">
            <text x="0" y="16" className="fill-emerald-300 text-[12.5px] font-bold">
              Strona zoptymalizowana: obrazy WebP + lekkie wektory SVG (E-Pablo)
            </text>
            <rect
              x="0"
              y="26"
              width="520"
              height="24"
              rx="6"
              className="fill-zinc-800"
            />
            <rect
              x="0"
              y="26"
              width={isVisible ? 84 : 0}
              height="24"
              rx="6"
              className="fill-emerald-500 transition-[width] duration-700 delay-350 ease-out motion-reduce:transition-none"
            />
            <text x="536" y="43" className="fill-emerald-400 text-[13px] font-bold">
              16% CPU/GPU
            </text>
            <text x="0" y="68" className="fill-zinc-200 text-[11px]">
              Skutek: stała płynność 60 kl./s, oszczędność baterii i wynik 95+ pkt w PageSpeed Insights
            </text>
          </g>
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}