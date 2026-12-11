// src/components/home/HeroSection.tsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { KeywordCoreStage } from '@/components/home/KeywordCoreStage';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

interface ActionLink {
  readonly href: string;
  readonly label: string;
  readonly variant: 'primary' | 'secondary';
  readonly hasIcon?: boolean;
}

const HERO_ACTIONS: readonly ActionLink[] = [
  {
    href: '/uslugi',
    label: 'Zobacz pakiety na start',
    variant: 'primary',
    hasIcon: true,
  },
  {
    href: '/blog',
    label: 'Poradniki dla początkujących',
    variant: 'secondary',
    hasIcon: false,
  },
] as const;

const MAIN_ARC_PATH = 'M 0 61.67 A 420 420 0 0 1 0 838.33';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const drawnArcRef = useRef<SVGPathElement | null>(null);
  const orbGroupRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const drawnArcEl = drawnArcRef.current;
    const orbEl = orbGroupRef.current;
    if (!sectionEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const blocks = sectionEl.querySelectorAll<HTMLElement>('[data-hero-block]');

    if (prefersReduced) {
      gsap.set(blocks, { opacity: 1, y: 0 });
      if (drawnArcEl) {
        gsap.set(drawnArcEl, { strokeDashoffset: 0 });
      }
      if (orbEl) {
        gsap.set(orbEl, { opacity: 0 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        blocks,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.13,
          ease: 'power2.out',
          force3D: true,
        }
      );

      if (drawnArcEl && orbEl) {
        const totalLen = drawnArcEl.getTotalLength();
        const startPt = drawnArcEl.getPointAtLength(0);

        gsap.set(drawnArcEl, {
          strokeDasharray: totalLen,
          strokeDashoffset: totalLen,
        });
        gsap.set(orbEl, {
          attr: {
            transform: `translate(${startPt.x.toFixed(1)} ${startPt.y.toFixed(1)})`,
          },
          opacity: 0,
        });

        const runner = { progress: 0 };

        tl.to(orbEl, { opacity: 0.9, duration: 0.25, ease: 'power1.out' }, '+=0.1')
          .to(
            runner,
            {
              progress: 1,
              duration: 1.9,
              ease: 'power2.inOut',
              onUpdate: () => {
                const dist = runner.progress * totalLen;
                const pt = drawnArcEl.getPointAtLength(dist);
                drawnArcEl.style.strokeDashoffset = String(totalLen - dist);
                orbEl.setAttribute(
                  'transform',
                  `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`
                );
              },
            },
            '<'
          )
          .to(orbEl, { opacity: 0, duration: 0.35, ease: 'power1.out' });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const baseActionStyles =
    'md-label-lg min-h-[var(--md-sys-target-comfortable)] px-6 py-3.5 rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface)]';

  const variantStyles: Record<ActionLink['variant'], string> = {
    primary:
      'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)] hover:shadow-lg hover:shadow-[#2effb5]/20 active:scale-[0.98]',
    secondary:
      'border border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:border-[var(--md-sys-color-primary)] backdrop-blur-md active:scale-[0.98]',
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex items-center px-6 pb-16 overflow-x-clip min-h-dvh pt-28 md:px-16 md:pt-32 md:pb-24 bg-[var(--md-sys-color-surface)]"
    >
      {/* Tło Hero: miękka poświata, cienki rysowany łuk przy lewej krawędzi oraz siatka kropek */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        <div
          className="absolute -left-32 -top-24 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(46,255,181,0.12) 0%, rgba(16,185,129,0.04) 42%, rgba(9,9,11,0) 72%)',
          }}
        />

        <svg
          viewBox="0 0 600 900"
          fill="none"
          preserveAspectRatio="xMinYMid slice"
          className="absolute left-0 top-0 h-full w-[220px] sm:w-[340px] lg:w-[460px]"
          style={{
            maskImage:
              'linear-gradient(90deg, black 0%, rgba(0,0,0,0.35) 38%, transparent 72%)',
            WebkitMaskImage:
              'linear-gradient(90deg, black 0%, rgba(0,0,0,0.35) 38%, transparent 72%)',
          }}
        >
          <defs>
            <linearGradient id="hero-left-arc" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2effb5" stopOpacity="0" />
              <stop offset="35%" stopColor="#2effb5" stopOpacity="0.28" />
              <stop offset="65%" stopColor="#2effb5" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#2effb5" stopOpacity="0" />
            </linearGradient>

            <linearGradient
              id="hero-left-arc-trail"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#2effb5" stopOpacity="0.08" />
              <stop offset="30%" stopColor="#2effb5" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#2effb5" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2effb5" stopOpacity="0.08" />
            </linearGradient>

            <radialGradient id="hero-orb-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#eafff7" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#2effb5" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#2effb5" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle
            cx="-160"
            cy="450"
            r="465"
            stroke="url(#hero-left-arc)"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 8"
          />

          <path
            d={MAIN_ARC_PATH}
            stroke="url(#hero-left-arc)"
            strokeWidth="1"
          />

          <path
            ref={drawnArcRef}
            d={MAIN_ARC_PATH}
            stroke="url(#hero-left-arc-trail)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          <g ref={orbGroupRef} opacity="0">
            <circle cx="0" cy="0" r="10" fill="url(#hero-orb-glow)" />
            <circle cx="0" cy="0" r="3" fill="#eafff7" />
          </g>
        </svg>

        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(46,255,181,0.3) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage:
              'radial-gradient(ellipse 65% 55% at 22% 45%, black 0%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 65% 55% at 22% 45%, black 0%, transparent 75%)',
          }}
        />
      </div>

      {/* Treść Hero + kula puzzli wyrównane do wspólnej dolnej osi przycisków */}
      <div className="relative z-10 grid items-center w-full grid-cols-1 gap-10 mx-auto max-w-7xl lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <div
            data-hero-block
            className="inline-flex items-center gap-2 px-3.5 py-2 mb-6 border rounded-full border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] backdrop-blur-md shadow-sm"
          >
            <Sparkles
              className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0"
              aria-hidden="true"
            />
            <span className="md-label-sm font-mono font-medium uppercase text-[var(--md-sys-color-on-surface-variant)]">
              Pomoc na start // Rzeszów oraz cała Polska
            </span>
          </div>

          <h1 data-hero-block className="max-w-3xl md-display">
            Pierwsza strona WWW dla Twojej firmy.
            <span className="block mt-3 font-normal text-[var(--md-sys-color-on-surface-variant)]">
              Prosto, bez trudnego żargonu i z pełnym wsparciem na start.
            </span>
          </h1>

          <p data-hero-block className="mt-6 md-body-lg">
            Zaczynasz od zera i internet wydaje Ci się skomplikowany? Nie musisz
            mieć gotowych tekstów ani znać się na technikaliach — prowadzę małe
            firmy i osoby prywatne krok po kroku, od wyboru nazwy strony i
            wizytówki w Google aż po gotową witrynę.
          </p>

          <div
            data-hero-block
            className="flex flex-wrap items-center gap-4 mt-9 sm:mt-10"
          >
            {HERO_ACTIONS.map((action) => (
              <ProgressBorderLink
                key={action.href}
                href={action.href}
                borderRadiusPx={8}
                strokeColorClass={
                  action.variant === 'primary'
                    ? 'stroke-zinc-950'
                    : 'stroke-[#2effb5]'
                }
                className={`${baseActionStyles} ${variantStyles[action.variant]}`}
              >
                <span>{action.label}</span>
                {action.hasIcon && (
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--md-sys-color-on-primary)] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </ProgressBorderLink>
            ))}
          </div>
        </div>

        <div data-hero-block className="lg:col-span-5">
          <KeywordCoreStage />
        </div>
      </div>
    </section>
  );
}
