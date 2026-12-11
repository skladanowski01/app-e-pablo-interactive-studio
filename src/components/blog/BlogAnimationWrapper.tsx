// src/components/blog/BlogAnimationWrapper.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';

interface BlogAnimationWrapperProps {
  title: string;
  subtitle: string;
  ariaSummary: string;
  children: (isVisible: boolean) => React.ReactNode;
}

export function BlogAnimationWrapper({
  title,
  subtitle,
  ariaSummary,
  children,
}: BlogAnimationWrapperProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const targetElement = containerRef.current;
    if (!targetElement) return;

    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    let hasUserScrolled = window.scrollY > 24;

    const handleUserScroll = () => {
      hasUserScrolled = true;
    };

    window.addEventListener('scroll', handleUserScroll, { passive: true });

    // Wyzwalamy animację dopiero wtedy, gdy:
    // 1. ramka wejdzie głębiej w pole widzenia (45% wysokości i margines -15% od góry/dołu),
    // 2. użytkownik przewinął stronę (lub po krótkim opóźnieniu, jeśli ma duży monitor).
    const observer = new IntersectionObserver(
      (entries) => {
        const [firstEntry] = entries;
        if (!firstEntry?.isIntersecting) return;

        const delayMs = hasUserScrolled ? 160 : 450;
        revealTimer = setTimeout(() => {
          setIsVisible(true);
        }, delayMs);

        observer.disconnect();
      },
      {
        threshold: 0.45,
        rootMargin: '-12% 0px -12% 0px',
      }
    );

    observer.observe(targetElement);

    return () => {
      window.removeEventListener('scroll', handleUserScroll);
      if (revealTimer) clearTimeout(revealTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <figure
      ref={containerRef}
      className="p-6 my-12 border rounded-2xl border-zinc-800 bg-zinc-900/90 sm:p-8"
      aria-label={ariaSummary}
    >
      <figcaption className="mb-6">
        <h3 className="text-lg font-semibold text-zinc-100 sm:text-xl">
          {title}
        </h3>
        <p className="mt-1 text-sm text-zinc-300">{subtitle}</p>
      </figcaption>

      <div className="w-full overflow-hidden">{children(isVisible)}</div>
    </figure>
  );
}