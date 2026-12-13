// src/components/ui-home/AmbientKeywordGrid.tsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const DEFAULT_KEYWORDS: readonly string[] = [
  'e-pablo.pl',
  'prosto i jasno',
  'bez żargonu',
  'własna domena',
  'wizytówka google',
  'szybka strona',
  'na telefon',
  'bez abonamentu',
  'pomoc na start',
  'jasna wycena',
  'certyfikat ssl',
  'wsparcie krok po kroku',
] as const;

interface AmbientKeywordGridProps {
  /** Opcjonalna lista własnych fraz do wyświetlenia na obwodzie sekcji */
  keywords?: readonly string[];
  /** Opcjonalne nadpisanie marginesów wewnętrznych siatki */
  paddingClassName?: string;
}

function pickRandomFromPool(pool: readonly number[], howMany: number): number[] {
  if (pool.length === 0) return [];
  const picked = new Set<number>();
  const safeCount = Math.min(howMany, pool.length);

  while (picked.size < safeCount) {
    const randomIndex = pool[Math.floor(Math.random() * pool.length)];
    if (randomIndex !== undefined) {
      picked.add(randomIndex);
    }
  }

  return Array.from(picked);
}

function getPerimeterAlignmentClasses(index: number, total: number): string {
  if (total !== 12) {
    return 'items-center justify-center';
  }

  const col4 = index % 4;
  const row4 = Math.floor(index / 4);

  const horizontal =
    col4 === 0
      ? 'justify-start text-left'
      : col4 === 3
        ? 'justify-end text-right'
        : 'justify-center text-center';

  const vertical =
    row4 === 0
      ? 'items-start'
      : row4 === 2
        ? 'items-end'
        : 'items-center';

  const centerClearance = index === 5 || index === 6 ? 'lg:opacity-0' : '';

  return `${horizontal} ${vertical} ${centerClearance}`;
}

export function AmbientKeywordGrid({
  keywords = DEFAULT_KEYWORDS,
  paddingClassName = 'px-3 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20',
}: AmbientKeywordGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktopOrTablet, setIsDesktopOrTablet] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [highlightedIndices, setHighlightedIndices] = useState<number[]>([]);

  const perimeterPool = useMemo(() => {
    if (keywords.length === 12) {
      return [0, 1, 2, 3, 4, 7, 8, 9, 10, 11];
    }
    return keywords.map((_, idx) => idx);
  }, [keywords]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');

    const updateMatch = () => {
      const matches = mediaQuery.matches;
      setIsDesktopOrTablet(matches);
      if (!matches) {
        setIsInView(false);
        setHighlightedIndices([]);
      }
    };

    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);

    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  useEffect(() => {
    if (!isDesktopOrTablet) return;

    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry?.isIntersecting ?? false;
        setIsInView(visible);

        if (!visible) {
          setHighlightedIndices([]);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [isDesktopOrTablet]);

  useEffect(() => {
    if (!isDesktopOrTablet || !isInView) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const initialTimeoutId = window.setTimeout(() => {
      setHighlightedIndices(pickRandomFromPool(perimeterPool, 2));
    }, 0);

    const intervalId = window.setInterval(() => {
      setHighlightedIndices(pickRandomFromPool(perimeterPool, 2));
    }, 1800);

    return () => {
      window.clearTimeout(initialTimeoutId);
      window.clearInterval(intervalId);
    };
  }, [isDesktopOrTablet, isInView, perimeterPool]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 hidden overflow-hidden bg-transparent pointer-events-none md:block"
    >
      <div
        className={`grid w-full h-full grid-cols-3 lg:grid-cols-4 ${paddingClassName}`}
        style={{
          maskImage:
            'radial-gradient(ellipse 56% 52% at 50% 50%, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.48) 62%, black 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 56% 52% at 50% 50%, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.48) 62%, black 92%)',
        }}
      >
        {keywords.map((label, index) => {
          const isHighlighted = highlightedIndices.includes(index);
          const alignmentClasses = getPerimeterAlignmentClasses(
            index,
            keywords.length
          );

          return (
            <div
              key={`${label}-${index}`}
              className={`flex p-1.5 sm:p-2 select-none ${alignmentClasses}`}
            >
              <span
                className={`font-mono md-label-sm uppercase tracking-[0.2em] transition-all duration-700 ease-in-out ${
                  isHighlighted
                    ? 'text-[var(--md-sys-color-primary,#2effb5)] opacity-75 drop-shadow-[0_0_12px_rgba(46,255,181,0.42)]'
                    : 'text-[var(--md-sys-color-on-surface,#f1f3f2)] opacity-15'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
