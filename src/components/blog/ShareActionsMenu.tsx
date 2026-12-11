// src/components/blog/ShareActionsMenu.tsx
'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Code2,
  Copy,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';
import {
  buildSmsHref,
  buildWhatsAppHref,
  copyToClipboard,
  type SharePayload,
} from '@/lib/blog/shareUtils';

interface ShareActionsMenuProps {
  readonly payload: SharePayload;
  readonly buttonLabel?: string;
  readonly sheetTitle?: string;
  readonly align?: 'left' | 'right';
  readonly size?: 'default' | 'sm';
  readonly accent?: 'emerald' | 'blue';
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function MessengerIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M12 3a9 9 0 0 0-9 8.7c0 2.5 1.1 4.8 2.9 6.4V21l2.8-1.5c1 .3 2.1.5 3.3.5a9 9 0 0 0 9-8.7A9 9 0 0 0 12 3z" />
      <path d="m8 13.5 3-3.2 2.2 2.2 2.8-3" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 shrink-0"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ShareActionsMenu({
  payload,
  buttonLabel = 'Udostępnij',
  sheetTitle = 'Udostępnij lub wklej u siebie',
  align = 'left',
  size = 'default',
  accent = 'emerald',
}: ShareActionsMenuProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<'link' | 'html' | null>(null);

  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen]);

  const notify = (message: string, type: 'link' | 'html' | null = null) => {
    setFeedback(message);
    setCopiedType(type);
    window.setTimeout(() => {
      setFeedback(null);
      setCopiedType(null);
    }, 2800);
  };

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(payload.url);
    notify(
      ok ? 'Skopiowano link.' : 'Nie udało się skopiować linku.',
      ok ? 'link' : null
    );
  };

  const handleCopyBlogHtml = async () => {
    const ok = await copyToClipboard(payload.htmlEmbed);
    notify(
      ok ? 'Skopiowano kod HTML na bloga.' : 'Nie udało się skopiować kodu.',
      ok ? 'html' : null
    );
  };

  const handleAppShare = async (platform: 'messenger' | 'instagram') => {
    const isMobile =
      typeof navigator !== 'undefined' &&
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile && typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: payload.title,
          text: payload.text,
          url: payload.url,
        });
        setIsOpen(false);
        return;
      } catch {
        // Fallback do kopiowania
      }
    }

    const ok = await copyToClipboard(`${payload.text} ${payload.url}`.trim());
    const targetUrl =
      platform === 'messenger'
        ? 'https://www.messenger.com/'
        : 'https://www.instagram.com/';

    notify(
      ok
        ? platform === 'messenger'
          ? 'Link skopiowany — wklej w Messengerze.'
          : 'Link skopiowany — wklej na Instagramie.'
        : 'Otwieram aplikację...'
    );
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: payload.title,
          text: payload.text,
          url: payload.url,
        });
        setIsOpen(false);
        return;
      } catch {
        return;
      }
    }
    await handleCopyLink();
  };

  const isSmall = size === 'sm';
  const isBlue = accent === 'blue';

  const triggerSizeClass = isSmall
    ? 'h-8 px-2.5 gap-1.5 text-[11px] font-mono uppercase tracking-wider rounded-lg'
    : 'min-h-[var(--md-sys-target-min,44px)] min-w-[8.75rem] px-4 py-2 gap-2 md-label-sm rounded-full';

  const triggerColorClass = isBlue
    ? isOpen
      ? 'border-[#2e8bff] bg-[#2e8bff] text-zinc-950 font-semibold focus-visible:ring-[#2e8bff]'
      : 'border-[#2e8bff]/45 bg-[#2e8bff]/15 text-[#7ab8ff] hover:border-[#2e8bff] hover:bg-[#2e8bff] hover:text-zinc-950 focus-visible:ring-[#2e8bff]'
    : isOpen
      ? 'border-[var(--md-sys-color-primary,#2effb5)] bg-[var(--md-sys-color-primary-container,#0c2b21)] text-[var(--md-sys-color-on-primary-container,#c7ffeb)] focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]'
      : 'border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]';

  const optionBtnClass = isBlue
    ? 'flex items-center justify-start gap-2.5 min-h-[var(--md-sys-target-comfortable,48px)] px-3.5 py-2.5 rounded-xl border md-label-sm font-medium transition-colors cursor-pointer border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[#2e8bff] hover:text-[#7ab8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e8bff]'
    : 'flex items-center justify-start gap-2.5 min-h-[var(--md-sys-target-comfortable,48px)] px-3.5 py-2.5 rounded-xl border md-label-sm font-medium transition-colors cursor-pointer border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]';

  return (
    <div ref={wrapperRef} className="relative inline-block shrink-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex items-center justify-center border font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${triggerSizeClass} ${triggerColorClass}`}
      >
        <Share2
          className={isSmall ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'}
          aria-hidden="true"
        />
        <span className="whitespace-nowrap">
          {copiedType ? 'Skopiowano' : buttonLabel}
        </span>
        <ChevronDown
          className={`w-3 h-3 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-xs sm:hidden"
          />

          <div
            id={panelId}
            role="region"
            aria-label={sheetTitle}
            className={`fixed inset-x-0 bottom-0 z-[70] p-5 pb-7 border-t rounded-t-3xl shadow-2xl bg-[var(--md-sys-color-surface-container,#121716)] ${
              isBlue
                ? 'border-[#2e8bff]/50'
                : 'border-[var(--md-sys-color-outline,#5d6663)]'
            } sm:absolute sm:inset-x-auto sm:bottom-auto sm:top-full sm:mt-2 sm:w-80 sm:p-4 sm:rounded-2xl sm:border ${
              align === 'right' ? 'sm:right-0' : 'sm:left-0'
            }`}
          >
            <div
              aria-hidden="true"
              className="w-10 h-1 mx-auto mb-4 rounded-full bg-[var(--md-sys-color-outline,#5d6663)]/60 sm:hidden"
            />

            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
              <span
                className={`font-mono uppercase md-label-sm ${
                  isBlue
                    ? 'text-[#7ab8ff]'
                    : 'text-[var(--md-sys-color-primary,#2effb5)]'
                }`}
              >
                {sheetTitle}
              </span>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Zamknij opcje udostępniania"
                className="flex items-center justify-center min-w-[var(--md-sys-target-min,44px)] min-h-[var(--md-sys-target-min,44px)] -mr-2 rounded-full text-[var(--md-sys-color-on-surface-muted,#9ca3af)] hover:text-[var(--md-sys-color-on-surface,#f1f3f2)] cursor-pointer sm:min-w-8 sm:min-h-8 sm:mr-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={buildWhatsAppHref(payload)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className={optionBtnClass}
              >
                <WhatsAppIcon />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => handleAppShare('messenger')}
                className={optionBtnClass}
              >
                <MessengerIcon />
                <span>Messenger</span>
              </button>

              <button
                type="button"
                onClick={() => handleAppShare('instagram')}
                className={optionBtnClass}
              >
                <InstagramIcon />
                <span>Instagram</span>
              </button>

              <a
                href={buildSmsHref(payload)}
                onClick={() => setIsOpen(false)}
                className={optionBtnClass}
              >
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>SMS</span>
              </a>

              <button
                type="button"
                onClick={handleCopyBlogHtml}
                className={optionBtnClass}
              >
                {copiedType === 'html' ? (
                  <Check
                    className={`w-4 h-4 shrink-0 ${
                      isBlue
                        ? 'text-[#2e8bff]'
                        : 'text-[var(--md-sys-color-primary,#2effb5)]'
                    }`}
                    aria-hidden="true"
                  />
                ) : (
                  <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>Na bloga</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className={optionBtnClass}
              >
                {copiedType === 'link' ? (
                  <Check
                    className={`w-4 h-4 shrink-0 ${
                      isBlue
                        ? 'text-[#2e8bff]'
                        : 'text-[var(--md-sys-color-primary,#2effb5)]'
                    }`}
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{copiedType === 'link' ? 'Skopiowano' : 'Kopiuj link'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleNativeShare}
              className={`flex items-center justify-center w-full gap-2 min-h-[var(--md-sys-target-min,44px)] mt-2.5 px-3 py-2 font-mono uppercase md-label-sm rounded-xl cursor-pointer text-[var(--md-sys-color-on-surface-muted,#9ca3af)] transition-colors ${
                isBlue
                  ? 'hover:text-[#7ab8ff]'
                  : 'hover:text-[var(--md-sys-color-primary,#2effb5)]'
              }`}
            >
              <span>Więcej aplikacji w telefonie</span>
            </button>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={`pt-2 mt-2 text-center font-mono border-t md-label-sm border-[var(--md-sys-color-outline-variant,#232a28)] ${
                  isBlue
                    ? 'text-[#7ab8ff]'
                    : 'text-[var(--md-sys-color-primary,#2effb5)]'
                }`}
              >
                {feedback}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
