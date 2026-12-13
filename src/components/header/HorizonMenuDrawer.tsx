// src/components/header/HorizonMenuDrawer.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Loader2 } from 'lucide-react';
import { NavigationNode } from '@/types/header/navigation';
import { useFocusTrap } from '@/hooks/header/useFocusTrap';
import { useSplitCurtainAnimation } from '@/hooks/header/useSplitCurtainAnimation';
import { ClockNavButton } from './ClockNavButton';
import { HorizonSteeringStage } from './HorizonSteeringStage';

const NAVIGATION_ITEMS: readonly NavigationNode[] = [
  {
    href: '/',
    label: 'Główna',
    description: 'Start, architektura WWW i prosty początek',
    orderIndex: '01 //',
  },
  {
    href: '/uslugi',
    label: 'Oferta',
    description: 'Pakiety na start, strony WWW, WCAG i SEO',
    orderIndex: '02 //',
  },
  {
    href: '/architektura',
    label: 'Architektura',
    description: '4 filary architektury: szybkość, dostępność, kod i UX',
    orderIndex: '03 //',
  },
  {
    href: '/brief',
    label: 'Brief',
    description: 'Prosty formularz — opisz swój pomysł bez żargonu',
    orderIndex: '04 //',
  },
  {
    href: '/umowy',
    label: 'Umowy',
    description: 'Przejrzyste zasady współpracy i jasne warunki',
    orderIndex: '05 //',
  },
  {
    href: '/blog',
    label: 'Baza wiedzy',
    description: 'Praktyczne poradniki krok po kroku dla początkujących',
    orderIndex: '06 //',
  },
  {
    href: '/o-firmie',
    label: 'O firmie',
    description: 'Poznaj E-Pablo Studio i moje podejście do pracy',
    orderIndex: '07 //',
  },
  {
    href: '/kontakt',
    label: 'Kontakt',
    description: 'Darmowa wycena i rozmowa bez zobowiązań',
    orderIndex: '08 //',
  },
] as const;

interface HorizonMenuDrawerProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function HorizonMenuDrawer({
  isOpen,
  onClose,
  triggerRef,
}: HorizonMenuDrawerProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const curtainTopRef = useRef<HTMLDivElement | null>(null);
  const curtainBottomRef = useRef<HTMLDivElement | null>(null);
  const curtainTextTopRef = useRef<HTMLDivElement | null>(null);
  const curtainTextBottomRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const progressLabelRef = useRef<HTMLSpanElement | null>(null);
  const heartRef = useRef<HTMLSpanElement | null>(null);

  const [isRoutePending, setIsRoutePending] = useState<boolean>(false);

  const handleNavigateStart = useCallback(() => {
    setIsRoutePending(true);
    onClose();
  }, [onClose]);

  const handleRouteSettled = useCallback(() => {
    setIsRoutePending(false);
  }, []);

  useSplitCurtainAnimation({
    isOpen,
    isRoutePending,
    onRouteSettled: handleRouteSettled,
    overlayRef,
    curtainTopRef,
    curtainBottomRef,
    curtainTextTopRef,
    curtainTextBottomRef,
    contentRef,
    progressCircleRef,
    progressLabelRef,
  });

  useFocusTrap({
    isOpen,
    onClose,
    triggerRef,
    containerRef: overlayRef,
  });

  // Animacja serduszka w stylu „pickup” z GTA 3 — działa tylko przy otwartym menu
  useEffect(() => {
    if (!isOpen || isRoutePending) return;

    const heartEl = heartRef.current;
    if (!heartEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.set(heartEl, {
        transformPerspective: 400,
        transformOrigin: '50% 50%',
      });

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.9,
        delay: 0.5,
      });

      tl.to(heartEl, {
        y: -7,
        duration: 0.35,
        ease: 'power2.out',
        force3D: true,
      })
        .to(
          heartEl,
          {
            rotateY: 360,
            duration: 0.75,
            ease: 'power1.inOut',
            force3D: true,
          },
          0.1
        )
        .to(
          heartEl,
          {
            y: 0,
            duration: 0.45,
            ease: 'bounce.out',
            force3D: true,
          },
          0.55
        )
        .set(heartEl, { rotateY: 0 });
    });

    return () => {
      ctx.revert();
    };
  }, [isOpen, isRoutePending]);

  return (
    <div
      ref={overlayRef}
      id="horizon-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Nawigacja E-Pablo Studio"
      data-lenis-prevent
      style={{ display: 'none' }}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden rounded-none overscroll-none bg-zinc-950 text-zinc-100"
    >
      {/* GÓRNA KURTYNA — ostre kąty prostokąta (rounded-none) + duży napis CZAS TO */}
      <div
        ref={curtainTopRef}
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 z-20 flex items-end justify-center pb-3 overflow-hidden border-b rounded-none pointer-events-none h-1/2 sm:pb-5 border-[#2effb5]/25 bg-zinc-950 will-change-transform"
      >
        <div ref={curtainTextTopRef} className="px-6 text-center">
          <span className="uppercase block font-extrabold text-[clamp(1.65rem,7.2vw,6rem)] leading-tight tracking-tight uppercase text-zinc-100">
            E-pablo
          </span>
        </div>
      </div>

      {/* DOLNA KURTYNA — ostre kąty prostokąta (rounded-none) + duży napis NAJCENNIEJSZA WALUTA */}
      <div
        ref={curtainBottomRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 z-20 flex items-start justify-center pt-3 overflow-hidden border-t rounded-none pointer-events-none h-1/2 sm:pt-5 border-[#2effb5]/25 bg-zinc-950 will-change-transform"
      >
        <div ref={curtainTextBottomRef} className="px-6 text-center">
          <span className="uppercase block text-[clamp(1.65rem,7.2vw,6rem)] leading-tight font-extrabold tracking-tight uppercase text-[#2effb5]">
            Studio interaktywne
          </span>
        </div>
      </div>

      {/* WARSTWA NAWIGACJI */}
      <div
        ref={contentRef}
        className="relative z-30 flex flex-col justify-between w-full h-full will-change-transform"
      >
        {/* Górny pasek — padding tylko tutaj, żeby tekst i zegar nie dotykały krawędzi */}
        <div className="flex items-center justify-between w-full gap-3 px-6 py-4 border-b md:px-16 sm:py-6 border-zinc-800/80">
          <div className="inline-flex items-center min-w-0 gap-2 font-mono text-[11px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-zinc-400">
            {isRoutePending ? (
              <>
                <Loader2
                  className="w-4 h-4 text-[#2effb5] animate-spin shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate text-[#2effb5]">
                  Ładowanie sekcji...
                </span>
              </>
            ) : (
              <>
                <span className="truncate">E-Pablo Studio</span>
                <span
                  ref={heartRef}
                  aria-hidden="true"
                  className="inline-block text-sm leading-none shrink-0 will-change-transform"
                >
                  💚
                </span>
              </>
            )}
          </div>

          <ClockNavButton isOpen={isOpen} onToggle={onClose} />
        </div>  

        {/* Pełna szerokość i wysokość bez max-w-7xl */}
        <div className="relative flex-1 w-full min-h-0">
          <HorizonSteeringStage
            items={NAVIGATION_ITEMS}
            isListening={isOpen}
            isRoutePending={isRoutePending}
            progressCircleRef={progressCircleRef}
            progressLabelRef={progressLabelRef}
            onNavigateStart={handleNavigateStart}
          />
        </div>
      </div>

    </div>
  );
}
