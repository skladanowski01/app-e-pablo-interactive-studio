// src/components/blog/FadePageShell.tsx
'use client';

import type React from 'react';
import { usePathname } from 'next/navigation';

interface FadePageShellProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly durationMs?: number;
}

export function FadePageShell({
  children,
  className = '',
  durationMs = 1200,
}: FadePageShellProps) {
  const pathname = usePathname();

  return (
    <div className={className}>
      <div
        key={pathname}
        aria-hidden="true"
        style={{
          animation: `fadeOutCurtain ${durationMs}ms ease-out forwards`,
        }}
        className="fixed inset-0 z-[9999] bg-black pointer-events-none motion-reduce:hidden"
      />
      {children}
    </div>
  );
}

export default FadePageShell;