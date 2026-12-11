// src/hooks/ui/useRouteProgress.ts
'use client';

import { useCallback, useEffect, useId, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';

const MAX_PROGRESS = 94;
const FAILSAFE_TIMEOUT_MS = 3500;

interface ProgressSnapshot {
  readonly activeId: string | null;
  readonly progress: number;
}

const IDLE_SNAPSHOT: ProgressSnapshot = {
  activeId: null,
  progress: 0,
};

type Listener = () => void;

const listeners = new Set<Listener>();
let snapshot: ProgressSnapshot = IDLE_SNAPSHOT;
let startedPathname: string | null = null;
let intervalId: number | null = null;
let timeoutId: number | null = null;
let windowEventsBound = false;

function emit(): void {
  listeners.forEach((listener) => listener());
}

function clearTimers(): void {
  if (typeof window === 'undefined') return;
  if (intervalId !== null) {
    window.clearInterval(intervalId);
    intervalId = null;
  }
  if (timeoutId !== null) {
    window.clearTimeout(timeoutId);
    timeoutId = null;
  }
}

function resetGlobalProgress(): void {
  clearTimers();
  startedPathname = null;
  if (snapshot.activeId === null && snapshot.progress === 0) return;
  snapshot = IDLE_SNAPSHOT;
  emit();
}

function startGlobalProgress(
  instanceId: string,
  pathname: string,
  estimatedDurationMs: number
): void {
  if (typeof window === 'undefined') return;

  clearTimers();
  startedPathname = pathname;
  snapshot = { activeId: instanceId, progress: 8 };
  emit();

  const startTime = performance.now();

  intervalId = window.setInterval(() => {
    const elapsed = performance.now() - startTime;
    const ratio = Math.min(elapsed / estimatedDurationMs, 1);
    const eased = 1 - Math.pow(1 - ratio, 3);
    const next = Math.min(
      MAX_PROGRESS,
      Math.max(8, Math.round(eased * MAX_PROGRESS))
    );

    if (snapshot.activeId === instanceId && snapshot.progress !== next) {
      snapshot = { activeId: instanceId, progress: next };
      emit();
    }
  }, 50);

  timeoutId = window.setTimeout(() => {
    resetGlobalProgress();
  }, FAILSAFE_TIMEOUT_MS);
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== 'undefined' && !windowEventsBound) {
    windowEventsBound = true;
    window.addEventListener('pageshow', resetGlobalProgress);
    window.addEventListener('popstate', resetGlobalProgress);
  }

  return () => {
    listeners.delete(listener);
    if (
      typeof window !== 'undefined' &&
      windowEventsBound &&
      listeners.size === 0
    ) {
      windowEventsBound = false;
      window.removeEventListener('pageshow', resetGlobalProgress);
      window.removeEventListener('popstate', resetGlobalProgress);
    }
  };
}

function getSnapshot(): ProgressSnapshot {
  return snapshot;
}

function getServerSnapshot(): ProgressSnapshot {
  return IDLE_SNAPSHOT;
}

export function useRouteProgress(estimatedDurationMs = 900) {
  const pathname = usePathname();
  const instanceId = useId();

  const current = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  // Po zmianie ścieżki zeruj globalny stan (bez setState w useEffect)
  useEffect(() => {
    if (startedPathname !== null && startedPathname !== pathname) {
      resetGlobalProgress();
    }
  }, [pathname]);

  const startNavigation = useCallback(() => {
    startGlobalProgress(instanceId, pathname, estimatedDurationMs);
  }, [instanceId, estimatedDurationMs, pathname]);

  const stopNavigation = useCallback(() => {
    resetGlobalProgress();
  }, []);

  const isNavigating = current.activeId === instanceId;

  return {
    isNavigating,
    progress: isNavigating ? current.progress : 0,
    startNavigation,
    stopNavigation,
  };
}
