// src/components/blog/animations/ustawa-o-dostepnosci-cyfrowej-i-eaa-kto-musi-miec-wcag.tsx
'use client';

import React from 'react';
import { BlogAnimationWrapper } from '../BlogAnimationWrapper';

interface LawGroupCard {
  id: string;
  badge: string;
  title: string;
  detail: string;
  y: number;
  isMandatory?: boolean;
  delayClass: string;
}

const ACCESSIBILITY_LAW_GROUPS: readonly LawGroupCard[] = [
  {
    id: 'law-public',
    badge: 'Obowiązek',
    title: 'Instytucje publiczne, urzędy, szkoły i przychodnie NFZ',
    detail: 'Ustawa o dostępności cyfrowej + obowiązkowa Deklaracja Dostępności',
    y: 22,
    isMandatory: true,
    delayClass: 'delay-100',
  },
  {
    id: 'law-eaa',
    badge: 'Od 28.06.2025',
    title: 'Sklepy e-commerce, banki, transport i telekomunikacja',
    detail: 'Polski Akt o Dostępności (EAA) — dotyczy średnich i dużych firm',
    y: 88,
    isMandatory: true,
    delayClass: 'delay-300',
  },
  {
    id: 'law-micro',
    badge: 'Przewaga',
    title: 'Mikroprzedsiębiorcy (poniżej 10 osób i 2 mln EUR)',
    detail: 'Usługi zwolnione z rygoru ustawy, ale WCAG 2.2 AA daje przewagę i dotacje UE',
    y: 154,
    delayClass: 'delay-500',
  },
];

export default function UstawaIEaaKtoMusiMiecWcagAnimation() {
  return (
    <BlogAnimationWrapper
      title="Kogo dotyczy ustawa o dostępności cyfrowej i Polski Akt o Dostępności (EAA)?"
      subtitle="Przejrzysty podział przepisów obowiązujących w Polsce oraz korzyści dla małych firm"
      ariaSummary="Zestawienie trzech grup podmiotów w świetle przepisów o dostępności cyfrowej i Polskiego Aktu o Dostępności EAA obowiązującego od 28 czerwca 2025 roku: 1. Instytucje publiczne, urzędy, szkoły i placówki medyczne mają obowiązek pełnej dostępności i deklaracji; 2. Średnie i duże firmy w branżach e-commerce, bankowości, transportu i telekomunikacji objęte są Polskim Aktem o Dostępności EAA; 3. Mikroprzedsiębiorcy świadczący usługi są zwolnieni z rygoru ustawy, ale wdrożenie WCAG 2.2 AA daje im przewagę rynkową i dostęp do dotacji."
    >
      {(isVisible) => (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 680 236"
          className="w-full h-auto select-none"
        >
          {ACCESSIBILITY_LAW_GROUPS.map((group) => (
            <g
              key={group.id}
              transform={`translate(20, ${group.y})`}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-4 opacity-0'
              } ${group.delayClass}`}
            >
              <rect
                width="640"
                height="52"
                rx="11"
                className={
                  group.isMandatory
                    ? 'fill-emerald-950/55 stroke-emerald-500/80'
                    : 'fill-zinc-900 stroke-zinc-700'
                }
                strokeWidth="1.5"
              />
              <rect
                x="12"
                y="12"
                width="106"
                height="28"
                rx="7"
                className={
                  group.isMandatory ? 'fill-emerald-500' : 'fill-zinc-800'
                }
              />
              <text
                x="65"
                y="30"
                textAnchor="middle"
                className={
                  group.isMandatory
                    ? 'fill-zinc-950 text-[11px] font-extrabold'
                    : 'fill-emerald-400 text-[11px] font-bold'
                }
              >
                {group.badge}
              </text>

              <text
                x="132"
                y="24"
                className="fill-zinc-100 text-[12.5px] font-semibold"
              >
                {group.title}
              </text>
              <text x="132" y="41" className="fill-zinc-300 text-[11px]">
                {group.detail}
              </text>
            </g>
          ))}
        </svg>
      )}
    </BlogAnimationWrapper>
  );
}