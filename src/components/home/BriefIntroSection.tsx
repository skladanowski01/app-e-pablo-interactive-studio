// src/components/home/BriefIntroSection.tsx
'use client';

import { useEffect, useRef } from 'react';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ClipboardList,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import { AmbientKeywordGrid } from '@/components/ui-home/AmbientKeywordGrid';

gsap.registerPlugin(ScrollTrigger);

const BRIEF_KEYWORDS: readonly string[] = [
  'brief',
  'bez presji',
  'cel strony',
  'nieobowiązkowy',
  '3–5 minut',
  'pomysł',
  'grupa docelowa',
  'funkcje',
  'styl',
  'inspiracje',
  'termin',
  'rozmowa',
] as const;

interface BriefIntroSectionProps {
  formHref?: string;
}

export default function BriefIntroSection({
  formHref = '/brief#formularz',
}: BriefIntroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mascotCornerRef = useRef<HTMLDivElement | null>(null);
  const handGroupRef = useRef<SVGGElement | null>(null);
  const miniBallRef = useRef<HTMLSpanElement | null>(null);
  const buttonWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const mascotEl = mascotCornerRef.current;
    const handEl = handGroupRef.current;
    const miniBallEl = miniBallRef.current;
    const buttonEl =
      buttonWrapperRef.current?.querySelector('a') ?? buttonWrapperRef.current;

    if (!sectionEl || !mascotEl || !handEl || !miniBallEl || !buttonEl) {
      return;
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.set(mascotEl, { x: 0, y: 0, opacity: 1 });
      gsap.set(miniBallEl, { opacity: 0 });
      gsap.set(buttonEl, { backgroundColor: '#2effb5' });
      return;
    }

    const getThrowCoords = () => {
      const sectionRect = sectionEl.getBoundingClientRect();
      const mascotRect = mascotEl.getBoundingClientRect();
      const buttonRect = buttonEl.getBoundingClientRect();

      const startX =
        mascotRect.left - sectionRect.left + mascotRect.width * 0.22;
      const startY =
        mascotRect.top - sectionRect.top + mascotRect.height * 0.25;

      const targetX =
        buttonRect.left - sectionRect.left + buttonRect.width * 0.5;
      const targetY =
        buttonRect.top - sectionRect.top + buttonRect.height * 0.5;

      const peakY = Math.max(24, Math.min(startY, targetY) - 90);

      return { startX, startY, targetX, targetY, peakY };
    };

    const resetVisuals = () => {
      gsap.set(mascotEl, {
        x: 110,
        y: 110,
        opacity: 0,
        force3D: true,
      });
      gsap.set(handEl, {
        rotation: 0,
        transformOrigin: '56px 96px',
      });
      gsap.set(miniBallEl, {
        x: -100,
        y: -100,
        opacity: 0,
        scale: 1,
        force3D: true,
      });
      gsap.set(buttonEl, {
        backgroundColor: '#f1f3f2',
        scale: 1,
        force3D: true,
      });
    };

    resetVisuals();

    let activeTl: gsap.core.Timeline | null = null;

    const playThrowSequence = () => {
      activeTl?.kill();
      resetVisuals();

      const { startX, startY, targetX, targetY, peakY } = getThrowCoords();

      const tl = gsap.timeline();

      tl.to(mascotEl, {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'back.out(1.4)',
        force3D: true,
      })
        .to(handEl, { rotation: -26, duration: 0.22, ease: 'power1.inOut' })
        .to(handEl, { rotation: 20, duration: 0.22, ease: 'power1.inOut' })
        .to(handEl, { rotation: -22, duration: 0.22, ease: 'power1.inOut' })
        .to(handEl, { rotation: 16, duration: 0.22, ease: 'power1.inOut' })
        .to({}, { duration: 0.6 })
        .to(handEl, { rotation: 30, duration: 0.18, ease: 'power2.in' })
        .to(handEl, { rotation: -34, duration: 0.15, ease: 'power2.out' })
        .set(
          miniBallEl,
          {
            x: startX,
            y: startY,
            opacity: 1,
            scale: 1,
            force3D: true,
          },
          '-=0.05'
        )
        .addLabel('fly')
        .to(
          miniBallEl,
          {
            x: targetX,
            duration: 0.65,
            ease: 'none',
            force3D: true,
          },
          'fly'
        )
        .to(
          miniBallEl,
          {
            y: peakY,
            duration: 0.325,
            ease: 'power2.out',
            force3D: true,
          },
          'fly'
        )
        .to(
          miniBallEl,
          {
            y: targetY,
            duration: 0.325,
            ease: 'power2.in',
            force3D: true,
          },
          'fly+=0.325'
        )
        .to(
          handEl,
          { rotation: 0, duration: 0.28, ease: 'power2.out' },
          'fly+=0.15'
        )
        .addLabel('hit')
        .set(miniBallEl, { opacity: 0 }, 'hit')
        .to(
          buttonEl,
          {
            backgroundColor: '#2effb5',
            scale: 0.96,
            duration: 0.14,
            ease: 'power2.out',
            force3D: true,
          },
          'hit'
        )
        .to(
          buttonEl,
          {
            scale: 1,
            duration: 0.35,
            ease: 'elastic.out(1, 0.5)',
            force3D: true,
          },
          'hit+=0.14'
        );

      activeTl = tl;
    };

    const playTrigger = ScrollTrigger.create({
      trigger: sectionEl,
      start: 'top 35%',
      end: 'bottom 95%',
      onEnter: playThrowSequence,
      onEnterBack: playThrowSequence,
      invalidateOnRefresh: true,
    });

    const resetTrigger = ScrollTrigger.create({
      trigger: sectionEl,
      start: 'top bottom',
      end: 'bottom top',
      onLeave: () => {
        activeTl?.kill();
        activeTl = null;
        resetVisuals();
      },
      onLeaveBack: () => {
        activeTl?.kill();
        activeTl = null;
        resetVisuals();
      },
    });

    return () => {
      activeTl?.kill();
      playTrigger.kill();
      resetTrigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="czym-jest-brief"
      aria-labelledby="brief-intro-heading"
      className="relative flex flex-col justify-center w-full px-6 pt-20 pb-36 overflow-hidden border-t min-h-dvh sm:pb-24 md:px-16 bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)]"
    >
      {/* Tło z frazami dopasowanymi do briefu */}
      <AmbientKeywordGrid keywords={BRIEF_KEYWORDS} />

      {/* Rzucana mini kulka liczona względem sekcji */}
      <span
        ref={miniBallRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-30 w-4 h-4 -mt-2 -ml-2 rounded-full bg-[var(--md-sys-color-primary)] shadow-[0_0_14px_rgba(46,255,181,0.9)] will-change-transform"
      />

      {/* Ćwiartka kulki w prawym dolnym rogu sekcji */}
      <div
        ref={mascotCornerRef}
        aria-hidden="true"
        className="absolute bottom-0 right-0 z-20 pointer-events-none w-28 h-28 sm:w-44 sm:h-44 will-change-transform"
      >
        <svg
          viewBox="0 0 180 180"
          className="w-full h-full overflow-visible select-none"
        >
          <g ref={handGroupRef}>
            <path
              d="M 56 96 C 36 82, 26 60, 32 42"
              fill="none"
              stroke="#2effb5"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="32" cy="40" r="9" fill="#2effb5" />
          </g>

          <path
            d="M 180 48 A 132 132 0 0 0 48 180 L 180 180 Z"
            fill="#2effb5"
          />

          <circle cx="118" cy="126" r="6" fill="#09090b" />
          <circle cx="148" cy="116" r="6" fill="#09090b" />
        </svg>
      </div>

      {/* Główny kontener na wspólnej osi max-w-7xl */}
      <div className="relative z-10 w-full mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 font-mono uppercase border rounded-full md-label-sm text-[var(--md-sys-color-primary)] border-[#2effb5]/40 bg-[var(--md-sys-color-surface)]/75">
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Wypełnienie jest nieobowiązkowe</span>
          </span>

          <h2 id="brief-intro-heading" className="mt-4 md-headline-lg">
            Czym jest brief i dlaczego warto do niego zajrzeć?
          </h2>

          <p className="mt-4 md-body-lg">
            Brief to po prostu krótki zestaw pytań o Twoją firmę i pomysł na
            stronę.{' '}
            <strong className="font-semibold text-[var(--md-sys-color-on-surface)]">
              Jego wypełnienie jest całkowicie nieobowiązkowe
            </strong>{' '}
            — nie musisz znać się na technologii ani odpowiadać na wszystko.
            Dzięki niemu jeszcze przed pierwszą rozmową poznam Twój pomysł i od
            razu lepiej Ci podpowiem.
          </p>
        </header>

        <div className="grid w-full grid-cols-1 gap-6 mt-12 sm:grid-cols-2">
          <div className="flex items-start gap-3.5 p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container)]">
            <ClipboardList
              className="w-5 h-5 mt-0.5 text-[var(--md-sys-color-primary)] shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <strong className="block md-headline-sm">
                Złapiesz jasny kierunek
              </strong>
              <p className="mt-1.5 md-body-md">
                Pytania pomagają poukładać w głowie, co ma znaleźć się na stronie
                i dla kogo ją tworzymy.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container)]">
            <HeartHandshake
              className="w-5 h-5 mt-0.5 text-[var(--md-sys-color-primary)] shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <strong className="block md-headline-sm">
                Zero presji i trudnych pojęć
              </strong>
              <p className="mt-1.5 md-body-md">
                Jeśli nie znasz odpowiedzi na jakieś pytanie, zostaw je puste —
                wspólnie dobierzemy najlepsze rozwiązanie.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-4 mt-10">
          <div ref={buttonWrapperRef} className="inline-flex w-full sm:w-auto">
            <ProgressBorderLink
              href={formHref}
              borderRadiusPx={8}
              strokeColorClass="stroke-zinc-950"
              className="w-full sm:w-auto inline-flex items-center gap-2 min-h-[var(--md-sys-target-comfortable)] px-6 py-3.5 md-label-lg rounded-lg bg-[var(--md-sys-color-on-surface)] text-[var(--md-sys-color-on-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface-container-low)] will-change-transform"
            >
              <span>Przejdź do formularza briefu</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </ProgressBorderLink>
          </div>

          <span className="md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
            Zajmuje ok. 3–5 minut • Bez żadnych zobowiązań
          </span>
        </div>
      </div>
    </section>
  );
}
