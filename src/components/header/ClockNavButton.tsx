// src/components/header/ClockNavButton.tsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface ClockNavButtonProps {
  readonly isOpen: boolean;
  readonly onToggle: () => void;
  readonly onOpenAnimationComplete?: () => void;
  readonly buttonRef?: React.RefObject<HTMLButtonElement | null>;
}

const MATRIX_POSITIONS: readonly { readonly cx: number; readonly cy: number }[] = [
  { cx: 7.5, cy: 7.5 },
  { cx: 16.5, cy: 7.5 },
  { cx: 7.5, cy: 16.5 },
  { cx: 16.5, cy: 16.5 },
] as const;

export function ClockNavButton({
  isOpen,
  onToggle,
  onOpenAnimationComplete,
  buttonRef,
}: ClockNavButtonProps) {
  const pulseRingRef = useRef<SVGCircleElement | null>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const crossLine1Ref = useRef<SVGLineElement | null>(null);
  const crossLine2Ref = useRef<SVGLineElement | null>(null);
  const hasMountedRef = useRef<boolean>(false);

  // 1. Animacja startowa po wczytaniu strony:
  // pojedyncza kulka w centrum rozchodzi się w matrycę 2×2 + subtelna pulsacja obręczy
  useEffect(() => {
    const dots = dotRefs.current.filter(
      (el): el is SVGCircleElement => el !== null
    );
    const pulseEl = pulseRingRef.current;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      dots.forEach((dot, idx) => {
        const pos = MATRIX_POSITIONS[idx];
        if (pos) {
          gsap.set(dot, { attr: { cx: pos.cx, cy: pos.cy, r: 2.3 }, opacity: 1 });
        }
      });
      hasMountedRef.current = true;
      return;
    }

    const ctx = gsap.context(() => {
      dots.forEach((dot) => {
        gsap.set(dot, { attr: { cx: 12, cy: 12, r: 4.4 }, opacity: 1 });
      });

      const introTl = gsap.timeline({
        delay: 0.2,
        onComplete: () => {
          hasMountedRef.current = true;
        },
      });

      dots.forEach((dot, idx) => {
        const pos = MATRIX_POSITIONS[idx];
        if (!pos) return;
        introTl.to(
          dot,
          {
            attr: { cx: pos.cx, cy: pos.cy, r: 2.3 },
            duration: 0.55,
            ease: 'back.out(1.6)',
          },
          0
        );
      });

      if (pulseEl) {
        gsap.fromTo(
          pulseEl,
          { attr: { r: 10 }, opacity: 0.55 },
          {
            attr: { r: 11.6 },
            opacity: 0,
            duration: 2.2,
            repeat: -1,
            ease: 'sine.out',
          }
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  // 2. Przejście otwarcia / zamknięcia (matryca 2×2 <-> szmaragdowy X)
  useEffect(() => {
    const dots = dotRefs.current.filter(
      (el): el is SVGCircleElement => el !== null
    );
    const line1 = crossLine1Ref.current;
    const line2 = crossLine2Ref.current;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      if (isOpen) {
        dots.forEach((dot) => gsap.set(dot, { opacity: 0 }));
        if (line1) gsap.set(line1, { strokeDashoffset: 0, opacity: 1 });
        if (line2) gsap.set(line2, { strokeDashoffset: 0, opacity: 1 });
        onOpenAnimationComplete?.();
      } else {
        dots.forEach((dot, idx) => {
          const pos = MATRIX_POSITIONS[idx];
          if (pos) {
            gsap.set(dot, { attr: { cx: pos.cx, cy: pos.cy, r: 2.3 }, opacity: 1 });
          }
        });
        if (line1) gsap.set(line1, { strokeDashoffset: 16, opacity: 0 });
        if (line2) gsap.set(line2, { strokeDashoffset: 16, opacity: 0 });
      }
      return;
    }

    if (isOpen) {
      const tl = gsap.timeline({
        onComplete: () => {
          onOpenAnimationComplete?.();
        },
      });

      dots.forEach((dot) => {
        tl.to(
          dot,
          {
            attr: { cx: 12, cy: 12, r: 3.2 },
            duration: 0.24,
            ease: 'power2.in',
          },
          0
        );
      });

      tl.to(dots, { opacity: 0, duration: 0.1 }, '-=0.05');

      if (line1 && line2) {
        tl.fromTo(
          [line1, line2],
          { strokeDashoffset: 16, opacity: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.28,
            ease: 'power2.out',
          },
          '-=0.05'
        );
      }

      return () => {
        tl.kill();
      };
    }

    if (!hasMountedRef.current) return;

    const closeTl = gsap.timeline();

    if (line1 && line2) {
      closeTl.to([line1, line2], {
        strokeDashoffset: 16,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      });
    }

    dots.forEach((dot, idx) => {
      const pos = MATRIX_POSITIONS[idx];
      if (!pos) return;
      closeTl.fromTo(
        dot,
        { attr: { cx: 12, cy: 12, r: 3 }, opacity: 1 },
        {
          attr: { cx: pos.cx, cy: pos.cy, r: 2.3 },
          duration: 0.34,
          ease: 'back.out(1.5)',
        },
        '-=0.08'
      );
    });

    return () => {
      closeTl.kill();
    };
  }, [isOpen, onOpenAnimationComplete]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls="horizon-navigation-drawer"
      aria-label={isOpen ? 'Zamknij menu nawigacji' : 'Otwórz menu nawigacji'}
      className={`group relative inline-flex items-center justify-center w-12 h-12 rounded-full border transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5] ${
        isOpen
          ? 'border-[#2effb5]/80 bg-[#2effb5]/10 text-[#2effb5]'
          : 'border-zinc-800 bg-zinc-900/90 text-[#2effb5] hover:border-[#2effb5]/60 hover:bg-zinc-900'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="overflow-visible w-7 h-7"
        fill="none"
        aria-hidden="true"
      >
        <circle
          ref={pulseRingRef}
          cx="12"
          cy="12"
          r="10"
          stroke="#2effb5"
          strokeWidth="0.9"
          opacity="0"
        />

        {MATRIX_POSITIONS.map((pos, idx) => (
          <circle
            key={idx}
            ref={(el) => {
              dotRefs.current[idx] = el;
            }}
            cx={pos.cx}
            cy={pos.cy}
            r="2.3"
            fill="#2effb5"
          />
        ))}

        <line
          ref={crossLine1Ref}
          x1="7.5"
          y1="7.5"
          x2="16.5"
          y2="16.5"
          stroke="#2effb5"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="16"
          strokeDashoffset="16"
          opacity="0"
        />
        <line
          ref={crossLine2Ref}
          x1="16.5"
          y1="7.5"
          x2="7.5"
          y2="16.5"
          stroke="#2effb5"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="16"
          strokeDashoffset="16"
          opacity="0"
        />
      </svg>
    </button>
  );
}