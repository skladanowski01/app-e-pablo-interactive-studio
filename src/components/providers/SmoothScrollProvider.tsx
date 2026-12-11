// src/components/providers/SmoothScrollProvider.tsx
'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const BLOG_RETURN_PIN_RATIO = 0.55;

function shouldReduceMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function createLenisInstance(): Lenis {
  return new Lenis({
    duration: 1.4,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  });
}

function bindLenisToGsap(lenis: Lenis): () => void {
  const updateScrollTrigger = () => {
    ScrollTrigger.update();
  };
  lenis.on('scroll', updateScrollTrigger);

  const tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  return () => {
    lenis.off('scroll', updateScrollTrigger);
    gsap.ticker.remove(tickerCallback);
  };
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (shouldReduceMotion()) return;

    const lenis = createLenisInstance();
    lenisRef.current = lenis;

    const unbind = bindLenisToGsap(lenis);

    return () => {
      unbind();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.resize();
        }
        ScrollTrigger.refresh();

        if (window.location.hash !== '#blog') {
          lenis?.start();
          return;
        }

        const targetEl = document.getElementById('blog');
        if (!targetEl) {
          lenis?.start();
          return;
        }

        const trigger = ScrollTrigger.getAll().find(
          (st) => st.trigger === targetEl
        );

        const targetY = trigger
          ? trigger.start + (trigger.end - trigger.start) * BLOG_RETURN_PIN_RATIO
          : targetEl.getBoundingClientRect().top + window.scrollY;

        if (lenis) {
          lenis.stop();
          lenis.scrollTo(targetY, { immediate: true, force: true });
          ScrollTrigger.update();
          lenis.start();
        } else {
          window.scrollTo({ top: targetY, behavior: 'auto' });
          ScrollTrigger.update();
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [pathname]);

  return <>{children}</>;
}