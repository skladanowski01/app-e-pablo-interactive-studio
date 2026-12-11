// src/components/blog/animations/projektowanie-i-programowanie-pod-odsluch-dla-osob-niewidomych-wcag.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface ScreenReaderElement {
  id: string;
  tag: string;
  spokenOutput: string;
  y: number;
  delayClass: string;
}

const SCREEN_READER_FLOW: readonly ScreenReaderElement[] = [
  {
    id: 'sr-skip',
    tag: 'Skip Link',
    spokenOutput: '„Przejdź bezpośrednio do głównej treści”',
    y: 22,
    delayClass: 'delay-100',
  },
  {
    id: 'sr-headings',
    tag: 'H1 → H2',
    spokenOutput: '„Nagłówek poziomu 1: Tworzenie stron WWW”',
    y: 80,
    delayClass: 'delay-250',
  },
  {
    id: 'sr-alt',
    tag: 'alt="..."',
    spokenOutput: '„Grafika: Wykres szybkości 98 punktów”',
    y: 138,
    delayClass: 'delay-400',
  },
  {
    id: 'sr-label',
    tag: '<label>',
    spokenOutput: '„Pole edycji: Twój numer telefonu, wymagane”',
    y: 196,
    delayClass: 'delay-550',
  },
];

export default function OdsluchDlaNiewidomychWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="Jak czytnik ekranu (NVDA / VoiceOver) odczytuje stronę WWW?"
      subtitle="Semantyczna struktura kodu pozwala osobie niewidomej wygodnie nawigować po całej ofercie"
      ariaSummary="Diagram czterech elementów kodu HTML odczytywanych przez czytnik ekranu NVDA lub VoiceOver osobie niewidomej: 1. Link pomijający nawigację Skip Link odczytywany jako Przejdź bezpośrednio do głównej treści; 2. Hierarchia nagłówków H1 do H2; 3. Atrybut alt opisujący zawartość wykresu lub zdjęcia; 4. Powiązana etykieta label informująca o wymaganym polu formularza."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 264"
          className="w-full h-auto select-none"
        >
          {SCREEN_READER_FLOW.map((item) => (
            <g
              key={item.id}
              transform={`translate(20, ${item.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-4 opacity-0'
              } ${item.delayClass}`}
            >
              {/* Znacznik w kodzie HTML */}
              <rect
                width="136"
                height="44"
                rx="9"
                className="fill-zinc-900 stroke-emerald-500/60"
                strokeWidth="1.5"
              />
              <text
                x="68"
                y="26"
                textAnchor="middle"
                className="fill-emerald-400 font-mono text-[12px] font-bold"
              >
                {item.tag}
              </text>

              {/* Fala dźwiękowa / połączenie */}
              <line
                x1="136"
                y1="22"
                x2="188"
                y2="22"
                stroke="#10b981"
                strokeWidth="2.25"
                strokeDasharray="52"
                strokeDashoffset={isVisible ? '0' : '52'}
                className={`transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none ${item.delayClass}`}
              />

              {/* Komunikat głosowy syntezatora */}
              <rect
                x="188"
                y="0"
                width="452"
                height="44"
                rx="9"
                className="fill-emerald-950/55 stroke-zinc-700"
                strokeWidth="1.25"
              />
              <text
                x="206"
                y="26"
                className="fill-zinc-100 text-[12px] font-medium"
              >
                {item.spokenOutput}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}