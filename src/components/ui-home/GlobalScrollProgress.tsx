// src/components/ui-home/GlobalScrollProgress.tsx
'use client';

import { useEffect, useRef } from 'react';

/**
 * Odpowiedzialność (SRP): Wyświetla ultracienki pasek postępu (8px)
 * pod elementem <header>, pokazujący postęp przewijania od 0% na górze
 * do 100% na końcu strony.
 */
export function GlobalScrollProgress() {
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const fillLayerRef = useRef<HTMLDivElement | null>(null);
  const baseTextRef = useRef<HTMLSpanElement | null>(null);
  const fillTextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const barEl = progressBarRef.current;
    const fillEl = fillLayerRef.current;
    const baseTextEl = baseTextRef.current;
    const fillTextEl = fillTextRef.current;

    if (!barEl || !fillEl || !baseTextEl || !fillTextEl) return;

    let rafId: number | null = null;
    let lastPercent = -1;

    const syncPositionUnderHeader = () => {
      const headerEl = document.querySelector('header');
      if (!headerEl) {
        barEl.style.top = '0px';
        return;
      }

      const rect = headerEl.getBoundingClientRect();
      const topOffset = Math.max(0, Math.round(rect.bottom));
      barEl.style.top = `${topOffset}px`;
    };

    const updateProgress = () => {
      rafId = null;
      syncPositionUnderHeader();

      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop;
      const maxScroll = docEl.scrollHeight - window.innerHeight;

      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      const rightInsetPercent = (1 - ratio) * 100;
      fillEl.style.clipPath = `inset(0 ${rightInsetPercent.toFixed(2)}% 0 0)`;

      const scrolledPercent = Math.round(ratio * 100);

      if (scrolledPercent !== lastPercent) {
        lastPercent = scrolledPercent;
        const label = `${scrolledPercent}%`;

        barEl.setAttribute('aria-valuenow', String(scrolledPercent));
        baseTextEl.textContent = label;
        fillTextEl.textContent = label;
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);

    const headerEl = document.querySelector('header');
    if (headerEl) {
      resizeObserver.observe(headerEl);
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={progressBarRef}
      role="progressbar"
      aria-label="Postęp przewijania strony"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      style={{ top: '0px' }}
      className="fixed left-0 right-0 z-40 h-2 overflow-hidden border-b pointer-events-none select-none border-zinc-800/80 bg-zinc-950/90 backdrop-blur-sm"
    >
      {/* Warstwa 1: Ciemny tor z jasną wartością procentową */}
      <div className="flex items-center justify-center w-full h-full">
        <span
          ref={baseTextRef}
          className="font-mono text-[7.5px] font-semibold leading-none tracking-widest text-zinc-300"
        >
          0%
        </span>
      </div>

      {/* Warstwa 2: Wypełnienie #2effb5 z ciemnym tekstem o wysokim kontraście */}
      <div
        ref={fillLayerRef}
        aria-hidden="true"
        style={{ clipPath: 'inset(0 100% 0 0)' }}
        className="absolute inset-0 flex items-center justify-center bg-[#2effb5]/90 will-change-[clip-path]"
      >
        <span
          ref={fillTextRef}
          className="font-mono text-[7.5px] font-bold leading-none tracking-widest text-zinc-950"
        >
          0%
        </span>
      </div>
    </div>
  );
}