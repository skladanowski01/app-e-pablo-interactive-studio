// src/components/home/SphereBlogCarousel.tsx
'use client';

import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { blogPostsData } from '@/data/blog/blog';
import { AmbientKeywordGrid } from '@/components/ui-home/AmbientKeywordGrid';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

gsap.registerPlugin(ScrollTrigger);

const CAROUSEL_BG_KEYWORDS: readonly string[] = [
  'pierwsza strona',
  'bez żargonu',
  'krok po kroku',
  'proste tłumaczenie',
  'pierwsze kroki',
  'czytelny układ',
  'wizytówka google',
  'szybki start',
  'bezpieczeństwo',
  'praktyczny poradnik',
  'jasne zasady',
  'rozwój firmy',
] as const;

type DealDirection = 'next' | 'prev';

function buildInitialSlots(total: number): [number, number, number] {
  if (total <= 1) return [0, 0, 0];
  if (total === 2) return [0, 1, 0];
  return [0, 1, 2];
}

export default function SphereBlogCarousel() {
  const totalPosts = blogPostsData.length;
  // [duża karta, lewy kwadrat, prawy kwadrat]
  const [slots, setSlots] = useState<[number, number, number]>(() =>
    buildInitialSlots(totalPosts)
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const featuredFlipRef = useRef<HTMLDivElement | null>(null);
  const squareFlipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const swapTlRef = useRef<gsap.core.Timeline | null>(null);
  const dotDropTlRef = useRef<gsap.core.Timeline | null>(null);
  const isAnimatingRef = useRef<boolean>(false);

  // Spadek szmaragdowej kulki z górnej krawędzi sekcji na koniec nagłówka z lekkim odbiciem
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headerEl = headerRef.current;
    const dotEl = dotRef.current;

    if (!sectionEl || !headerEl || !dotEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.set(dotEl, { y: 0, opacity: 1, scaleX: 1, scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      let hasDropped = false;

      const getDropDistance = () => {
        const currentY = Number(gsap.getProperty(dotEl, 'y')) || 0;
        const sectionTop = sectionEl.getBoundingClientRect().top;
        const restingDotTop = dotEl.getBoundingClientRect().top - currentY;
        return Math.max(80, restingDotTop - sectionTop);
      };

      const resetDot = () => {
        hasDropped = false;
        dotDropTlRef.current?.kill();
        dotDropTlRef.current = null;

        const dropDistance = getDropDistance();
        gsap.set(dotEl, {
          y: -dropDistance,
          opacity: 0,
          scaleX: 0.9,
          scaleY: 1.12,
          transformOrigin: 'center bottom',
          force3D: true,
        });
      };

      const playDrop = () => {
        if (hasDropped) return;
        hasDropped = true;

        dotDropTlRef.current?.kill();
        const dropDistance = getDropDistance();

        gsap.set(dotEl, {
          y: -dropDistance,
          opacity: 0,
          scaleX: 0.9,
          scaleY: 1.12,
          transformOrigin: 'center bottom',
          force3D: true,
        });

        const tl = gsap.timeline();

        tl.to(
          dotEl,
          {
            opacity: 1,
            duration: 0.1,
            ease: 'power1.out',
          },
          0
        )
          .to(
            dotEl,
            {
              y: 0,
              duration: 0.56,
              ease: 'power2.in',
              force3D: true,
            },
            0
          )
          .to(dotEl, {
            scaleY: 0.78,
            scaleX: 1.2,
            duration: 0.08,
            ease: 'power1.out',
            force3D: true,
          })
          .to(dotEl, {
            y: -15,
            scaleY: 1.08,
            scaleX: 0.94,
            duration: 0.17,
            ease: 'power2.out',
            force3D: true,
          })
          .to(dotEl, {
            y: 0,
            scaleY: 0.92,
            scaleX: 1.08,
            duration: 0.16,
            ease: 'power2.in',
            force3D: true,
          })
          .to(dotEl, {
            y: -4,
            scaleY: 1.02,
            scaleX: 0.98,
            duration: 0.09,
            ease: 'power2.out',
            force3D: true,
          })
          .to(dotEl, {
            y: 0,
            scaleY: 1,
            scaleX: 1,
            duration: 0.1,
            ease: 'power2.inOut',
            force3D: true,
          });

        dotDropTlRef.current = tl;
      };

      resetDot();

      ScrollTrigger.create({
        trigger: headerEl,
        start: 'top 65%',
        end: 'bottom 20%',
        onEnter: playDrop,
        onEnterBack: playDrop,
        invalidateOnRefresh: true,
      });

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onLeave: resetDot,
        onLeaveBack: resetDot,
      });
    }, sectionRef);

    return () => {
      dotDropTlRef.current?.kill();
      dotDropTlRef.current = null;
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    return () => {
      swapTlRef.current?.kill();
    };
  }, []);

  const runFlipAnimation = useCallback(
    (
      targets: HTMLElement[],
      direction: DealDirection,
      onMidpointSwap: () => void
    ) => {
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReduced || targets.length === 0) {
        onMidpointSwap();
        return;
      }

      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      swapTlRef.current?.kill();

      const dirSign = direction === 'next' ? 1 : -1;
      const dotEl = dotRef.current;

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(targets, { rotateY: 0, y: 0, scale: 1 });
          isAnimatingRef.current = false;
          swapTlRef.current = null;
        },
      });

      // 1. Płynny obrót wyłącznie wybranych kart na rewers (0° -> 180°)
      tl.to(
        targets,
        {
          y: -7,
          scale: 0.96,
          rotateY: 180 * dirSign,
          duration: 0.3,
          stagger: 0.04,
          ease: 'power2.in',
          force3D: true,
        },
        0
      );

      // Podskok szmaragdowej kropki przy nagłówku (bez kolizji z animacją spadku)
      if (dotEl) {
        dotDropTlRef.current?.kill();
        dotDropTlRef.current = null;
        gsap.set(dotEl, { opacity: 1, scaleX: 1, scaleY: 1 });

        tl.to(
          dotEl,
          {
            y: -6,
            scale: 1.2,
            duration: 0.16,
            ease: 'power2.out',
            force3D: true,
          },
          0
        ).to(
          dotEl,
          {
            y: 0,
            scale: 1,
            duration: 0.28,
            ease: 'bounce.out',
            force3D: true,
          },
          0.16
        );
      }

      // 2. Podmiana treści dokładnie na rewersie (180°)
      tl.call(onMidpointSwap, undefined, 0.34);

      // 3. Ciągły obrót w tę samą stronę (180° -> 360°)
      tl.to(
        targets,
        {
          y: 0,
          scale: 1,
          rotateY: 360 * dirSign,
          duration: 0.36,
          stagger: 0.04,
          ease: 'power2.out',
          force3D: true,
        },
        0.34
      );

      swapTlRef.current = tl;
    },
    []
  );

  // Kliknięcie konkretnego kwadratu: obraca się TYLKO duża karta i kliknięty kwadrat
  const handleSquareClick = useCallback(
    (slotIdx: 0 | 1) => {
      if (totalPosts <= 1) return;

      const targets = [
        featuredFlipRef.current,
        squareFlipRefs.current[slotIdx],
      ].filter((el): el is HTMLDivElement => el !== null);

      runFlipAnimation(targets, slotIdx === 0 ? 'next' : 'prev', () => {
        setSlots(([featured, sq0, sq1]) =>
          slotIdx === 0 ? [sq0, featured, sq1] : [sq1, sq0, featured]
        );
      });
    },
    [totalPosts, runFlipAnimation]
  );

  // Strzałki przesuwają całą trójkę przez wszystkie wpisy z blogPostsData
  const handleStep = useCallback(
    (direction: DealDirection) => {
      if (totalPosts <= 1) return;

      const delta = direction === 'next' ? 1 : -1;
      const targets = [
        featuredFlipRef.current,
        ...squareFlipRefs.current,
      ].filter((el): el is HTMLDivElement => el !== null);

      runFlipAnimation(targets, direction, () => {
        setSlots(([featured]) => {
          const nextFeatured = (featured + delta + totalPosts) % totalPosts;
          const nextSq0 = (nextFeatured + 1) % totalPosts;
          const nextSq1 = (nextFeatured + 2) % totalPosts;
          return [nextFeatured, nextSq0, nextSq1];
        });
      });
    },
    [totalPosts, runFlipAnimation]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') handleStep('prev');
    if (e.key === 'ArrowRight') handleStep('next');
  };

  if (totalPosts === 0) return null;

  const [featuredIndex, sq0Index, sq1Index] = slots;
  const featuredPost = blogPostsData[featuredIndex];
  const secondarySlots: readonly {
    readonly slotIdx: 0 | 1;
    readonly postIndex: number;
  }[] =
    totalPosts === 2
      ? [{ slotIdx: 0, postIndex: sq0Index }]
      : [
          { slotIdx: 0, postIndex: sq0Index },
          { slotIdx: 1, postIndex: sq1Index },
        ];

  const formattedCurrent = String(featuredIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalPosts).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="blog"
      aria-labelledby="blog-bento-heading"
      onKeyDown={handleKeyDown}
      className="relative flex flex-col justify-center w-full px-6 py-16 overflow-x-clip border-t min-h-dvh md:px-16 md:py-24 bg-[var(--md-sys-color-surface)] border-[var(--md-sys-color-outline-variant)]"
    >
      <AmbientKeywordGrid keywords={CAROUSEL_BG_KEYWORDS} />

      <div className="relative z-10 w-full mx-auto max-w-7xl">
        {/* Górna belka litery F */}
        <header ref={headerRef} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3 font-mono uppercase border rounded-full md-label-sm border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-primary)]">
            <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Darmowe poradniki // Każdy kiedyś zaczynał</span>
          </div>

          <h2 id="blog-bento-heading" className="md-headline-lg">
            Oddaję cząstkę wiedzy
            <span
              ref={dotRef}
              aria-hidden="true"
              className="inline-block w-2.5 h-2.5 sm:w-3 sm:h-3 ml-1.5 align-baseline rounded-full bg-[var(--md-sys-color-primary)] shadow-[0_0_12px_rgba(46,255,181,0.85)] will-change-transform"
            />
          </h2>

          <p className="mt-4 md-body-lg">
            Proste poradniki krok po kroku dla początkujących — napisane po
            ludzku, bez trudnych pojęć. Kliknij jedną z małych kart z napisem
            »Kliknij«, żeby podejrzeć kolejny temat, albo użyj strzałek poniżej.
          </p>
        </header>

        {/* UKŁAD STOŁU Z KARTAMI: 1 duża karta + 2 małe kwadraty */}
        <div className="grid grid-cols-1 gap-6 mt-10 md:mt-12 lg:grid-cols-12 lg:items-center">
          {/* DUŻA KARTA GŁÓWNA */}
          {featuredPost && (
            <div
              className="min-w-0 lg:col-span-7"
              style={{ perspective: '1400px' }}
            >
              <div
                ref={featuredFlipRef}
                className="relative w-full h-[390px] sm:h-[360px] lg:h-[380px] will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* AWERS */}
                <article
                  aria-live="polite"
                  className="absolute inset-0 flex flex-col justify-between p-6 overflow-hidden border rounded-2xl sm:p-8 border-[#2effb5]/55 bg-[var(--md-sys-color-surface-container)] shadow-[0_20px_48px_-16px_rgba(0,0,0,0.85),0_0_28px_-10px_rgba(46,255,181,0.2)]"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3.5 font-mono md-label-sm">
                      <span className="px-2.5 py-0.5 font-semibold border rounded-full border-[#2effb5]/35 bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]">
                        {featuredPost.category}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[var(--md-sys-color-outline)]"
                      >
                        •
                      </span>
                      <span className="text-[var(--md-sys-color-on-surface-muted)]">
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h3 className="md-headline-md line-clamp-2 text-[var(--md-sys-color-on-surface)]">
                      {featuredPost.title}
                    </h3>

                    <div className="mt-4 pl-4 border-l-2 border-[#2effb5]/45">
                      <p className="md-body-md sm:md-body-lg line-clamp-4 text-[var(--md-sys-color-on-surface-variant)]">
                        {featuredPost.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-4 border-t border-[var(--md-sys-color-outline-variant)] shrink-0">
                    <ProgressBorderLink
                      href={`/blog/${featuredPost.slug}`}
                      borderRadiusPx={10}
                      strokeColorClass="stroke-zinc-950"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[var(--md-sys-target-comfortable)] px-5 py-2.5 md-label-lg transition-colors rounded-xl bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface-container)]"
                    >
                      <span>Przeczytaj poradnik</span>
                      <span className="sr-only">: {featuredPost.title}</span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                    </ProgressBorderLink>

                    <span className="font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                      {featuredPost.date}
                    </span>
                  </div>
                </article>

                {/* REWERS */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 overflow-hidden border rounded-2xl border-[#2effb5]/50 bg-zinc-950"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <div className="absolute inset-3 border rounded-xl border-[#2effb5]/20 pointer-events-none" />
                  <div className="w-10 h-10 rounded-full border border-[#2effb5]/40 bg-[#2effb5]/10 flex items-center justify-center shadow-[0_0_24px_rgba(46,255,181,0.35)]">
                    <span className="w-3 h-3 rounded-full bg-[#2effb5]" />
                  </div>
                  <span className="mt-4 font-mono text-xs tracking-[0.25em] uppercase text-[#2effb5]/80">
                    E-Pablo // Baza wiedzy
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 2 MAŁE KWADRATY */}
          <div className="grid grid-cols-2 gap-3.5 min-w-0 sm:gap-4 lg:col-span-5">
            {secondarySlots.map(({ slotIdx, postIndex }) => {
              const post = blogPostsData[postIndex];
              if (!post) return null;

              const cardNumber = String(postIndex + 1).padStart(2, '0');

              return (
                <button
                  key={`square-slot-${slotIdx}`}
                  type="button"
                  onClick={() => handleSquareClick(slotIdx)}
                  aria-label={`Odkryj artykuł: ${post.title}`}
                  className="group relative w-full min-w-0 aspect-square text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface)] rounded-2xl"
                  style={{ perspective: '1000px' }}
                >
                  <div
                    ref={(el) => {
                      squareFlipRefs.current[slotIdx] = el;
                    }}
                    className="relative w-full h-full will-change-transform"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* AWERS KWADRATU */}
                    <div
                      className="absolute inset-0 flex flex-col justify-between p-4 overflow-hidden transition-colors border rounded-2xl sm:p-5 border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] group-hover:border-[#2effb5]/65 group-hover:bg-[var(--md-sys-color-surface-container)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                      }}
                    >
                      <div className="flex items-center justify-between w-full gap-2">
                        <span className="font-mono text-[11px] tracking-widest uppercase text-[var(--md-sys-color-primary)]">
                          {cardNumber}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[var(--md-sys-color-on-surface-muted)] group-hover:text-[#2effb5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="text-xs font-semibold leading-snug sm:text-sm line-clamp-3 text-[var(--md-sys-color-on-surface)] group-hover:text-[#2effb5] transition-colors">
                        {post.title}
                      </h3>

                      <div className="w-full pt-2 border-t border-[var(--md-sys-color-outline-variant)]/70">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase text-[#2effb5]">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#2effb5]"
                          />
                          Kliknij
                        </span>
                      </div>
                    </div>

                    {/* REWERS KWADRATU */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center p-4 overflow-hidden border rounded-2xl border-[#2effb5]/45 bg-zinc-950"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      <div className="absolute inset-2.5 border rounded-xl border-[#2effb5]/20 pointer-events-none" />
                      <div className="w-8 h-8 rounded-full border border-[#2effb5]/40 bg-[#2effb5]/10 flex items-center justify-center">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#2effb5]" />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalistyczny pasek sterowania: strzałki + Wszystkie tematy */}
        <div className="flex flex-col items-center justify-between gap-4 mt-8 sm:flex-row">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleStep('prev')}
              aria-label="Poprzedni artykuł"
              className="inline-flex items-center justify-center w-11 h-11 transition-colors border rounded-full cursor-pointer border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:border-[#2effb5]/70 hover:text-[#2effb5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <span className="font-mono text-xs tracking-widest uppercase text-[var(--md-sys-color-on-surface-muted)] tabular-nums">
              <strong className="text-[var(--md-sys-color-primary)]">
                {formattedCurrent}
              </strong>{' '}
              / {formattedTotal}
            </span>

            <button
              type="button"
              onClick={() => handleStep('next')}
              aria-label="Następny artykuł"
              className="inline-flex items-center justify-center w-11 h-11 transition-colors border rounded-full cursor-pointer border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:border-[#2effb5]/70 hover:text-[#2effb5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <ProgressBorderLink
            href="/blog"
            borderRadiusPx={10}
            strokeColorClass="stroke-[#2effb5]"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[var(--md-sys-target-comfortable)] px-5 py-3 md-label-lg transition-colors border rounded-xl border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:border-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface)]"
          >
            <span>Wszystkie tematy</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </ProgressBorderLink>
        </div>
      </div>
    </section>
  );
}
