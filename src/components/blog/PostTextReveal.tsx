// src/components/blog/PostTextReveal.tsx
'use client';

import type React from 'react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PostTextRevealProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly delay?: number;
}

export function PostTextReveal({
  children,
  className = '',
  delay = 0,
}: PostTextRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(el, { opacity: 0, y: 12 });
    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1.05,
      delay,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });

    return () => {
      tween.kill();
    };
  }, [delay]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export default PostTextReveal;