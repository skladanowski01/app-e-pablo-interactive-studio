// src/components/home/AboutCompanyPreviewSection.tsx
'use client';

import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '@/data/contact/contact';
import { CompanyProcessChart } from '@/components/about/CompanyProcessChart';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

export default function AboutCompanyPreviewSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const centerStageRef = useRef<HTMLDivElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id="o-firmie-skrot"
      aria-labelledby="about-preview-heading"
      className="relative z-0 w-full border-t bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)] lg:h-[520vh]"
    >
      {/* Przyklejony widok 100dvh od lg z bezpiecznym odstępem pod stałą nawigację */}
      <div className="relative flex flex-col justify-start w-full px-6 pt-24 pb-16 overflow-x-clip min-h-dvh md:px-16 md:pt-28 lg:sticky lg:top-0 lg:justify-center lg:pt-28 lg:pb-12">
        {/* Szmaragdowy neonowy blur w tle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[680px] sm:h-[680px] rounded-full bg-[#2effb5]/[0.07] blur-[120px]"
        />

        {/* Scena startowa na środku ekranu */}
        <div
          ref={centerStageRef}
          aria-hidden="true"
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none left-1/2 top-1/2"
        >
          <div
            data-water-wave
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-[#2effb5]/60 will-change-transform"
          />
          <div
            data-water-wave
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full border border-[#2effb5]/40 will-change-transform"
          />
          <div
            data-water-wave
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-[#2effb5]/20 will-change-transform"
          />

          <div
            data-center-ball
            className="relative w-4 h-4 rounded-full bg-[var(--md-sys-color-primary)] shadow-[0_0_20px_rgba(46,255,181,0.85)] will-change-transform"
          />
        </div>

        {/* Główna warstwa treści z ujednoliconym max-w-7xl */}
        <div className="relative z-10 w-full mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div
              data-about-reveal
              className="lg:col-span-7 will-change-transform"
            >
              <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary)]">
                Kim jestem // {CONTACT_INFO.city} i zdalnie
              </span>

              <h2 id="about-preview-heading" className="mt-3 md-headline-lg">
                Pomagam tym, którzy dopiero zaczynają w sieci.
              </h2>

              <p className="mt-4 md-body-lg">
                Nazywam się{' '}
                <strong className="font-semibold text-[var(--md-sys-color-on-surface)]">
                  Paweł
                </strong>{' '}
                i prowadzę studio{' '}
                <strong className="font-semibold text-[var(--md-sys-color-on-surface)]">
                  E-Pablo
                </strong>
                . Wiem, że wejście do internetu potrafi przytłoczyć — dlatego
                tłumaczę każdy krok zwykłym językiem, bez oceniania i bez
                pośpiechu. Łączę doświadczenie grafika z czystym kodem, żeby
                Twoja strona była estetyczna, prosta w odbiorze i realnie
                wspierała firmę.
              </p>
            </div>

            <aside
              data-about-reveal
              className="p-5 border rounded-2xl sm:p-6 border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] lg:col-span-5 will-change-transform"
            >
              <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary)]">
                Jak wygląda współpraca
              </span>

              <ul className="mt-3 space-y-2.5 md-body-md">
                <li className="pb-2.5 border-b border-[var(--md-sys-color-outline-variant)]">
                  <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                    Bezpośredni kontakt
                  </span>
                  <span className="block mt-0.5 text-[var(--md-sys-color-on-surface)]">
                    Rozmawiasz wyłącznie ze mną — od pomysłu po uruchomienie
                  </span>
                </li>
                <li className="pb-2.5 border-b border-[var(--md-sys-color-outline-variant)]">
                  <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                    Język bez barier
                  </span>
                  <span className="block mt-0.5 text-[var(--md-sys-color-on-surface)]">
                    Każdą decyzję omawiamy po ludzku, bez technicznych skrótów
                  </span>
                </li>
                <li>
                  <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                    Zasięg działania
                  </span>
                  <span className="block mt-0.5 text-[var(--md-sys-color-on-surface)]">
                    {CONTACT_INFO.city}, Podkarpacie oraz zdalnie w całej Polsce
                  </span>
                </li>
              </ul>
            </aside>
          </div>

          <CompanyProcessChart
            sectionRef={sectionRef}
            centerStageRef={centerStageRef}
          />

          <div
            data-about-reveal
            className="flex flex-wrap items-center gap-4 mt-6 will-change-transform"
          >
            <ProgressBorderLink
              href="/o-firmie"
              borderRadiusPx={8}
              strokeColorClass="stroke-zinc-950"
              className="w-full sm:w-auto md-label-lg min-h-[var(--md-sys-target-comfortable)] px-6 py-3.5 transition-colors rounded-lg bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface-container-low)]"
            >
              <span>Poznaj mnie bliżej</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </ProgressBorderLink>
          </div>
        </div>
      </div>
    </section>
  );
}
