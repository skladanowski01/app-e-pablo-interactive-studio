// src/components/blog/animations/dlaczego-kontrast-jest-wazny-pod-wcag-2-2-aa.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface ContrastSample {
  id: string;
  ratio: string;
  status: string;
  sampleText: string;
  bgClass: string;
  textClass: string;
  badgeClass: string;
  y: number;
  delayClass: string;
}

const CONTRAST_SAMPLES: readonly ContrastSample[] = [
  {
    id: 'contrast-fail',
    ratio: '2.1 : 1',
    status: 'BŁĄD WCAG',
    sampleText: 'Jasnoszary tekst zlewa się z tłem w słońcu',
    bgClass: 'fill-zinc-800 stroke-rose-500/50',
    textClass: 'fill-zinc-500',
    badgeClass: 'fill-rose-400',
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'contrast-aa',
    ratio: '4.5 : 1',
    status: 'MINIMUM AA',
    sampleText: 'Wyraźny tekst czytelny dla każdego użytkownika',
    bgClass: 'fill-zinc-900 stroke-emerald-500/60',
    textClass: 'fill-zinc-200',
    badgeClass: 'fill-emerald-400',
    y: 98,
    delayClass: 'delay-300',
  },
  {
    id: 'contrast-aaa',
    ratio: '15.8 : 1',
    status: 'POZIOM AAA',
    sampleText: 'Maksymalna ostrość (standard stron E-Pablo)',
    bgClass: 'fill-zinc-950 stroke-emerald-400',
    textClass: 'fill-zinc-50',
    badgeClass: 'fill-emerald-300',
    y: 174,
    delayClass: 'delay-500',
  },
];

export default function DlaczegoKontrastWaznyWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="Współczynnik kontrastu WCAG 2.2 AA w praktyce"
      subtitle="Porównanie czytelności tekstu na ekranie smartfona i monitora"
      ariaSummary="Wizualizacja trzech poziomów kontrastu tekstu: pierwszy pasek z wynikiem 2.1 do 1 oznaczony jako błąd WCAG (jasnoszary napis zlewający się z tłem), drugi pasek 4.5 do 1 spełniający minimum WCAG 2.2 AA oraz trzeci pasek 15.8 do 1 osiągający najwyższy poziom czytelności AAA."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 250"
          className="w-full h-auto select-none"
        >
          {CONTRAST_SAMPLES.map((sample) => (
            <g
              key={sample.id}
              transform={`translate(20, ${sample.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-4 opacity-0'
              } ${sample.delayClass}`}
            >
              <rect
                width="640"
                height="60"
                rx="12"
                className={sample.bgClass}
                strokeWidth="1.5"
              />
              {/* Współczynnik kontrastu po lewej */}
              <text
                x="22"
                y="36"
                className={`${sample.badgeClass} font-mono text-[15px] font-bold`}
              >
                {sample.ratio}
              </text>

              {/* Przykładowy tekst na środku */}
              <text
                x="124"
                y="35"
                className={`${sample.textClass} text-[13px] font-medium`}
              >
                {sample.sampleText}
              </text>

              {/* Status po prawej */}
              <text
                x="618"
                y="35"
                textAnchor="end"
                className={`${sample.badgeClass} text-[11.5px] font-bold tracking-wider`}
              >
                {sample.status}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}