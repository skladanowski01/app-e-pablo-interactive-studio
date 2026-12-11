// src/components/home/ContactCtaSection.tsx
'use client';

import { useEffect, useRef } from 'react';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_INFO } from '@/data/contact/contact';
import { AmbientKeywordGrid } from '@/components/ui-home/AmbientKeywordGrid';

const CONTACT_KEYWORDS: readonly string[] = [
  'kontakt',
  'bez zobowiązań',
  'plan działania',
  'pierwsza rozmowa',
  'prosty start',
  'szybka odpowiedź',
  'rzeszów',
  'zdalnie',
  'telefon',
  'e-mail',
  'rozmowa',
  'wsparcie na start',
] as const;

export function ContactCtaSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const dropBallRef = useRef<HTMLDivElement | null>(null);
  const ripple1Ref = useRef<HTMLSpanElement | null>(null);
  const ripple2Ref = useRef<HTMLSpanElement | null>(null);
  const ripple3Ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const ballEl = dropBallRef.current;
    const r1 = ripple1Ref.current;
    const r2 = ripple2Ref.current;
    const r3 = ripple3Ref.current;

    if (!sectionEl || !ballEl || !r1 || !r2 || !r3) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.set(ballEl, { y: 0, opacity: 1, scale: 1 });
      gsap.set([r1, r2, r3], { opacity: 0 });
      return;
    }

    let dropTl: gsap.core.Timeline | null = null;
    let rippleTl: gsap.core.Timeline | null = null;
    let floatTween: gsap.core.Tween | null = null;
    let rafId: number | null = null;
    let isPlaying = false;

    const resetAnimation = () => {
      if (!isPlaying && dropTl === null && rippleTl === null) {
        gsap.set(ballEl, {
          y: -168,
          opacity: 0,
          scale: 0.75,
          force3D: true,
        });
        gsap.set([r1, r2, r3], {
          scale: 0.4,
          opacity: 0,
          force3D: true,
        });
        return;
      }

      isPlaying = false;
      dropTl?.kill();
      dropTl = null;
      rippleTl?.kill();
      rippleTl = null;
      floatTween?.kill();
      floatTween = null;

      gsap.set(ballEl, {
        y: -168,
        opacity: 0,
        scale: 0.75,
        scaleX: 0.75,
        scaleY: 0.75,
        force3D: true,
      });
      gsap.set([r1, r2, r3], {
        scale: 0.4,
        opacity: 0,
        force3D: true,
      });
    };

    const startRippleAndFloat = () => {
      floatTween = gsap.to(ballEl, {
        y: -7,
        duration: 2.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        force3D: true,
      });

      rippleTl = gsap.timeline({ repeat: -1, repeatDelay: 1.4 });

      rippleTl
        .fromTo(
          r1,
          { scale: 0.35, opacity: 0.6 },
          {
            scale: 12,
            opacity: 0,
            duration: 3.4,
            ease: 'power1.out',
            force3D: true,
          },
          0
        )
        .fromTo(
          r2,
          { scale: 0.35, opacity: 0.45 },
          {
            scale: 10.5,
            opacity: 0,
            duration: 3.4,
            ease: 'power1.out',
            force3D: true,
          },
          0.75
        )
        .fromTo(
          r3,
          { scale: 0.35, opacity: 0.3 },
          {
            scale: 9,
            opacity: 0,
            duration: 3.4,
            ease: 'power1.out',
            force3D: true,
          },
          1.5
        );
    };

    const playSequence = () => {
      if (isPlaying) return;
      resetAnimation();
      isPlaying = true;

      dropTl = gsap.timeline({ onComplete: startRippleAndFloat });
      dropTl
        .to(ballEl, {
          y: 0,
          opacity: 1,
          scale: 1,
          scaleX: 1,
          scaleY: 1,
          duration: 1.55,
          ease: 'power2.out',
          force3D: true,
        })
        .to(ballEl, {
          y: 5,
          scaleY: 0.9,
          scaleX: 1.08,
          duration: 0.25,
          ease: 'power1.inOut',
          force3D: true,
        })
        .to(ballEl, {
          y: 0,
          scaleY: 1,
          scaleX: 1,
          duration: 0.45,
          ease: 'sine.out',
          force3D: true,
        });
    };

    const checkSectionPosition = () => {
      rafId = null;
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight;

      if (rect.bottom <= 0 || rect.top >= vh) {
        resetAnimation();
        return;
      }

      if (!isPlaying && rect.top <= vh * 0.45 && rect.bottom >= vh * 0.25) {
        playSequence();
      }
    };

    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(checkSectionPosition);
    };

    resetAnimation();
    checkSectionPosition();

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      dropTl?.kill();
      rippleTl?.kill();
      floatTween?.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="kontakt"
      aria-labelledby="home-contact-heading"
      className="relative flex flex-col justify-center w-full px-6 py-16 overflow-x-clip border-t min-h-dvh md:px-16 md:py-20 bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)]"
    >
      {/* Dekoracyjna siatka słów kluczowych w tle */}
      <AmbientKeywordGrid keywords={CONTACT_KEYWORDS} />

      {/* Główna warstwa treści na wspólnej osi max-w-7xl */}
      <div className="relative z-10 w-full mx-auto max-w-7xl">
        <div className="relative flex flex-col justify-between gap-8 md:gap-10 md:flex-row md:items-center">
          <header className="max-w-3xl">
            <span className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary)]">
              Pierwszy krok bez zobowiązań // {CONTACT_INFO.city} i zdalnie
            </span>

            <h2 id="home-contact-heading" className="mt-3 md-headline-lg">
              Napisz do mnie. Wspólnie ustalimy, co chcemy osiągnąć.
            </h2>

            <p className="mt-4 md-body-lg">
              Napisz po prostu, na jakim etapie jesteś —{' '}
              <strong className="font-semibold text-[var(--md-sys-color-on-surface)]">
                nawet jeśli dopiero startujesz
              </strong>{' '}
              i nie masz jeszcze adresu strony ani gotowych tekstów. Przygotuję
              prosty plan działania na start lub bezpłatnie sprawdzę Twoją
              obecną stronę, czy dobrze otwiera się na telefonie i łatwo się ją
              czyta.
            </p>
          </header>

          {/* Wolna przestrzeń po prawej stronie nagłówka: kropla i powolne fale */}
          <div
            aria-hidden="true"
            className="relative flex items-center justify-center mx-auto pointer-events-none select-none w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 md:mx-0 md:mr-8 shrink-0"
          >
            <span
              ref={ripple1Ref}
              className="absolute w-7 h-7 rounded-full border border-[#2effb5]/70 opacity-0 will-change-transform"
            />
            <span
              ref={ripple2Ref}
              className="absolute w-7 h-7 rounded-full border border-[#2effb5]/50 opacity-0 will-change-transform"
            />
            <span
              ref={ripple3Ref}
              className="absolute w-7 h-7 rounded-full border border-[#2effb5]/35 opacity-0 will-change-transform"
            />
            <div
              ref={dropBallRef}
              className="relative w-4 h-4 rounded-full bg-[var(--md-sys-color-primary)] shadow-[0_0_24px_rgba(46,255,181,0.85)] will-change-transform"
            />
          </div>
        </div>

        {/* Druga pozioma belka litery F: bezpośrednie dane kontaktowe */}
        <div className="grid grid-cols-1 gap-6 mt-10 md:mt-12 md:grid-cols-3">
          <div className="flex items-start gap-3.5 p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container)]">
            <MapPin
              className="w-5 h-5 mt-0.5 text-[var(--md-sys-color-primary)] shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                Lokalizacja i spotkania
              </span>
              <span className="block mt-1.5 md-label-lg text-[var(--md-sys-color-on-surface)]">
                {CONTACT_INFO.companyName} — {CONTACT_INFO.city} i zdalnie
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container)]">
            <Phone
              className="w-5 h-5 mt-0.5 text-[var(--md-sys-color-primary)] shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                Bezpośredni telefon
              </span>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center min-h-[var(--md-sys-target-min)] md-label-lg rounded text-[var(--md-sys-color-on-surface)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container)]">
            <Mail
              className="w-5 h-5 mt-0.5 text-[var(--md-sys-color-primary)] shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                E-mail
              </span>
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center min-h-[var(--md-sys-target-min)] break-all md-label-lg rounded text-[var(--md-sys-color-on-surface)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Dolny pasek CTA */}
        <div className="flex flex-wrap items-center justify-start gap-4 mt-10">
          <ProgressBorderLink
            href="/kontakt"
            borderRadiusPx={8}
            strokeColorClass="stroke-[#e6fff5]"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[var(--md-sys-target-comfortable)] px-6 py-3.5 md-label-lg transition-colors rounded-lg bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface-container-low)]"
          >
            <span>Napisz przez formularz</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </ProgressBorderLink>

          <a
            href={CONTACT_INFO.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[var(--md-sys-target-comfortable)] px-5 py-3.5 md-label-lg transition-colors border rounded-lg border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:border-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface-container-low)]"
          >
            <span>Wizytówka w Google Firma</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
