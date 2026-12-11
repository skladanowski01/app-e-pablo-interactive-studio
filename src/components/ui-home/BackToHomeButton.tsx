// src/components/ui-home/BackToHomeButton.tsx
'use client';

import { useSyncExternalStore } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  LAST_HOME_SECTION_KEY,
  ProgressBorderLink,
} from '@/components/ui-home/ProgressBorderLink';

function subscribeToLastHomeSection(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);

  return () => {
    window.removeEventListener('storage', onStoreChange);
  };
}

function getLastHomeSectionSnapshot() {
  return window.sessionStorage.getItem(LAST_HOME_SECTION_KEY);
}

interface BackToHomeButtonProps {
  /** Default home section for direct visits to a subpage. */
  readonly fallbackHash?: string;
  readonly label?: string;
}

export function BackToHomeButton({
  fallbackHash = '',
  label = 'Wróć na stronę główną',
}: BackToHomeButtonProps) {
  const savedSection = useSyncExternalStore(
    subscribeToLastHomeSection,
    getLastHomeSectionSnapshot,
    () => null,
  );

  const defaultHref = fallbackHash
    ? `/#${fallbackHash.replace(/^#/, '')}`
    : '/';
  const targetHref = savedSection
    ? `/#${savedSection.replace(/^#/, '')}`
    : defaultHref;

  return (
    <ProgressBorderLink
      href={targetHref}
      borderRadiusPx={8}
      strokeColorClass="stroke-[#2effb5]"
      className="md-label-lg inline-flex items-center gap-2 min-h-[var(--md-sys-target-min,44px)] px-4 py-2 transition-colors border rounded-lg border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface,#09090b)]"
    >
      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </ProgressBorderLink>
  );
}