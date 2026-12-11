// src/components/footer/FooterHorizonSvg.tsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const MIN_HOP_DISTANCE_PX = 24;
const MAX_SINGLE_HOP_PX = 135;
const EDGE_PADDING_PX = 24;
const DEFAULT_ABOVE_ZONE_PX = 720;
const MAX_ABOVE_ZONE_PX = 1100;

export function FooterHorizonSvg() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLSpanElement | null>(null);
  const rippleRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    const ballEl = ballRef.current;
    const rippleEl = rippleRef.current;
    if (!wrapperEl || !ballEl || !rippleEl) return;

    const footerEl = wrapperEl.closest('footer') ?? wrapperEl;
    const prevSectionEl =
      footerEl.previousElementSibling instanceof HTMLElement
        ? footerEl.previousElementSibling
        : null;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const getBounds = () => {
      const width = wrapperEl.clientWidth || window.innerWidth;
      return {
        minX: EDGE_PADDING_PX,
        maxX: Math.max(EDGE_PADDING_PX, width - EDGE_PADDING_PX),
        centerX: width / 2,
      };
    };

    const getAboveZoneHeight = (footerRect: DOMRect): number => {
      if (prevSectionEl) {
        const prevRect = prevSectionEl.getBoundingClientRect();
        const visibleHeightAboveFooter = Math.max(
          0,
          footerRect.top - Math.max(0, prevRect.top)
        );
        if (visibleHeightAboveFooter > 0) {
          return Math.min(MAX_ABOVE_ZONE_PX, visibleHeightAboveFooter);
        }
      }
      return DEFAULT_ABOVE_ZONE_PX;
    };

    const initialBounds = getBounds();
    let currentX = initialBounds.centerX;
    let targetX = initialBounds.centerX;
    let isHopping = false;
    let hopDirection: -1 | 0 | 1 = 0;
    let hopTl: gsap.core.Timeline | null = null;
    let rippleTl: gsap.core.Tween | null = null;

    gsap.set(ballEl, {
      x: currentX,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      force3D: true,
    });
    gsap.set(rippleEl, {
      x: currentX,
      scale: 0.4,
      opacity: 0,
      force3D: true,
    });

    if (prefersReduced) {
      const handleResizeStatic = () => {
        const { centerX } = getBounds();
        gsap.set(ballEl, { x: centerX, y: 0 });
      };
      window.addEventListener('resize', handleResizeStatic, { passive: true });
      return () => window.removeEventListener('resize', handleResizeStatic);
    }

    const triggerLandingRipple = (landX: number) => {
      rippleTl?.kill();
      gsap.set(rippleEl, { x: landX, scale: 0.4, opacity: 0.75, force3D: true });
      rippleTl = gsap.to(rippleEl, {
        scale: 3.2,
        opacity: 0,
        duration: 0.48,
        ease: 'power2.out',
        force3D: true,
      });
    };

    const performNextHop = () => {
      const diff = targetX - currentX;
      const absDiff = Math.abs(diff);
      const nextDir = Math.sign(diff) as -1 | 0 | 1;

      if (absDiff < MIN_HOP_DISTANCE_PX || nextDir === 0) {
        isHopping = false;
        hopDirection = 0;
        return;
      }

      isHopping = true;
      hopDirection = nextDir;

      const stepDistance = Math.min(absDiff, MAX_SINGLE_HOP_PX);
      const nextX = currentX + nextDir * stepDistance;
      const peakY = -Math.round(12 + (stepDistance / MAX_SINGLE_HOP_PX) * 14);
      const duration = 0.22 + (stepDistance / MAX_SINGLE_HOP_PX) * 0.1;

      hopTl?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          currentX = nextX;
          triggerLandingRipple(nextX);
          performNextHop();
        },
      });
      hopTl = tl;

      tl.to(
        ballEl,
        {
          x: nextX,
          duration,
          ease: 'power1.out',
          force3D: true,
        },
        0
      )
        .to(
          ballEl,
          {
            y: peakY,
            scaleX: 0.92,
            scaleY: 1.08,
            duration: duration * 0.48,
            ease: 'power2.out',
            force3D: true,
          },
          0
        )
        .to(
          ballEl,
          {
            y: 0,
            scaleX: 1.12,
            scaleY: 0.88,
            duration: duration * 0.52,
            ease: 'power2.in',
            force3D: true,
          },
          duration * 0.48
        )
        .to(ballEl, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.08,
          ease: 'power2.out',
          force3D: true,
        });
    };

    const handlePointerMove = (event: PointerEvent) => {
      const footerRect = footerEl.getBoundingClientRect();
      const wrapperRect = wrapperEl.getBoundingClientRect();
      const aboveZoneHeight = getAboveZoneHeight(footerRect);

      const withinHorizontalBounds =
        event.clientX >= footerRect.left && event.clientX <= footerRect.right;
      const withinVerticalTriggerZone =
        event.clientY >= footerRect.top - aboveZoneHeight &&
        event.clientY <= footerRect.bottom;

      if (!withinHorizontalBounds || !withinVerticalTriggerZone) return;

      const { minX, maxX } = getBounds();
      const rawX = event.clientX - wrapperRect.left;
      targetX = Math.max(minX, Math.min(maxX, rawX));

      const diff = targetX - currentX;
      const desiredDir = Math.sign(diff) as -1 | 0 | 1;

      if (
        Math.abs(diff) >= MIN_HOP_DISTANCE_PX &&
        (!isHopping || (desiredDir !== 0 && desiredDir !== hopDirection))
      ) {
        currentX = Number(gsap.getProperty(ballEl, 'x')) || currentX;
        performNextHop();
      }
    };

    const handleResize = () => {
      const { minX, maxX } = getBounds();
      currentX = Math.max(minX, Math.min(maxX, currentX));
      targetX = Math.max(minX, Math.min(maxX, targetX));
      if (!isHopping) {
        gsap.set(ballEl, { x: currentX, y: 0 });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      hopTl?.kill();
      rippleTl?.kill();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative w-full h-0 overflow-visible pointer-events-none select-none"
    >
      {/* Linia na samej górnej krawędzi sekcji stopki, równo z granicą sekcji powyżej */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, rgba(35,42,40,0.5) 0%, rgba(46,255,181,0.48) 50%, rgba(35,42,40,0.5) 100%)',
        }}
      />

      {/* Fala rozchodząca się w punkcie lądowania kulki */}
      <span
        ref={rippleRef}
        className="absolute top-0 left-0 w-4 h-4 -mt-2 -ml-2 rounded-full border border-[var(--md-sys-color-primary)] opacity-0 will-change-transform"
      />

      {/* Idealnie okrągła szmaragdowa kulka skacząca po linii */}
      <span
        ref={ballRef}
        className="absolute top-0 left-0 w-3.5 h-3.5 -mt-[7px] -ml-[7px] rounded-full bg-[var(--md-sys-color-primary)] shadow-[0_0_14px_rgba(46,255,181,0.85)] will-change-transform"
      />
    </div>
  );
}