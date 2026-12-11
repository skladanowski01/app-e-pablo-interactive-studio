// src/hooks/header/useSplitCurtainAnimation.ts
'use client';

import { useCallback, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

export const EXTERNAL_PROGRESS_RADIUS = 238;
export const EXTERNAL_PROGRESS_CIRCUMFERENCE =
  2 * Math.PI * EXTERNAL_PROGRESS_RADIUS;

interface UseSplitCurtainAnimationProps {
  isOpen: boolean;
  isRoutePending: boolean;
  onRouteSettled: () => void;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  curtainTopRef: React.RefObject<HTMLDivElement | null>;
  curtainBottomRef: React.RefObject<HTMLDivElement | null>;
  curtainTextTopRef: React.RefObject<HTMLDivElement | null>;
  curtainTextBottomRef: React.RefObject<HTMLDivElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  progressCircleRef: React.RefObject<SVGCircleElement | null>;
  progressLabelRef: React.RefObject<HTMLSpanElement | null>;
}

export function useSplitCurtainAnimation({
  isOpen,
  isRoutePending,
  onRouteSettled,
  overlayRef,
  curtainTopRef,
  curtainBottomRef,
  curtainTextTopRef,
  curtainTextBottomRef,
  contentRef,
  progressCircleRef,
  progressLabelRef,
}: UseSplitCurtainAnimationProps) {
  const pathname = usePathname();
  const previousPathnameRef = useRef<string>(pathname);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);

  const syncCircularProgress = useCallback(
    (percentValue: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(percentValue)));
      const circle = progressCircleRef.current;
      const label = progressLabelRef.current;

      if (circle) {
        const offset = EXTERNAL_PROGRESS_CIRCUMFERENCE * (1 - clamped / 100);
        circle.setAttribute('stroke-dashoffset', offset.toFixed(2));
      }

      if (label) {
        label.textContent = `${clamped}%`;
      }
    },
    [progressCircleRef, progressLabelRef]
  );

  useEffect(() => {
    const circle = progressCircleRef.current;
    if (!circle) return;

    const state = { progress: 0 };
    gsap.killTweensOf(state);

    if (isRoutePending) {
      syncCircularProgress(0);
      gsap.to(state, {
        progress: 88,
        duration: 0.9,
        ease: 'power2.out',
        onUpdate: () => syncCircularProgress(state.progress),
      });
    } else {
      syncCircularProgress(0);
    }

    return () => {
      gsap.killTweensOf(state);
    };
  }, [isRoutePending, progressCircleRef, syncCircularProgress]);

  useEffect(() => {
    const pathnameChanged = previousPathnameRef.current !== pathname;
    previousPathnameRef.current = pathname;

    if (!isRoutePending || !pathnameChanged) return;

    const overlay = overlayRef.current;
    const blockA = curtainTopRef.current;
    const blockB = curtainBottomRef.current;
    const textTop = curtainTextTopRef.current;
    const textBottom = curtainTextBottomRef.current;
    const content = contentRef.current;

    onRouteSettled();

    if (!overlay || !blockA || !blockB || !content) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    openTlRef.current?.kill();
    gsap.killTweensOf([blockA, blockB, textTop, textBottom, content]);
    syncCircularProgress(100);

    if (prefersReducedMotion) {
      gsap.set(blockA, { yPercent: -100 });
      gsap.set(blockB, { yPercent: 100 });
      overlay.style.display = 'none';
      return;
    }

    gsap.to(content, {
      opacity: 0,
      duration: 0.16,
      ease: 'power1.out',
    });

    gsap.to(blockA, {
      yPercent: -100,
      duration: 0.55,
      delay: 0.1,
      ease: 'power3.inOut',
      force3D: true,
    });

    gsap.to(blockB, {
      yPercent: 100,
      duration: 0.55,
      delay: 0.1,
      ease: 'power3.inOut',
      force3D: true,
      onComplete: () => {
        overlay.style.display = 'none';
        syncCircularProgress(0);
      },
    });
  }, [
    pathname,
    isRoutePending,
    onRouteSettled,
    overlayRef,
    curtainTopRef,
    curtainBottomRef,
    curtainTextTopRef,
    curtainTextBottomRef,
    contentRef,
    syncCircularProgress,
  ]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const blockA = curtainTopRef.current;
    const blockB = curtainBottomRef.current;
    const textTop = curtainTextTopRef.current;
    const textBottom = curtainTextBottomRef.current;
    const content = contentRef.current;

    if (!overlay || !blockA || !blockB || !content) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (isOpen) {
      openTlRef.current?.kill();
      gsap.killTweensOf([blockA, blockB, textTop, textBottom, content]);
      overlay.style.display = 'flex';
      syncCircularProgress(0);

      if (prefersReducedMotion) {
        gsap.set([blockA, blockB], { yPercent: 0 });
        if (textTop) gsap.set(textTop, { opacity: 0 });
        if (textBottom) gsap.set(textBottom, { opacity: 0 });
        gsap.set(content, { opacity: 1, scale: 1 });
        return;
      }

      gsap.set(blockA, { yPercent: -100 });
      gsap.set(blockB, { yPercent: 100 });
      if (textTop) gsap.set(textTop, { opacity: 1, y: 0 });
      if (textBottom) gsap.set(textBottom, { opacity: 1, y: 0 });
      gsap.set(content, { opacity: 0, scale: 0.96, pointerEvents: 'none' });

      const tl = gsap.timeline();
      openTlRef.current = tl;

      tl.to(
        blockA,
        {
          yPercent: 0,
          duration: 0.95,
          ease: 'power3.inOut',
          force3D: true,
        },
        0
      )
        .to(
          blockB,
          {
            yPercent: 0,
            duration: 0.95,
            ease: 'power3.inOut',
            force3D: true,
          },
          0
        )
        .to(
          [textTop, textBottom],
          {
            opacity: 0,
            duration: 0.48,
            ease: 'power2.inOut',
          },
          '+=0.65'
        )
        .to(
          content,
          {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            ease: 'power2.out',
            force3D: true,
            onStart: () => {
              content.style.pointerEvents = 'auto';
            },
          },
          '-=0.2'
        );

      return;
    }

    if (isRoutePending) return;
    if (overlay.style.display === 'none') return;

    openTlRef.current?.kill();
    gsap.killTweensOf([blockA, blockB, textTop, textBottom, content]);

    if (prefersReducedMotion) {
      gsap.set(blockA, { yPercent: -100 });
      gsap.set(blockB, { yPercent: 100 });
      overlay.style.display = 'none';
      return;
    }

    gsap.to(content, {
      opacity: 0,
      duration: 0.22,
      ease: 'power1.out',
    });

    gsap.to(blockA, {
      yPercent: -100,
      duration: 0.52,
      delay: 0.08,
      ease: 'power3.inOut',
      force3D: true,
    });

    gsap.to(blockB, {
      yPercent: 100,
      duration: 0.52,
      delay: 0.08,
      ease: 'power3.inOut',
      force3D: true,
      onComplete: () => {
        overlay.style.display = 'none';
      },
    });
  }, [
    isOpen,
    isRoutePending,
    overlayRef,
    curtainTopRef,
    curtainBottomRef,
    curtainTextTopRef,
    curtainTextBottomRef,
    contentRef,
    syncCircularProgress,
  ]);
}