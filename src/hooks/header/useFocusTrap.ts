// src/hooks/header/useFocusTrap.ts
'use client';

import { useEffect } from 'react';

interface UseFocusTrapProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function useFocusTrap({
  isOpen,
  onClose,
  triggerRef,
  containerRef,
}: UseFocusTrapProps) {
  useEffect(() => {
    if (!isOpen) return;

    const container = containerRef.current;
    // Kopiujemy wartość refa do lokalnej zmiennej na starcie efektu
    const triggerElement = triggerRef.current;
    if (!container) return;

    // Zapamiętujemy aktualną pozycję przewinięcia strony
    const scrollY = window.scrollY;
    const previousBodyPosition = document.body.style.position;
    const previousBodyTop = document.body.style.top;
    const previousBodyWidth = document.body.style.width;
    const previousBodyOverflow = document.body.style.overflow;

    // Zamrożenie strony w tle
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';

    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusableElements = Array.from(
      container.querySelectorAll<HTMLElement>(focusableSelector)
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const focusTimer = setTimeout(() => {
      firstElement?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key !== 'Tab' || focusableElements.length === 0) return;

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);

      // Odblokowanie strony i powrót dokładnie w to samo miejsce
      document.body.style.position = previousBodyPosition;
      document.body.style.top = previousBodyTop;
      document.body.style.width = previousBodyWidth;
      document.body.style.overflow = previousBodyOverflow;
      window.scrollTo(0, scrollY);

      // Używamy skopiowanej zmiennej zamiast triggerRef.current
      triggerElement?.focus();
    };
  }, [isOpen, onClose, triggerRef, containerRef]);
}