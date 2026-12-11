// src/lib/blog/notebookStore.ts
'use client';

import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'epablo_saved_blog_slugs_v1';
const EMPTY_SLUGS: readonly string[] = [];
const EMPTY_SET: ReadonlySet<string> = new Set();

type Listener = () => void;

const listeners = new Set<Listener>();
let initialized = false;
let windowListenersBound = false;
let currentSlugs: readonly string[] = EMPTY_SLUGS;
let currentSet: ReadonlySet<string> = EMPTY_SET;
let addPulseId = 0;

function readStorage(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string'))
    );
  } catch {
    return [];
  }
}

function areEqual(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((item, idx) => item === b[idx]);
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

function ensureInitialized(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  const loaded = readStorage();
  if (loaded.length > 0) {
    currentSlugs = loaded;
    currentSet = new Set(loaded);
  }
}

function syncFromExternalStorage(): void {
  if (typeof window === 'undefined') return;
  initialized = true;
  const next = readStorage();
  if (areEqual(currentSlugs, next)) return;
  currentSlugs = next;
  currentSet = new Set(next);
  emit();
}

function persist(next: string[], didAdd: boolean): void {
  initialized = true;
  currentSlugs = next;
  currentSet = new Set(next);
  if (didAdd) {
    addPulseId += 1;
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Tryb prywatny z zablokowanym storage — stan zostaje w pamięci sesji
    }
  }

  emit();
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== 'undefined' && !windowListenersBound) {
    windowListenersBound = true;
    window.addEventListener('storage', syncFromExternalStorage);
    window.addEventListener('pageshow', syncFromExternalStorage);
  }

  return () => {
    listeners.delete(listener);
    if (
      typeof window !== 'undefined' &&
      windowListenersBound &&
      listeners.size === 0
    ) {
      windowListenersBound = false;
      window.removeEventListener('storage', syncFromExternalStorage);
      window.removeEventListener('pageshow', syncFromExternalStorage);
    }
  };
}

function getSlugsSnapshot(): readonly string[] {
  ensureInitialized();
  return currentSlugs;
}

function getServerSlugsSnapshot(): readonly string[] {
  return EMPTY_SLUGS;
}

function getCountSnapshot(): number {
  ensureInitialized();
  return currentSlugs.length;
}

function getPulseSnapshot(): number {
  return addPulseId;
}

export const notebookStore = {
  toggle(slug: string): void {
    ensureInitialized();
    const exists = currentSet.has(slug);
    const next = exists
      ? currentSlugs.filter((item) => item !== slug)
      : [...currentSlugs, slug];
    persist(next, !exists);
  },

  addMany(slugs: readonly string[]): void {
    ensureInitialized();
    if (slugs.length === 0) return;
    const toAdd = slugs.filter((slug) => !currentSet.has(slug));
    if (toAdd.length === 0) return;
    persist([...currentSlugs, ...toAdd], true);
  },

  remove(slug: string): void {
    ensureInitialized();
    if (!currentSet.has(slug)) return;
    persist(
      currentSlugs.filter((item) => item !== slug),
      false
    );
  },

  clear(): void {
    ensureInitialized();
    if (currentSlugs.length === 0) return;
    persist([], false);
  },
};

export function useNotebookSlugs(): readonly string[] {
  return useSyncExternalStore(
    subscribe,
    getSlugsSnapshot,
    getServerSlugsSnapshot
  );
}

export function useNotebookCount(): number {
  return useSyncExternalStore(subscribe, getCountSnapshot, () => 0);
}

export function useNotebookPulse(): number {
  return useSyncExternalStore(subscribe, getPulseSnapshot, () => 0);
}

export function useIsPostSaved(slug: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => {
      ensureInitialized();
      return currentSet.has(slug);
    },
    () => false
  );
}
