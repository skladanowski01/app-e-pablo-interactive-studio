// src/components/blog/SavedPostsDrawer.tsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BookmarkCheck,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Link2,
  Loader2,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import {
  notebookStore,
  useNotebookCount,
  useNotebookSlugs,
} from '@/lib/blog/notebookStore';
import {
  buildNotebookEmailPayload,
  buildNotebookSharePayload,
  copyToClipboard,
  type BlogPostPreview,
} from '@/lib/blog/shareUtils';
import { ShareActionsMenu } from '@/components/blog/ShareActionsMenu';

interface SavedPostsDrawerProps {
  readonly allPosts: readonly BlogPostPreview[];
}

function DrawerPanel({
  allPosts,
  onClose,
}: {
  readonly allPosts: readonly BlogPostPreview[];
  readonly onClose: () => void;
}) {
  const savedSlugs = useNotebookSlugs();
  const [recipientEmail, setRecipientEmail] = useState<string>('');
  const [customNote, setCustomNote] = useState<string>('');
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [copiedPackLink, setCopiedPackLink] = useState<boolean>(false);

  const [sendingEmail, setSendingEmail] = useState<boolean>(false);
  const [emailStatus, setEmailStatus] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);

  const savedPosts = useMemo(() => {
    const bySlug = new Map(allPosts.map((post) => [post.slug, post]));
    return savedSlugs
      .map((slug) => bySlug.get(slug))
      .filter((post): post is BlogPostPreview => post !== undefined);
  }, [allPosts, savedSlugs]);

  const notebookSharePayload = useMemo(
    () => buildNotebookSharePayload(savedPosts, customNote),
    [savedPosts, customNote]
  );

  const { mailtoHref, body } = useMemo(
    () =>
      buildNotebookEmailPayload(
        savedPosts,
        recipientEmail,
        customNote,
        notebookSharePayload.url
      ),
    [savedPosts, recipientEmail, customNote, notebookSharePayload.url]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (emailStatus && successRef.current) {
      successRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [emailStatus]);

  const handleCopyText = async () => {
    const ok = await copyToClipboard(body);
    if (ok) {
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2000);
    }
  };

  const handleCopyPackLink = async () => {
    const ok = await copyToClipboard(notebookSharePayload.url);
    if (ok) {
      setCopiedPackLink(true);
      window.setTimeout(() => setCopiedPackLink(false), 2200);
    }
  };

  const handleSendNotebookEmail = async () => {
    if (sendingEmail || savedPosts.length === 0) return;

    setSendingEmail(true);
    setEmailStatus(null);
    setEmailError(null);

    const trimmedEmail = recipientEmail.trim();

    try {
      const response = await fetch('/api/blog-notebook.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientEmail: trimmedEmail,
          note: customNote.trim(),
          packUrl: notebookSharePayload.url,
          posts: savedPosts.map((post) => ({
            slug: post.slug,
            title: post.title,
            category: post.category,
            readTime: post.readTime,
            url: `${window.location.origin}/blog/${post.slug}`,
          })),
        }),
      });

      // Na lokalnym npm run dev nie ma PHP (404) — przełączamy się na mailto:
      if (response.status === 404) {
        window.location.href = mailtoHref;
        return;
      }

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (response.ok && data?.ok) {
        setSubmittedEmail(trimmedEmail);
        setEmailStatus(data.message ?? 'Paczka została wysłana na e-mail.');
        setRecipientEmail('');
        return;
      }

      setEmailError(
        data?.error ?? 'Nie udało się wysłać wiadomości. Spróbuj ponownie.'
      );
    } catch {
      window.location.href = mailtoHref;
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Twój notatnik zapisanych poradników"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-full h-full max-w-md p-5 overflow-y-auto border-l bg-[var(--md-sys-color-surface,#09090b)] border-[var(--md-sys-color-outline-variant,#232a28)] text-[var(--md-sys-color-on-surface,#f1f3f2)]"
      >
        <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
          <div>
            <span className="block font-mono text-[10px] tracking-wider uppercase text-[var(--md-sys-color-primary,#2effb5)]">
              Zapisane lokalnie (bez logowania)
            </span>
            <h2 className="mt-0.5 text-lg font-bold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
              Twój notatnik ({savedPosts.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij notatnik"
            className="flex items-center justify-center min-w-[var(--md-sys-target-min,44px)] min-h-[var(--md-sys-target-min,44px)] transition-colors border rounded-full cursor-pointer border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {savedPosts.length === 0 ? (
          <div className="p-6 mt-5 text-center border border-dashed rounded-2xl border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)]/50">
            <p className="mx-auto md-body-md">
              Nie masz jeszcze zapisanych poradników. Kliknij serduszko przy
              wybranym artykule, aby dodać go do notatnika i wygenerować link do
              własnej paczki.
            </p>
          </div>
        ) : (
          <>
            {/* Minimalistyczny, niebieski pasek linku do paczki */}
            <div className="p-3 mt-4 space-y-2 border rounded-xl border-[#2e8bff]/40 bg-[#2e8bff]/[0.06]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7ab8ff]">
                  <Link2
                    className="w-3.5 h-3.5 text-[#2e8bff] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Link paczki ({savedPosts.length})</span>
                </span>

                <ShareActionsMenu
                  payload={notebookSharePayload}
                  buttonLabel="Udostępnij"
                  sheetTitle={`Wyślij paczkę (${savedPosts.length})`}
                  align="right"
                  size="sm"
                  accent="blue"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  readOnly
                  aria-label="Unikalny link do tej paczki notatnika"
                  value={notebookSharePayload.url}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full h-8 px-2.5 font-mono text-[11px] border rounded-lg bg-[#09090b] border-[#2e8bff]/35 text-[#7ab8ff] selection:bg-[#2e8bff] selection:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e8bff]"
                />
                <button
                  type="button"
                  onClick={handleCopyPackLink}
                  aria-label="Skopiuj link do paczki"
                  className="inline-flex items-center justify-center gap-1 h-8 px-2.5 rounded-lg border border-[#2e8bff]/50 bg-[#2e8bff]/15 text-[#7ab8ff] hover:bg-[#2e8bff] hover:text-zinc-950 font-mono text-[11px] font-semibold uppercase cursor-pointer shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e8bff]"
                >
                  {copiedPackLink ? (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{copiedPackLink ? 'OK' : 'Kopiuj'}</span>
                </button>
              </div>
            </div>

            {/* Lista artykułów */}
            <div className="flex items-center justify-between mt-4 mb-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                Artykuły w paczce
              </span>
              <button
                type="button"
                onClick={() => notebookStore.clear()}
                className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[11px] text-[var(--md-sys-color-on-surface-muted,#9ca3af)] hover:text-rose-400 rounded-md cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
              >
                <Trash2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Wyczyść</span>
              </button>
            </div>

            <ul className="space-y-2">
              {savedPosts.map((post) => (
                <li
                  key={post.slug}
                  className="p-3 border rounded-xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--md-sys-color-primary,#2effb5)]">
                        {post.category}
                      </span>
                      <h3 className="mt-0.5 text-sm font-semibold leading-snug text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                        <Link
                          href={`/blog/${post.slug}`}
                          onClick={onClose}
                          className="transition-colors rounded hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                        >
                          {post.title}
                        </Link>
                      </h3>
                    </div>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <Link
                        href={`/blog/${post.slug}`}
                        onClick={onClose}
                        aria-label={`Otwórz wpis „${post.title}”`}
                        title="Otwórz wpis"
                        className="flex items-center justify-center w-8 h-8 text-[var(--md-sys-color-primary,#2effb5)] hover:bg-[var(--md-sys-color-surface,#09090b)] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                      >
                        <ExternalLink
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() => notebookStore.remove(post.slug)}
                        aria-label={`Usuń „${post.title}” z notatnika`}
                        title="Usuń z notatnika"
                        className="flex items-center justify-center w-8 h-8 text-[var(--md-sys-color-on-surface-muted,#9ca3af)] hover:text-rose-400 hover:bg-[var(--md-sys-color-surface,#09090b)] rounded-lg cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Notatka i wysyłka na e-mail */}
            {emailStatus ? (
              <div
                ref={successRef}
                role="status"
                aria-live="polite"
                className="px-4 py-8 mt-4 text-center"
              >
                <CheckCircle2
                  className="w-10 h-10 mx-auto mb-3 text-[#2effb5]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-zinc-100">
                  Dziękuję! Paczka została wysłana.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {submittedEmail ? (
                    <>
                      Zestaw wybranych poradników trafił na adres{' '}
                      <strong className="break-all text-zinc-100">
                        {submittedEmail}
                      </strong>
                      .
                    </>
                  ) : (
                    emailStatus
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setEmailStatus(null)}
                  className="px-4 py-2 mt-5 text-xs font-semibold tracking-wider uppercase transition-colors rounded-lg cursor-pointer bg-zinc-100 text-zinc-950 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
                >
                  Wyślij na inny adres
                </button>
              </div>
            ) : (
              <div className="p-3.5 mt-4 space-y-2.5 border rounded-xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container-low,#0c100f)]">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-[var(--md-sys-color-primary,#2effb5)]">
                  Notatka i wysyłka e-mail
                </h3>

                <div>
                  <label
                    htmlFor="notebook-note"
                    className="block mb-1 text-[11px] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]"
                  >
                    Notatka (dopisze się do linku paczki i maila)
                  </label>
                  <textarea
                    id="notebook-note"
                    rows={2}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="np. Przeczytaj przed startem strony..."
                    className="w-full px-3 py-1.5 text-xs border rounded-lg bg-[var(--md-sys-color-surface,#09090b)] border-[var(--md-sys-color-outline,#5d6663)] text-[var(--md-sys-color-on-surface,#f1f3f2)] placeholder:text-[var(--md-sys-color-on-surface-muted,#9ca3af)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="notebook-email"
                    className="block mb-1 text-[11px] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]"
                  >
                    E-mail odbiorcy (opcjonalnie)
                  </label>
                  <input
                    id="notebook-email"
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="np. kontakt@twoja-firma.pl"
                    className="w-full h-9 px-3 text-xs border rounded-lg bg-[var(--md-sys-color-surface,#09090b)] border-[var(--md-sys-color-outline,#5d6663)] text-[var(--md-sys-color-on-surface,#f1f3f2)] placeholder:text-[var(--md-sys-color-on-surface-muted,#9ca3af)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    disabled={sendingEmail}
                    onClick={handleSendNotebookEmail}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold transition-colors rounded-lg cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed bg-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-on-primary,#041f16)] hover:bg-[var(--md-sys-color-primary-hover,#5cffc4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                  >
                    {sendingEmail ? (
                      <Loader2
                        className="w-3.5 h-3.5 animate-spin shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {sendingEmail ? 'Wysyłanie...' : 'Wyślij e-mail'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium border rounded-lg cursor-pointer border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                  >
                    {copiedText ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Skopiowano</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Kopiuj listę</span>
                      </>
                    )}
                  </button>
                </div>

                {emailError && (
                  <p
                    role="alert"
                    className="pt-1 font-mono text-[11px] text-rose-400"
                  >
                    {emailError}
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );
}

export function SavedPostsDrawer({ allPosts }: SavedPostsDrawerProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const count = useNotebookCount();

  return (
    <>
      <button
        type="button"
        data-notebook-target="true"
        onClick={() => setIsOpen(true)}
        aria-label={`Otwórz notatnik ulubionych poradników (${count})`}
        className="inline-flex items-center justify-center gap-2 min-h-[var(--md-sys-target-min,44px)] min-w-[8.75rem] px-4 py-2 font-mono uppercase md-label-sm transition-colors duration-200 border rounded-full cursor-pointer border-[#2effb5]/45 bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-primary,#2effb5)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:bg-[var(--md-sys-color-surface-container-high,#1a2220)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
      >
        <BookmarkCheck
          className="w-4 h-4 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
          aria-hidden="true"
        />
        <span className="tabular-nums whitespace-nowrap">
          Notatnik ({count})
        </span>
      </button>

      {isOpen && (
        <DrawerPanel allPosts={allPosts} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
