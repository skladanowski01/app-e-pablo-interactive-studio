// src/components/header/Header.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ClockNavButton } from '@/components/header/ClockNavButton';
import { HorizonMenuDrawer } from '@/components/header/HorizonMenuDrawer';

const BRAND_LEFT = 'E-PABLO.PL';
const BRAND_RIGHT = 'RZESZÓW';

export function Header() {
  const [isMenuButtonOpen, setIsMenuButtonOpen] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const chars = headerEl.querySelectorAll<HTMLElement>('[data-logo-char]');

    if (prefersReduced) {
      gsap.set(chars, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.025,
          ease: 'power2.out',
          force3D: true,
        }
      );
    }, headerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleToggleMenu = useCallback(() => {
    if (isMenuButtonOpen || isDrawerOpen) {
      setIsDrawerOpen(false);
      setIsMenuButtonOpen(false);
      return;
    }

    setIsMenuButtonOpen(true);
  }, [isMenuButtonOpen, isDrawerOpen]);

  const handleButtonMorphComplete = useCallback(() => {
    setIsMenuButtonOpen((current) => {
      if (current) {
        setIsDrawerOpen(true);
      }
      return current;
    });
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    setIsMenuButtonOpen(false);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-40 px-6 border-b md:px-16 border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface)]/95 backdrop-blur-md"
      >
        {/* Elastyczna wysokość (min-h-20 zamiast sztywnego h-20) pod WCAG 1.4.12 i zoom 200% */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 mx-auto min-h-20 max-w-7xl">
          <Link
            href="/"
            onClick={handleCloseDrawer}
            aria-label="E-Pablo.pl Rzeszów — strona główna"
            className="inline-flex items-center min-h-[var(--md-sys-target-min)] py-1 font-mono text-sm font-bold tracking-wider uppercase transition-colors rounded-md sm:text-base text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface)]"
          >
            <span aria-hidden="true" className="inline-flex">
              {BRAND_LEFT.split('').map((char, idx) => (
                <span
                  key={`l-${idx}`}
                  data-logo-char
                  className="inline-block opacity-0 will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>

            <span
              aria-hidden="true"
              data-logo-char
              className="inline-block mx-2 text-[var(--md-sys-color-primary)] opacity-0 will-change-transform"
            >
              ||
            </span>

            <span
              aria-hidden="true"
              className="inline-flex text-[var(--md-sys-color-on-surface-variant)]"
            >
              {BRAND_RIGHT.split('').map((char, idx) => (
                <span
                  key={`r-${idx}`}
                  data-logo-char
                  className="inline-block opacity-0 will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>
          </Link>

          <ClockNavButton
            isOpen={isMenuButtonOpen}
            onToggle={handleToggleMenu}
            onOpenAnimationComplete={handleButtonMorphComplete}
            buttonRef={triggerRef}
          />
        </div>
      </header>

      <HorizonMenuDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        triggerRef={triggerRef}
      />
    </>
  );
}

export default Header;