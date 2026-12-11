// src/components/home/ConsultationBoundarySection.tsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  CheckCircle2,
  FileSignature,
  Lock,
} from 'lucide-react';
import { AmbientKeywordGrid } from '@/components/ui-home/AmbientKeywordGrid';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

const BOUNDARY_KEYWORDS: readonly string[] = [
  'bezpłatna konsultacja',
  'jasne zasady',
  'umowa o dzieło',
  'zadatek',
  'wycena',
  'zakres prac',
  'prawa autorskie',
  'bezpieczeństwo',
  'harmonogram',
  'protokół odbioru',
  'przejrzystość',
  'współpraca',
] as const;

interface ConsultationStageRow {
  readonly id: string;
  readonly stage: string;
  readonly freeScope: string;
  readonly paidScope: string;
}

const CONSULTATION_BOUNDARY_ROWS: readonly ConsultationStageRow[] = [
  {
    id: 'rozmowa',
    stage: 'Rozmowa i analiza',
    freeScope:
      '1 rozmowa wstępna (20–30 minut) lub wymiana maili po briefie, żeby wspólnie ustalić cel strony.',
    paidScope:
      'Kolejne spotkania doradcze, dłuższe „burze mózgów”, wspólne układanie oferty oraz pisanie lub redagowanie tekstów.',
  },
  {
    id: 'wcag',
    stage: 'Sprawdzenie obecnej strony',
    freeScope:
      'Szybki przegląd na żywo — wskazanie 3–5 najważniejszych rzeczy do poprawy (szybkość na telefonie, czytelność, dostępność).',
    paidScope:
      'Pełny audyt dostępności WCAG 2.2 AA w formie pliku PDF z prostą listą wszystkich barier i dokładną instrukcją poprawek.',
  },
  {
    id: 'koncepcja',
    stage: 'Plan i wygląd strony',
    freeScope:
      'Dobór odpowiedniego pakietu, oszacowanie czasu realizacji i przesłanie przejrzystej wyceny z zakresem prac.',
    paidScope:
      'Planowanie układu podstron, projekt wyglądu, dobranie kolorów, czytelnych czcionek i rozkładu przycisków.',
  },
  {
    id: 'technikalia',
    stage: 'Technikalia i Google Firma',
    freeScope:
      'Podpowiedź, jakie konto warto założyć i jakie proste materiały przygotować przed startem prac.',
    paidScope:
      'Logowanie i ustawienie wszystkiego za Ciebie: wizytówki Google Firma, własnego adresu strony, serwera oraz poczty.',
  },
] as const;

const SIGNATURE_PATH_D =
  'M 24 84 C 28 58, 33 34, 38 20 C 44 10, 84 10, 84 32 C 84 52, 46 54, 35 46 C 52 62, 76 72, 98 60 C 115 51, 124 70, 144 64 C 164 58, 176 46, 192 62 C 208 76, 228 52, 250 60 C 270 67, 288 54, 304 48';

export function ConsultationBoundarySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const signatureBoxRef = useRef<HTMLDivElement | null>(null);
  const signaturePathRef = useRef<SVGPathElement | null>(null);
  const penBallRef = useRef<SVGCircleElement | null>(null);
  const baselineRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const signatureBoxEl = signatureBoxRef.current;
    const pathEl = signaturePathRef.current;
    const ballEl = penBallRef.current;
    const lineEl = baselineRef.current;

    if (!sectionEl || !signatureBoxEl || !pathEl || !ballEl || !lineEl) return;

    const totalLength = pathEl.getTotalLength();
    const startPoint = pathEl.getPointAtLength(0);
    const endPoint = pathEl.getPointAtLength(totalLength);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.set(lineEl, { opacity: 1 });
      gsap.set(pathEl, {
        strokeDasharray: totalLength,
        strokeDashoffset: 0,
        opacity: 1,
      });
      gsap.set(ballEl, {
        attr: { cx: endPoint.x, cy: endPoint.y },
        opacity: 1,
      });
      return;
    }

    let drawTl: gsap.core.Timeline | null = null;
    let pulseTween: gsap.core.Tween | null = null;
    let rafId: number | null = null;
    let hasPlayed = false;

    const resetSignature = () => {
      hasPlayed = false;
      drawTl?.kill();
      drawTl = null;
      pulseTween?.kill();
      pulseTween = null;

      gsap.set(pathEl, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
        opacity: 1,
      });
      gsap.set(ballEl, {
        attr: { cx: startPoint.x, cy: startPoint.y },
        opacity: 0,
        scale: 0.7,
        transformOrigin: 'center center',
      });
    };

    const playSignature = () => {
      if (hasPlayed) return;
      hasPlayed = true;

      const proxy = { progress: 0 };

      drawTl = gsap.timeline({
        onComplete: () => {
          pulseTween = gsap.to(ballEl, {
            scale: 1.25,
            duration: 1.4,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            transformOrigin: 'center center',
          });
        },
      });

      drawTl
        .to(ballEl, {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          ease: 'power2.out',
        })
        .to(proxy, {
          progress: 1,
          duration: 2.6,
          ease: 'power1.inOut',
          onUpdate: () => {
            const currentLength = totalLength * proxy.progress;
            const pt = pathEl.getPointAtLength(currentLength);
            pathEl.style.strokeDashoffset = `${totalLength - currentLength}`;
            ballEl.setAttribute('cx', pt.x.toFixed(2));
            ballEl.setAttribute('cy', pt.y.toFixed(2));
          },
        });
    };

    const checkVisibility = () => {
      rafId = null;
      const sectionRect = sectionEl.getBoundingClientRect();
      const boxRect = signatureBoxEl.getBoundingClientRect();
      const vh = window.innerHeight;

      if (sectionRect.bottom <= 0 || sectionRect.top >= vh) {
        if (hasPlayed) resetSignature();
        return;
      }

      // Podpis rusza dopiero, gdy sam blok podpisu wejdzie w obszar ekranu
      if (!hasPlayed && boxRect.top <= vh * 0.9 && boxRect.bottom >= 0) {
        playSignature();
      }
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(checkVisibility);
    };

    resetSignature();
    checkVisibility();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      drawTl?.kill();
      pulseTween?.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="zasady-wspolpracy"
      aria-labelledby="consultation-boundary-heading"
      className="relative flex flex-col justify-center w-full px-6 py-16 overflow-x-clip border-t min-h-dvh md:px-16 md:py-20 bg-[var(--md-sys-color-surface)] border-[var(--md-sys-color-outline-variant)]"
    >
      {/* Dekoracyjna siatka słów kluczowych w tle */}
      <AmbientKeywordGrid keywords={BOUNDARY_KEYWORDS} />

      <div className="relative z-10 w-full mx-auto max-w-7xl">
        {/* Górna belka litery F */}
        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-2 font-mono uppercase md-label-sm text-[var(--md-sys-color-primary)]">
            <FileSignature className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Przejrzyste zasady // Konsultacja vs Umowa</span>
          </span>

          <h2 id="consultation-boundary-heading" className="mt-3 md-headline-lg">
            Gdzie kończy się darmowa rozmowa, a zaczyna płatna praca?
          </h2>

          <p className="mt-4 md-body-lg">
            Zasada jest uczciwa i prosta:{' '}
            <strong className="font-semibold text-[var(--md-sys-color-on-surface)]">
              bezpłatna konsultacja kończy się na poznaniu Twoich potrzeb i
              wycenie
            </strong>
            , a płatna praca rusza wtedy, gdy zaczynam projektować stronę lub
            konfigurować Twoje konta. Bez niedomówień po obu stronach.
          </p>
        </header>

        {/* Druga pozioma belka litery F: 4 etapy z czytelną skalą MD3 Body Medium */}
        <div className="grid grid-cols-1 gap-5 mt-10 md:mt-12 lg:grid-cols-2">
          {CONSULTATION_BOUNDARY_ROWS.map((row) => (
            <article
              key={row.id}
              className="flex flex-col justify-between p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container)]"
            >
              <h3 className="font-mono font-bold uppercase md-label-sm text-[var(--md-sys-color-primary)]">
                {row.stage}
              </h3>

              <div className="grid grid-cols-1 gap-5 mt-4 sm:grid-cols-2">
                <div className="pb-4 border-b border-[var(--md-sys-color-outline-variant)] sm:pb-0 sm:border-b-0 sm:pr-4 sm:border-r">
                  <span className="inline-flex items-center gap-1.5 md-label-lg text-[var(--md-sys-color-on-surface)]">
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Bezpłatna konsultacja</span>
                  </span>
                  <p className="mt-2 md-body-md">{row.freeScope}</p>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 md-label-lg text-[var(--md-sys-color-on-surface)]">
                    <Lock
                      className="w-4 h-4 text-[var(--md-sys-color-on-surface-muted)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Po umowie i zadatku</span>
                  </span>
                  <p className="mt-2 md-body-md text-[var(--md-sys-color-on-surface)]">
                    {row.paidScope}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dolny pasek: jedno CTA po lewej + podpis z kulką po prawej */}
        <div className="flex flex-col justify-between gap-10 mt-10 md:mt-12 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start w-full gap-3 lg:w-auto">
            <ProgressBorderLink
              href="/umowy"
              borderRadiusPx={8}
              strokeColorClass="stroke-zinc-950"
              className="w-full sm:w-auto md-label-lg min-h-[var(--md-sys-target-comfortable)] px-6 py-3.5 transition-colors rounded-lg bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface)]"
            >
              <span>Zobacz zasady umów i ochrony stron</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </ProgressBorderLink>

            <p className="md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
              Właściwe prace projektowe, kodowanie oraz konfiguracja ruszają po
              podpisaniu umowy i zaksięgowaniu zadatku.
            </p>
          </div>

          <div
            ref={signatureBoxRef}
            aria-hidden="true"
            className="self-center w-full max-w-xs select-none sm:max-w-[330px] lg:self-end"
          >
            <svg
              viewBox="0 0 320 108"
              className="w-full h-24 overflow-visible"
            >
              <defs>
                <filter
                  id="signature-ball-glow"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <line
                ref={baselineRef}
                x1="12"
                y1="92"
                x2="308"
                y2="92"
                stroke="#5d6663"
                strokeWidth="1.25"
                strokeDasharray="3 4"
              />

              <path
                ref={signaturePathRef}
                d={SIGNATURE_PATH_D}
                fill="none"
                stroke="#2effb5"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle
                ref={penBallRef}
                cx="24"
                cy="84"
                r="4.2"
                fill="#2effb5"
                filter="url(#signature-ball-glow)"
              />
            </svg>

            <div className="flex items-center justify-between pt-1.5 font-mono md-label-sm uppercase text-[var(--md-sys-color-on-surface-muted)]">
              <span>Podpis i akceptacja zakresu</span>
              <span className="text-[var(--md-sys-color-primary)]">E-Pablo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
