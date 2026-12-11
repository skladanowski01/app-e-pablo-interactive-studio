// src/hooks/architecture/useArchitectureRippleScroll.ts
'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseArchitectureRippleScrollProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  stageRef: React.RefObject<HTMLDivElement | null>;
  ballRef: React.RefObject<HTMLDivElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
}

interface QuadrantOffset {
  readonly x: number;
  readonly y: number;
}

type StagePhase = 'idle' | 'intro' | 'shown' | 'exiting' | 'exited';

// Stałe pozycje startowe 4 ćwiartek po przekątnych: Prawa-Góra, Prawa-Dół, Lewa-Dół, Lewa-Góra
const QUADRANT_OFFSETS: readonly QuadrantOffset[] = [
  { x: 92, y: -92 },
  { x: 92, y: 92 },
  { x: -92, y: 92 },
  { x: -92, y: -92 },
] as const;

export function useArchitectureRippleScroll({
  sectionRef,
  stageRef,
  ballRef,
  contentRef,
}: UseArchitectureRippleScrollProps): void {
  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const ballEl = ballRef.current;
    const contentEl = contentRef.current;

    if (!sectionEl || !stageEl || !ballEl || !contentEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.set(stageEl, { autoAlpha: 0, pointerEvents: 'none' });
      gsap.set(contentEl, { autoAlpha: 1, pointerEvents: 'auto' });
      return;
    }

    const ripples = stageEl.querySelectorAll('[data-arch-ripple]');
    const quadrants = Array.from(
      stageEl.querySelectorAll<SVGGElement>('[data-arch-quadrant]')
    );
    const revealItems = contentEl.querySelectorAll('[data-arch-reveal]');
    const pillarCards = contentEl.querySelectorAll('[data-arch-card]');

    const mm = gsap.matchMedia();

    // DESKTOP (lg+): pełna scena z pinem, piłeczką, falami i 4 ćwiartkami
    mm.add('(min-width: 1024px)', () => {
      const getBallStartY = (): number =>
        -Math.round(sectionEl.offsetHeight * 0.54);

      let phase: StagePhase = 'idle';
      let exitScrollY = 0;
      let introTl: gsap.core.Timeline | null = null;
      let exitTl: gsap.core.Timeline | null = null;
      let restoreTl: gsap.core.Timeline | null = null;

      const killStageAnimations = (): void => {
        introTl?.kill();
        introTl = null;
        exitTl?.kill();
        exitTl = null;
        restoreTl?.kill();
        restoreTl = null;
        gsap.killTweensOf(ballEl);
        gsap.killTweensOf(ripples);
        gsap.killTweensOf(quadrants, 'opacity');
      };

      gsap.set(stageEl, { autoAlpha: 1, scale: 1 });
      gsap.set(contentEl, { autoAlpha: 0, pointerEvents: 'none' });
      gsap.set(revealItems, { autoAlpha: 0, y: 20 });
      gsap.set(pillarCards, { autoAlpha: 0, y: 24 });

      gsap.set(ballEl, { y: getBallStartY(), scale: 0.75, autoAlpha: 0 });
      gsap.set(ripples, { scale: 0.2, autoAlpha: 0 });

      quadrants.forEach((quadrant, index) => {
        const offset = QUADRANT_OFFSETS[index] ?? { x: 0, y: 0 };
        gsap.set(quadrant, {
          x: offset.x,
          y: offset.y,
          opacity: 0,
        });
      });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: '+=6750',
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onEnterBack: () => {
            if (phase === 'idle') {
              killStageAnimations();
              gsap.set(ballEl, { y: 0, scale: 1, autoAlpha: 1 });
              gsap.set(ripples, { scale: 0.2, autoAlpha: 0 });
              gsap.set(quadrants, { opacity: 1 });
              phase = 'shown';
            }
          },
          onUpdate: (self) => {
            if (self.progress > 0.28 && introTl?.isActive()) {
              introTl.timeScale(2.8);
            }

            const targetTime = self.progress * scrollTl.duration();

            if (
              self.direction === -1 &&
              targetTime <= 2.15 &&
              (phase === 'shown' || phase === 'intro')
            ) {
              exitScrollY = window.scrollY;
              playReverseExit(false);
              return;
            }

            if (
              self.direction === 1 &&
              (phase === 'exiting' || phase === 'exited') &&
              (targetTime > 2.25 || window.scrollY > exitScrollY + 35)
            ) {
              if (phase === 'exited' && targetTime <= 1.2) {
                playIntro();
              } else {
                playQuickRestore();
              }
            }
          },
        },
      });

      function playIntro(): void {
        killStageAnimations();
        phase = 'intro';

        gsap.set(ballEl, { y: getBallStartY(), scale: 0.75, autoAlpha: 0 });
        gsap.set(ripples, { scale: 0.2, autoAlpha: 0 });

        if (scrollTl.progress() < 0.05) {
          quadrants.forEach((quadrant, index) => {
            const offset = QUADRANT_OFFSETS[index] ?? { x: 0, y: 0 };
            gsap.set(quadrant, { x: offset.x, y: offset.y, opacity: 0 });
          });
        } else {
          gsap.set(quadrants, { opacity: 0 });
        }

        introTl = gsap.timeline({
          onComplete: () => {
            if (phase === 'intro') {
              phase = 'shown';
            }
          },
        });

        introTl
          .to(ballEl, {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 1.45,
            ease: 'power2.out',
            force3D: true,
          })
          .to(
            ripples,
            {
              scale: 5.0,
              keyframes: [
                { autoAlpha: 0.75, duration: 0.4 },
                { autoAlpha: 0, duration: 1.75 },
              ],
              stagger: 0.32,
              ease: 'power1.out',
              force3D: true,
            },
            '-=0.1'
          )
          .to(
            quadrants,
            {
              opacity: 1,
              duration: 1.38,
              stagger: {
                each: 0.36,
                from: 'random',
              },
              ease: 'power2.out',
            },
            '-=0.2'
          );
      }

      function playReverseExit(resetToIdle: boolean): void {
        killStageAnimations();
        phase = resetToIdle ? 'idle' : 'exiting';

        const hasVisibleQuadrants = quadrants.some(
          (q) => Number(gsap.getProperty(q, 'opacity')) > 0.02
        );

        exitTl = gsap.timeline({
          onComplete: () => {
            if (phase === 'exiting') {
              phase = 'exited';
            }
          },
        });

        exitTl.to(
          ripples,
          {
            autoAlpha: 0,
            duration: 0.2,
            ease: 'power2.out',
          },
          0
        );

        if (hasVisibleQuadrants) {
          exitTl.to(
            quadrants,
            {
              opacity: 0,
              duration: resetToIdle ? 0.3 : 0.48,
              stagger: {
                each: resetToIdle ? 0.04 : 0.06,
                from: 'random',
              },
              ease: 'power2.out',
            },
            0
          );
        }

        exitTl.to(
          ballEl,
          {
            autoAlpha: 0,
            scale: 0.75,
            duration: resetToIdle ? 0.28 : 0.38,
            ease: 'power2.out',
            force3D: true,
          },
          hasVisibleQuadrants ? '>' : 0
        );
      }

      function playQuickRestore(): void {
        killStageAnimations();
        phase = 'shown';

        restoreTl = gsap
          .timeline()
          .to(
            ballEl,
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.32,
              ease: 'power2.out',
              force3D: true,
            },
            0
          )
          .to(
            quadrants,
            {
              opacity: 1,
              duration: 0.44,
              stagger: {
                each: 0.06,
                from: 'random',
              },
              ease: 'power2.out',
            },
            0.08
          );
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 60%',
        onEnter: () => {
          if (phase === 'idle' || phase === 'exited' || phase === 'exiting') {
            playIntro();
          }
        },
        onLeaveBack: () => {
          if (phase === 'intro' || phase === 'shown') {
            playReverseExit(true);
          } else {
            phase = 'idle';
          }
        },
      });

      scrollTl.to({}, { duration: 1.8 });

      quadrants.forEach((quadrant, index) => {
        const offset = QUADRANT_OFFSETS[index] ?? { x: 0, y: 0 };

        scrollTl.fromTo(
          quadrant,
          { x: offset.x, y: offset.y },
          {
            x: 0,
            y: 0,
            duration: 3.36,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          1.8
        );
      });

      scrollTl
        .to({}, { duration: 1.2 }, 5.16)
        .fromTo(
          stageEl,
          { scale: 1, autoAlpha: 1 },
          {
            scale: 0.76,
            autoAlpha: 0,
            duration: 1.6,
            ease: 'power2.inOut',
            immediateRender: false,
            force3D: true,
          },
          6.36
        )
        .fromTo(
          contentEl,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.4,
            immediateRender: false,
            onStart: () => {
              contentEl.style.pointerEvents = 'auto';
            },
            onReverseComplete: () => {
              contentEl.style.pointerEvents = 'none';
            },
          },
          7.36
        )
        .fromTo(
          [revealItems[0], revealItems[1], revealItems[2]].filter(Boolean),
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.5,
            stagger: 0.35,
            ease: 'power2.out',
            immediateRender: false,
            force3D: true,
          },
          7.56
        )
        .fromTo(
          pillarCards,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.5,
            stagger: 0.28,
            ease: 'power2.out',
            immediateRender: false,
            force3D: true,
          },
          8.56
        )
        .fromTo(
          [revealItems[3], revealItems[4]].filter(Boolean),
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.4,
            stagger: 0.32,
            ease: 'power2.out',
            immediateRender: false,
            force3D: true,
          },
          9.76
        )
        .to({}, { duration: 1.5 });

      return () => {
        killStageAnimations();
      };
    });

    // MOBILE / TABLET (< 1024px): bez pinu i wykresu — lekkie wejście treści przy scrollu
    mm.add('(max-width: 1023px)', () => {
      gsap.set(stageEl, { autoAlpha: 0, pointerEvents: 'none' });
      gsap.set(contentEl, { autoAlpha: 1, pointerEvents: 'auto' });

      const mobileTl = gsap.timeline({
        scrollTrigger: {
          trigger: contentEl,
          start: 'top 82%',
          once: true,
        },
      });

      mobileTl
        .from(revealItems, {
          autoAlpha: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity,visibility',
        })
        .from(
          pillarCards,
          {
            autoAlpha: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.3'
        );
    });

    return () => {
      mm.revert();
    };
  }, [sectionRef, stageRef, ballRef, contentRef]);
}
