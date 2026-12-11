// src/components/blog/SavePostHeartButton.tsx
'use client';

import type React from 'react';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { notebookStore, useIsPostSaved } from '@/lib/blog/notebookStore';
import { launchFlyingHeart } from '@/lib/blog/flyHeartAnimation';

export interface SavePostHeartButtonProps {
  readonly slug: string;
  readonly title: string;
  readonly showLabel?: boolean;
}

export function SavePostHeartButton({
  slug,
  title,
  showLabel = false,
}: SavePostHeartButtonProps) {
  const isSaved = useIsPostSaved(slug);
  const [isFlying, setIsFlying] = useState<boolean>(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isFlying) return;

    if (isSaved) {
      notebookStore.toggle(slug);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    setIsFlying(true);

    launchFlyingHeart(rect, () => {
      notebookStore.toggle(slug);
      setIsFlying(false);
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? `Usuń „${title}” z notatnika`
          : `Dodaj „${title}” do notatnika`
      }
      title={isSaved ? 'Zapisano w notatniku' : 'Zapisz do notatnika'}
      className={`inline-flex items-center justify-center gap-2 min-h-[var(--md-sys-target-min,44px)] rounded-full border md-label-sm font-medium transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] ${
        showLabel
          ? 'min-w-[12rem] px-4 py-2'
          : 'w-[var(--md-sys-target-min,44px)] h-[var(--md-sys-target-min,44px)]'
      } ${
        isSaved
          ? 'border-[#2effb5]/55 bg-[var(--md-sys-color-primary-container,#0c2b21)] text-[var(--md-sys-color-on-primary-container,#c7ffeb)]'
          : 'border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)]'
      }`}
    >
      <Heart
        className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
          isSaved
            ? 'fill-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-primary,#2effb5)] scale-110'
            : ''
        }`}
        aria-hidden="true"
      />

      {showLabel && (
        <span className="relative inline-grid h-5 overflow-hidden place-items-center">
          <span
            aria-hidden={isSaved}
            className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-300 ease-out ${
              isSaved
                ? '-translate-y-full opacity-0'
                : 'translate-y-0 opacity-100'
            }`}
          >
            Zapisz do notatnika
          </span>
          <span
            aria-hidden={!isSaved}
            className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-300 ease-out ${
              isSaved
                ? 'translate-y-0 opacity-100'
                : 'translate-y-full opacity-0'
            }`}
          >
            W notatniku
          </span>
        </span>
      )}
    </button>
  );
}

export default SavePostHeartButton;
