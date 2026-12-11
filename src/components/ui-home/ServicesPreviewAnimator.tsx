// src/components/ui-home/ServicesPreviewAnimator.tsx
'use client';

import type React from 'react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPreviewAnimatorProps {
  readonly children: React.ReactNode;
}

interface Point2D {
  readonly x: number;
  readonly y: number;
}

const STEP_DURATION = 1.8;
const JUMP_ARC_HEIGHT_PX = 34;

function getCardTopCenter(
  container: HTMLElement,
  card: HTMLElement
): Point2D {
  const containerRect = container.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();

  return {
    x: cardRect.left - containerRect.left + cardRect.width / 2,
    y: cardRect.top - containerRect.top - 4,
  };
}

function addParabolicJump(
  tl: gsap.core.Timeline,
  dot: HTMLDivElement,
  getTarget: () => Point2D,
  arcHeightPx: number,
  duration: number,
  position: string | number
): void {
  const half = duration / 2;
  const label = `jump-${Math.random().toString(36).slice(2, 7)}`;

  tl.addLabel(label, position)
    .to(
      dot,
      {
        x: () => getTarget().x,
        duration,
        ease: 'none',
        force3D: true,
      },
      label
    )
    .to(
      dot,
      {
        y: () => getTarget().y - arcHeightPx,
        duration: half,
        ease: 'power2.out',
        force3D: true,
      },
      label
    )
    .to(
      dot,
      {
        y: () => getTarget().y,
        duration: half,
        ease: 'power2.in',
        force3D: true,
      },
      `${label}+=${half}`
    );
}

function addCardLightUp(
  tl: gsap.core.Timeline,
  card: HTMLElement,
  duration: number,
  position: string
): void {
  const rect = card.querySelector<SVGRectElement>('[data-f-border]');

  if (rect) {
    tl.to(
      rect,
      {
        opacity: 1,
        strokeDashoffset: 0,
        duration,
        ease: 'power1.inOut',
      },
      position
    );
  }

  tl.to(
    card,
    {
      backgroundColor: 'rgba(24, 24, 27, 0.92)',
      duration: 0.7,
      ease: 'power2.out',
    },
    position
  );

  tl.to(
    card,
    {
      y: 8,
      duration: 0.35,
      ease: 'power2.out',
      force3D: true,
    },
    position
  ).to(
    card,
    {
      y: 0,
      duration: 0.75,
      ease: 'power2.inOut',
      force3D: true,
    },
    `${position}+=0.35`
  );
}

export function ServicesPreviewAnimator({
  children,
}: ServicesPreviewAnimatorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pulseDotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const dot = pulseDotRef.current;
    if (!container || !dot) return;

    const borderRects = Array.from(
      container.querySelectorAll<SVGRectElement>('[data-f-border]')
    );
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.set(borderRects, { opacity: 1, strokeDashoffset: 0 });
      gsap.set(dot, { autoAlpha: 0 });
      return;
    }

    const headerItems = container.querySelectorAll('[data-f-header]');
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>('[data-f-card]')
    );
    const ctaBar = container.querySelector('[data-f-cta]');

    const mm = gsap.matchMedia();

    // Wspólne wejście nagłówka i CTA
    const baseCtx = gsap.context(() => {
      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 78%',
          once: true,
        },
      });

      revealTl
        .from(headerItems, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity',
        })
        .from(
          cards,
          {
            opacity: 0,
            y: 24,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity',
          },
          '-=0.25'
        );

      if (ctaBar) {
        revealTl.from(
          ctaBar,
          {
            opacity: 0,
            y: 16,
            duration: 0.5,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity',
          },
          '-=0.2'
        );
      }
    }, containerRef);

    // DESKTOP (lg+): pełna animacja ze skaczącą piłeczką po 4 kartach w rzędzie
    mm.add('(min-width: 1024px)', () => {
      if (cards.length === 0) return;

      gsap.set(dot, { autoAlpha: 0, scale: 1 });

      const syncTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 50%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
          invalidateOnRefresh: true,
        },
      });

      const getPoint = (index: number) => () =>
        getCardTopCenter(container, cards[index]);

      syncTl
        .set(dot, {
          x: () => getPoint(0)().x - 32,
          y: () => getPoint(0)().y - 34,
        })
        .to(dot, {
          autoAlpha: 1,
          duration: 0.2,
          ease: 'power1.out',
        });

      addParabolicJump(syncTl, dot, getPoint(0), 18, 0.45, '-=0.1');

      cards.forEach((card, index) => {
        const hitLabel = `hit-${index}`;
        const position =
          index === 0 ? '+=0' : `hit-${index - 1}+=${STEP_DURATION}`;

        syncTl.addLabel(hitLabel, position);
        addCardLightUp(syncTl, card, STEP_DURATION, hitLabel);

        if (index < cards.length - 1) {
          addParabolicJump(
            syncTl,
            dot,
            getPoint(index + 1),
            JUMP_ARC_HEIGHT_PX,
            STEP_DURATION,
            hitLabel
          );
        } else {
          syncTl.to(
            dot,
            {
              autoAlpha: 0,
              scale: 0,
              duration: 0.25,
              ease: 'power2.out',
              force3D: true,
            },
            hitLabel
          );
        }
      });
    });

    // MOBILE / TABLET (< 1024px): bez skaczącej piłeczki, każda karta zapala swój obrys przy scrollu
    mm.add('(max-width: 1023px)', () => {
      gsap.set(dot, { autoAlpha: 0 });

      cards.forEach((card) => {
        const rect = card.querySelector<SVGRectElement>('[data-f-border]');
        if (!rect) return;

        gsap.to(rect, {
          opacity: 1,
          strokeDashoffset: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        });
      });
    });

    return () => {
      baseCtx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        ref={pulseDotRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-50 w-3 h-3 -mt-1.5 -ml-1.5 rounded-full bg-[#2effb5] shadow-[0_0_4px_rgba(46,255,181,0.45)] will-change-transform"
      />
      {children}
    </div>
  );
}
