// src/components/home/CarouselTopicDock.tsx
'use client';

import { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import gsap from 'gsap';
import {
  CAROUSEL_TOPICS,
  type CarouselTopic,
  type CarouselTopicId,
} from '@/data/blog/carouselTopics';

const RING_RADIUS = 23;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

interface CarouselTopicDockProps {
  readonly activeTopic: CarouselTopicId | null;
  readonly loadingTopicId: CarouselTopicId | null;
  readonly topicClickCount: number;
  readonly loadDurationMs: number;
  readonly revealSignal: number;
  readonly hideSignal: number;
  readonly onSelectTopic: (topicId: CarouselTopicId) => void;
  readonly onPrevCard: () => void;
  readonly onNextCard: () => void;
}

export function CarouselTopicDock({
  activeTopic,
  loadingTopicId,
  topicClickCount,
  loadDurationMs,
  revealSignal,
  hideSignal,
  onSelectTopic,
  onPrevCard,
  onNextCard,
}: CarouselTopicDockProps) {
  const topicsBlockRef = useRef<HTMLDivElement | null>(null);
  const topicItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const topicsTlRef = useRef<gsap.core.Timeline | null>(null);

  const setHiddenInstant = useCallback(() => {
    const blockEl = topicsBlockRef.current;
    const items = topicItemRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );

    if (topicsTlRef.current) {
      topicsTlRef.current.kill();
      topicsTlRef.current = null;
    }

    if (blockEl) gsap.set(blockEl, { opacity: 0, y: 14 });
    gsap.set(items, { opacity: 0, y: 10, scale: 0.95 });
  }, []);

  const hideTopicsSmoothly = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const blockEl = topicsBlockRef.current;
    const items = topicItemRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );

    if (topicsTlRef.current) {
      topicsTlRef.current.kill();
      topicsTlRef.current = null;
    }

    if (prefersReducedMotion) {
      if (blockEl) gsap.set(blockEl, { opacity: 0, y: 0 });
      gsap.set(items, { opacity: 0, y: 0, scale: 1 });
      return;
    }

    const tl = gsap.timeline();
    topicsTlRef.current = tl;

    if (items.length > 0) {
      tl.to(items, {
        y: -10,
        opacity: 0.35,
        scale: 0.98,
        duration: 0.22,
        stagger: { each: 0.03, from: 'end' },
        ease: 'power2.out',
      }).to(
        items,
        {
          y: 12,
          opacity: 0,
          scale: 0.94,
          duration: 0.42,
          stagger: { each: 0.03, from: 'end' },
          ease: 'power2.inOut',
        },
        '-=0.06'
      );
    }

    if (blockEl) {
      tl.to(
        blockEl,
        {
          y: -12,
          duration: 0.24,
          ease: 'power2.out',
        },
        0
      ).to(
        blockEl,
        {
          y: 14,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.inOut',
        },
        0.18
      );
    }
  }, []);

  const revealTopicsWithStagger = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const blockEl = topicsBlockRef.current;
    const items = topicItemRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );

    if (topicsTlRef.current) {
      topicsTlRef.current.kill();
      topicsTlRef.current = null;
    }

    if (prefersReducedMotion) {
      if (blockEl) gsap.set(blockEl, { opacity: 1, y: 0 });
      gsap.set(items, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const tl = gsap.timeline();
    topicsTlRef.current = tl;

    if (blockEl) {
      tl.fromTo(
        blockEl,
        { opacity: 0, y: 14 },
        {
          opacity: 0.85,
          y: -10,
          duration: 0.26,
          ease: 'power2.out',
        }
      ).to(blockEl, {
        opacity: 1,
        y: 0,
        duration: 0.36,
        ease: 'sine.out',
      });
    }

    tl.to(
      items,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.42,
        stagger: 0.08,
        ease: 'power2.out',
      },
      '-=0.22'
    );
  }, []);

  useEffect(() => {
    if (hideSignal === 0) {
      setHiddenInstant();
      return;
    }
    hideTopicsSmoothly();
  }, [hideSignal, setHiddenInstant, hideTopicsSmoothly]);

  useEffect(() => {
    if (revealSignal > 0) {
      revealTopicsWithStagger();
    }
  }, [revealSignal, revealTopicsWithStagger]);

  useEffect(() => {
    return () => {
      if (topicsTlRef.current) {
        topicsTlRef.current.kill();
      }
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes topicRingFill {
          from {
            stroke-dashoffset: ${RING_CIRCUMFERENCE.toFixed(2)};
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes topicRingRotate {
          from {
            transform: rotate(-90deg);
          }
          to {
            transform: rotate(270deg);
          }
        }

        .topic-ring-progress {
          transform-origin: 50% 50%;
          animation:
            topicRingFill ${loadDurationMs}ms ease-out forwards,
            topicRingRotate ${loadDurationMs}ms linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .topic-ring-progress {
            animation: none;
            stroke-dashoffset: 0;
            transform: rotate(-90deg);
          }
        }
      `}</style>

      <div
        ref={topicsBlockRef}
        role="group"
        aria-label="Sterowanie karuzelą, wybór tematu i baza wiedzy"
        aria-busy={loadingTopicId !== null}
        className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-2 sm:gap-2.5 w-[calc(100vw-2rem)] max-w-[356px] sm:w-auto sm:max-w-none px-3 py-2.5 sm:px-5 sm:py-3 mt-4 sm:mt-7 border rounded-[1.5rem] sm:rounded-full border-[#2effb5]/25 bg-zinc-950/90 backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.75),0_0_24px_-12px_rgba(46,255,181,0.22)] will-change-[transform,opacity]"
      >
        {/* Górny rząd na mobile: przyciski tematów; na desktopie spłaszczone do jednej linii */}
        <div className="flex flex-wrap items-center justify-center gap-1 sm:contents">
          {CAROUSEL_TOPICS.map((topic: CarouselTopic, idx: number) => {
            const Icon = topic.icon;
            const isSelected = activeTopic === topic.id;
            const isLoadingThisTopic = loadingTopicId === topic.id;
            const slotIndex = idx + 2;

            return (
              <div
                key={topic.id}
                ref={(el) => {
                  topicItemRefs.current[slotIndex] = el;
                }}
                className="relative flex items-center justify-center p-1 sm:p-1.5 w-12 h-12 sm:w-14 sm:h-14 sm:order-3 will-change-[transform,opacity]"
              >
                <svg
                  viewBox="0 0 52 52"
                  aria-hidden="true"
                  className={`absolute inset-0 z-20 w-12 h-12 sm:w-14 sm:h-14 pointer-events-none transition-opacity duration-150 ${
                    isLoadingThisTopic ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <circle
                    cx="26"
                    cy="26"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="rgba(46, 255, 181, 0.22)"
                    strokeWidth="3"
                  />
                  {isLoadingThisTopic && (
                    <circle
                      key={`${topic.id}-${topicClickCount}`}
                      cx="26"
                      cy="26"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="#2effb5"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE.toFixed(2)}
                      strokeDashoffset={RING_CIRCUMFERENCE.toFixed(2)}
                      className="topic-ring-progress drop-shadow-[0_0_10px_rgba(46,255,181,0.9)]"
                    />
                  )}
                </svg>

                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  aria-label={topic.label}
                  aria-pressed={isSelected}
                  title={topic.label}
                  className={`relative z-10 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5] ${
                    isSelected
                      ? 'bg-[#2effb5] text-zinc-950 shadow-[0_0_20px_rgba(46,255,181,0.45)]'
                      : 'text-zinc-300 hover:bg-zinc-900 hover:text-[#2effb5]'
                  }`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Dolny rząd na mobile: strzałki po bokach + „Wszystkie tematy” pośrodku */}
        <div className="flex items-center justify-between w-full pt-2 border-t border-[#2effb5]/15 sm:border-0 sm:pt-0 sm:w-auto sm:contents">
          {/* Strzałka lewo */}
          <div
            ref={(el) => {
              topicItemRefs.current[0] = el;
            }}
            className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-14 sm:order-1 will-change-[transform,opacity]"
          >
            <button
              type="button"
              onClick={onPrevCard}
              aria-label="Poprzedni artykuł"
              className="flex items-center justify-center w-10 h-10 transition-colors border rounded-full cursor-pointer border-[#2effb5]/20 bg-zinc-900/80 text-zinc-200 hover:bg-zinc-800 hover:text-[#2effb5] hover:border-[#2effb5]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Wszystkie tematy -> /blog */}
          <div
            ref={(el) => {
              topicItemRefs.current[1] = el;
            }}
            className="flex items-center justify-center px-1 sm:px-2 h-10 sm:h-14 sm:order-2 will-change-[transform,opacity]"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 h-10 rounded-full font-mono text-[11px] uppercase tracking-wide text-zinc-200 hover:bg-zinc-900 hover:text-[#2effb5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
            >
              <Layers className="w-3.5 h-3.5 text-[#2effb5]" aria-hidden="true" />
              <span>Wszystkie tematy</span>
            </Link>
          </div>

          {/* Strzałka prawo */}
          <div
            ref={(el) => {
              topicItemRefs.current[CAROUSEL_TOPICS.length + 2] = el;
            }}
            className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-14 sm:order-4 will-change-[transform,opacity]"
          >
            <button
              type="button"
              onClick={onNextCard}
              aria-label="Następny artykuł"
              className="flex items-center justify-center w-10 h-10 transition-colors border rounded-full cursor-pointer border-[#2effb5]/20 bg-zinc-900/80 text-zinc-200 hover:bg-zinc-800 hover:text-[#2effb5] hover:border-[#2effb5]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}