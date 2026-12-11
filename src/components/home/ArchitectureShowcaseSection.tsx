// src/components/home/ArchitectureShowcaseSection.tsx
'use client';

import { useRef } from 'react';
import { BookOpen } from 'lucide-react';
import { AmbientKeywordGrid } from '@/components/ui-home/AmbientKeywordGrid';
import { ArchitecturePieChartStage } from '@/components/architecture/ArchitecturePieChartStage';
import { ArchitecturePillarsGrid } from '@/components/architecture/ArchitecturePillarsGrid';
import { useArchitectureRippleScroll } from '@/hooks/architecture/useArchitectureRippleScroll';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

const FOUR_PILLARS_POST_HREF = '/architektura';

export default function ArchitectureShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useArchitectureRippleScroll({
    sectionRef,
    stageRef,
    ballRef,
    contentRef,
  });

  return (
    <section
      ref={sectionRef}
      id="filary-architektury"
      aria-labelledby="architecture-showcase-heading"
      className="relative flex items-center justify-center w-full overflow-hidden border-t min-h-svh bg-[var(--md-sys-color-surface)] border-[var(--md-sys-color-outline-variant)]"
    >
      {/* Tło siatki z oddychającymi hasłami rozciągniętymi pod sam obwód sekcji */}
      <AmbientKeywordGrid />

      {/* SCENA 1: Spadek piłeczki -> fale -> 4 ćwiartki składające się w wykres kołowy */}
      <ArchitecturePieChartStage stageRef={stageRef} ballRef={ballRef} />

      {/* SCENA 2: Wyjaśnienie 4 filarów jakości i rocznych kosztów utrzymania */}
      <div
        ref={contentRef}
        className="relative z-20 w-full px-6 py-16 mx-auto md:px-16 will-change-transform"
      >
        <div className="w-full mx-auto max-w-7xl">
          {/* Górna belka litery F */}
          <header className="max-w-3xl">
            <span
              data-arch-reveal
              className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary)] will-change-transform"
            >
              Jak buduję strony // Bez ukrytych kosztów
            </span>
            <h2
              id="architecture-showcase-heading"
              data-arch-reveal
              className="mt-3 md-headline-lg will-change-transform"
            >
              Z czego składa się solidna pierwsza strona?
            </h2>
            <p
              data-arch-reveal
              className="mt-4 md-body-lg will-change-transform"
            >
              Każdą stronę opieram na czterech prostych zasadach, żeby działała
              lekko i nie sprawiała kłopotów po starcie. Niżej zobaczysz też
              realne roczne koszty własnego adresu strony i serwera.
            </p>
          </header>

          {/* 4 filary + orientacyjne koszty domeny (.pl, .com) i serwera */}
          <ArchitecturePillarsGrid />

          {/* Dolne CTA — bez powtarzania linków do oferty i bloga */}
          <div
            data-arch-reveal
            className="flex flex-wrap items-center gap-4 mt-8 will-change-transform"
          >
            <ProgressBorderLink
              href={FOUR_PILLARS_POST_HREF}
              borderRadiusPx={8}
              strokeColorClass="stroke-zinc-950"
              className="w-full sm:w-auto md-label-lg min-h-[var(--md-sys-target-comfortable)] px-6 py-3.5 transition-colors rounded-lg bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface)]"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Zobacz 4 filary krok po kroku</span>
            </ProgressBorderLink>
          </div>
        </div>
      </div>
    </section>
  );
}
