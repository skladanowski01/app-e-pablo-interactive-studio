// src/components/ui-home/ProgressBorderLink.tsx
'use client';

import type React from 'react';
import Link from 'next/link';
import { useRouteProgress } from '@/hooks/ui/useRouteProgress';

export const LAST_HOME_SECTION_KEY = 'epablo_last_home_section';

export interface ProgressBorderLinkProps {
  readonly href: string;
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly strokeColorClass?: string;
  readonly borderRadiusPx?: number;
  readonly estimatedDurationMs?: number;
  readonly onBeforeNavigate?: () => void;
}

function isSamePageNavigation(href: string): boolean {
  if (typeof window === 'undefined') return false;
  if (href.startsWith('#')) return true;

  try {
    const target = new URL(href, window.location.origin);
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const targetPath = target.pathname.replace(/\/+$/, '') || '/';

    return (
      target.origin === window.location.origin &&
      targetPath === currentPath &&
      target.search === window.location.search
    );
  } catch {
    return false;
  }
}

export function ProgressBorderLink({
  href,
  children,
  className = '',
  borderRadiusPx = 12,
  estimatedDurationMs = 900,
  onBeforeNavigate,
}: ProgressBorderLinkProps) {
  const { isNavigating, progress, startNavigation } =
    useRouteProgress(estimatedDurationMs);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    e.stopPropagation();

    // Otwieranie w nowej karcie (Ctrl/Cmd/środkowy przycisk) — bez paska postępu
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    // Jeśli użytkownik wychodzi ze strony głównej na podstronę, zapamiętaj sekcję startową
    if (
      typeof window !== 'undefined' &&
      window.location.pathname === '/' &&
      !href.startsWith('/#') &&
      href !== '/'
    ) {
      const parentSection = e.currentTarget.closest('section[id]');
      if (parentSection?.id) {
        window.sessionStorage.setItem(LAST_HOME_SECTION_KEY, parentSection.id);
      }
    }

    onBeforeNavigate?.();

    // Nawigację wykonuje sam <Link> (bez e.preventDefault), pasek jest tylko wizualny
    if (!isSamePageNavigation(href)) {
      startNavigation();
    }
  };

  return (
    <Link
      href={href}
      prefetch={false}
      draggable={false}
      aria-busy={isNavigating}
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onClick={handleClick}
      className={`relative overflow-visible inline-flex items-center justify-center gap-2 ${className}`}
    >
      {isNavigating && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[3px] h-[calc(100%+6px)] w-[calc(100%+6px)] overflow-visible"
        >
          <rect
            x="1.5"
            y="1.5"
            rx={borderRadiusPx + 2}
            ry={borderRadiusPx + 2}
            width="calc(100% - 3px)"
            height="calc(100% - 3px)"
            fill="none"
            strokeWidth={1.5}
            className="stroke-[#2e8bff] opacity-25"
          />

          <rect
            x="1.5"
            y="1.5"
            rx={borderRadiusPx + 2}
            ry={borderRadiusPx + 2}
            width="calc(100% - 3px)"
            height="calc(100% - 3px)"
            fill="none"
            pathLength={100}
            strokeDasharray="11 89"
            strokeDashoffset={100 - (progress - 11)}
            strokeWidth={1.8}
            strokeLinecap="round"
            className="stroke-[#2e8bff] opacity-45 transition-[stroke-dashoffset] duration-100 ease-linear"
          />

          <rect
            x="1.5"
            y="1.5"
            rx={borderRadiusPx + 2}
            ry={borderRadiusPx + 2}
            width="calc(100% - 3px)"
            height="calc(100% - 3px)"
            fill="none"
            pathLength={100}
            strokeDasharray="5 95"
            strokeDashoffset={100 - (progress - 5)}
            strokeWidth={2.1}
            strokeLinecap="round"
            className="stroke-[#2e8bff] opacity-80 transition-[stroke-dashoffset] duration-100 ease-linear"
          />

          <rect
            x="1.5"
            y="1.5"
            rx={borderRadiusPx + 2}
            ry={borderRadiusPx + 2}
            width="calc(100% - 3px)"
            height="calc(100% - 3px)"
            fill="none"
            pathLength={100}
            strokeDasharray="2 98"
            strokeDashoffset={100 - (progress - 2)}
            strokeWidth={2.5}
            strokeLinecap="round"
            className="stroke-[#2e8bff] drop-shadow-[0_0_8px_rgba(46,139,255,0.95)] transition-[stroke-dashoffset] duration-100 ease-linear"
          />
        </svg>
      )}

      {children}

      {isNavigating && (
        <span
          role="status"
          aria-live="polite"
          className="font-mono text-[11px] font-bold tabular-nums text-current opacity-85"
        >
          {progress}%
        </span>
      )}
    </Link>
  );
}

export default ProgressBorderLink;
