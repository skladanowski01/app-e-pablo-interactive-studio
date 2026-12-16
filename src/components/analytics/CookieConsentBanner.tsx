// src/components/analytics/CookieConsentBanner.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { GoogleAnalytics } from '@next/third-parties/google';

const STORAGE_KEY = 'epablo_cookie_consent';
type ConsentState = 'loading' | 'unset' | 'accepted' | 'rejected';

interface CookieConsentBannerProps {
  readonly gaId?: string;
}

export function CookieConsentBanner({ gaId }: CookieConsentBannerProps) {
  const [consent, setConsent] = useState<ConsentState>('loading');

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'accepted' || saved === 'rejected') {
          setConsent(saved);
        } else {
          setConsent('unset');
        }
      } catch {
        setConsent('unset');
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignoruj błąd w trybie z zablokowanym localStorage
    }
    setConsent(choice);
  };

  const shouldLoadAnalytics =
    process.env.NODE_ENV === 'production' &&
    Boolean(gaId) &&
    consent === 'accepted';

  return (
    <>
      {shouldLoadAnalytics && gaId && <GoogleAnalytics gaId={gaId} />}

      {consent === 'unset' && (
        <aside
          role="region"
          aria-label="Informacja o plikach cookies"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-[#2effb5]/30 bg-zinc-950/95 p-5 shadow-2xl backdrop-blur-md sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-zinc-300">
              Używam plików cookies analitycznych (Google Analytics 4), żeby
              sprawdzać, które poradniki są najbardziej pomocne. Szczegóły
              znajdziesz w{' '}
              <Link
                href="/polityka-prywatnosci"
                className="text-[#2effb5] underline underline-offset-4 hover:text-[#5cffc4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5] rounded"
              >
                polityce prywatności
              </Link>
              .
            </p>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleChoice('rejected')}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold tracking-wide rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
              >
                Tylko niezbędne
              </button>

              <button
                type="button"
                onClick={() => handleChoice('accepted')}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold tracking-wide rounded-lg bg-[#2effb5] text-zinc-950 hover:bg-[#5cffc4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                Akceptuję
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
