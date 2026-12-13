'use client';

import { useEffect, useRef, useState, FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  websiteUrl: string;
  service: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const SERVICE_LABELS: Record<string, string> = {
  'strona-www': 'Nowa strona WWW (Next.js / Three.js / React)',
  'audyt-wcag': 'Audyt i dostosowanie do WCAG 2.2 AA',
  'seo-rzeszow': 'Lokalne SEO i Google Firma',
  'bezplatna-analiza': 'Bezpłatna analiza obecnej witryny',
  inne: 'Inny projekt lub konsultacje',
};

const INITIAL_STATE: FormState = {
  name: '',
  email: '',
  websiteUrl: '',
  service: 'strona-www',
  message: '',
  consent: false,
  honeypot: '',
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [serverError, setServerError] = useState<string>('');
  const [submittedEmail, setSubmittedEmail] = useState<string>('');
  const successRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (status === 'success' && successRef.current) {
      successRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [status]);


  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Podaj swoje imię lub nazwę firmy (minimum 2 znaki).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      nextErrors.email = 'Wpisz poprawny adres e-mail, abyśmy mogli odpisać.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 15) {
      nextErrors.message =
        'Opisz krótko swój projekt lub cel (minimum 15 znaków).';
    }

    if (!formData.consent) {
      nextErrors.consent = 'Wymagana jest zgoda na kontakt w sprawie wyceny.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedEmail(formData.email.trim());
    if (formData.honeypot) return;
    if (!validate()) return;

    setStatus('submitting');
    setServerError('');

    const topic = SERVICE_LABELS[formData.service] ?? formData.service;
    const trimmedWebsite = formData.websiteUrl.trim();
    const fullMessage = trimmedWebsite
      ? `Obecna strona WWW: ${trimmedWebsite}\n\n${formData.message.trim()}`
      : formData.message.trim();

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          topic,
          message: fullMessage,
          company_fax: formData.honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setServerError(
          data?.error ??
            'Wystąpił błąd serwera podczas wysyłania wiadomości. Napisz bezpośrednio na adres e-mail obok.'
        );
        setStatus('error');
        return;
      }

      setStatus('success');
      setFormData(INITIAL_STATE);
      setErrors({});
    } catch {
      setServerError(
        'Brak połączenia z serwerem pocztowym. Napisz bezpośrednio na adres e-mail obok.'
      );
      setStatus('error');
    }
  };

  const inputBaseClass =
    'w-full min-w-0 px-4 py-3 rounded-xl bg-zinc-950 border text-zinc-100 text-base sm:text-sm transition-colors placeholder:text-zinc-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400';

    if (status === 'success') {
    return (
      <div
        ref={successRef}
        role="status"
        aria-live="polite"
        className="py-12 text-center scroll-mt-32"
      >
        <CheckCircle2
          className="w-10 h-10 mx-auto mb-4 text-[#2effb5]"
          aria-hidden="true"
        />
        <h2 className="text-2xl font-bold text-zinc-100">
          Dziękuję! Wiadomość została wysłana.
        </h2>
        <p className="max-w-xl mx-auto mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
          Kopia potwierdzenia trafiła na adres{' '}
          <strong className="break-all text-zinc-100">{submittedEmail}</strong>.
          Wrócę z konkretną odpowiedzią lub wstępną wyceną w ciągu jednego dnia
          roboczego.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="px-5 py-2.5 mt-6 text-xs font-semibold tracking-wider uppercase transition-colors rounded-lg cursor-pointer bg-zinc-100 text-zinc-950 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]"
        >
          Wyślij kolejną wiadomość
        </button>
      </div>
    );
  }


  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formularz kontaktowy i darmowej wyceny"
      className="w-full max-w-full p-5 space-y-6 overflow-hidden border sm:p-8 md:p-10 rounded-2xl border-zinc-800 bg-zinc-900/40 backdrop-blur-md"
    >
      {/* Pole honeypot ukryte przed użytkownikami i czytnikami ekranu */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-fax">Zostaw to pole puste.</label>
        <input
          type="text"
          id="company-fax"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={formData.honeypot}
          onChange={(e) =>
            setFormData({ ...formData, honeypot: e.target.value })
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="contact-name"
            className="block mb-2 font-mono text-xs tracking-wider uppercase text-zinc-300"
          >
            Imię lub nazwa firmy{' '}
            <span className="text-emerald-400" aria-hidden="true">
              *
            </span>
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            placeholder="np. Jan lub Firma Sp. z o. o."
            className={`${inputBaseClass} ${
              errors.name
                ? 'border-red-500'
                : 'border-zinc-800 focus:border-emerald-400'
            }`}
          />
          {errors.name && (
            <p
              id="error-name"
              className="mt-1.5 text-xs text-red-400"
              role="alert"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="contact-email"
            className="block mb-2 font-mono text-xs tracking-wider uppercase text-zinc-300"
          >
            Adres e-mail{' '}
            <span className="text-emerald-400" aria-hidden="true">
              *
            </span>
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="jan@najlepszafirma.pl"
            className={`${inputBaseClass} ${
              errors.email
                ? 'border-red-500'
                : 'border-zinc-800 focus:border-emerald-400'
            }`}
          />
          {errors.email && (
            <p
              id="error-email"
              className="mt-1.5 text-xs text-red-400"
              role="alert"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="contact-service"
            className="block mb-2 font-mono text-xs tracking-wider uppercase text-zinc-300"
          >
            Zakres współpracy
          </label>
          <select
            id="contact-service"
            name="service"
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            className={`${inputBaseClass} border-zinc-800 focus:border-emerald-400`}
          >
            <option value="strona-www">
              Nowa strona WWW (Next.js / Three.js / React)
            </option>
            <option value="audyt-wcag">
              Audyt i dostosowanie do WCAG 2.2 AA
            </option>
            <option value="seo-rzeszow">Lokalne SEO i Google Firma</option>
            <option value="bezplatna-analiza">
              Bezpłatna analiza obecnej witryny
            </option>
            <option value="inne">Inny projekt lub konsultacje</option>
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="contact-website"
            className="block mb-2 font-mono text-xs tracking-wider uppercase text-zinc-300"
          >
            Adres obecnej strony (opcjonalnie)
          </label>
          <input
            type="url"
            id="contact-website"
            name="websiteUrl"
            autoComplete="url"
            value={formData.websiteUrl}
            onChange={(e) =>
              setFormData({ ...formData, websiteUrl: e.target.value })
            }
            placeholder="https://najlepszafirma.pl"
            className={`${inputBaseClass} border-zinc-800 focus:border-emerald-400`}
          />
        </div>
      </div>

      <div className="min-w-0">
        <label
          htmlFor="contact-message"
          className="block mb-2 font-mono text-xs tracking-wider uppercase text-zinc-300"
        >
          Opisz pomysł na projekt lub zadaj pytanie{' '}
          <span className="text-emerald-400" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          name="message"
          id="contact-message"
          rows={5}
          required
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          placeholder="Napisz krótko czym zajmuje się Twoja firma i jakiego efektu oczekujesz."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={`${inputBaseClass} resize-none ${
            errors.message
              ? 'border-red-500'
              : 'border-zinc-800 focus:border-emerald-400'
          }`}
        />
        {errors.message && (
          <p
            id="error-message"
            className="mt-1.5 text-xs text-red-400"
            role="alert"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="contact-consent"
            name="consent"
            required
            checked={formData.consent}
            onChange={(e) =>
              setFormData({ ...formData, consent: e.target.checked })
            }
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'error-consent' : undefined}
            className="w-4 h-4 mt-1 border rounded shrink-0 border-zinc-700 bg-zinc-950 text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          />
          <label
            htmlFor="contact-consent"
            className="text-xs leading-relaxed text-zinc-400"
          >
            Wyrażam zgodę na przetwarzanie podanych danych osobowych w celu
            przygotowania odpowiedzi i bezpłatnej wyceny.{' '}
            <span className="text-emerald-400" aria-hidden="true">
              *
            </span>
          </label>
        </div>
        {errors.consent && (
          <p
            id="error-consent"
            className="mt-1.5 text-xs text-red-400"
            role="alert"
          >
            {errors.consent}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-center gap-2 p-3 text-xs text-red-300 border rounded-lg border-red-500/40 bg-red-950/30"
        >
          <AlertCircle
            className="w-4 h-4 text-red-400 shrink-0"
            aria-hidden="true"
          />
          <span>{serverError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center w-full gap-2 px-6 py-4 text-sm font-semibold tracking-wide transition-all rounded-xl cursor-pointer bg-zinc-100 text-zinc-950 hover:bg-emerald-400 hover:text-black disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 active:scale-[0.99]"
      >
        <span>
          {status === 'submitting'
            ? 'Wysyłanie wiadomości...'
            : 'Wyślij zapytanie o wycenę'}
        </span>
        {status === 'submitting' ? (
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="w-4 h-4" aria-hidden="true" />
        )}
      </button>
    </form>
  );
}
