// src/components/brief/BriefFrom.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import {
  BRIEF_FEATURES,
  BRIEF_GOALS,
  BRIEF_STYLES,
} from '@/data/brief/briefOptions';

interface BriefFormData {
  clientName: string;
  clientEmail: string;
  companyAbout: string;
  selectedGoals: string[];
  selectedFeatures: string[];
  preferredStyle: string;
  inspirations: string;
  hasDomainAndHosting: string;
  budgetAndDeadline: string;
  honeypot: string;
}

const INITIAL_FORM_DATA: BriefFormData = {
  clientName: '',
  clientEmail: '',
  companyAbout: '',
  selectedGoals: [],
  selectedFeatures: [],
  preferredStyle: '',
  inspirations: '',
  hasDomainAndHosting: '',
  budgetAndDeadline: '',
  honeypot: '',
};

export function BriefForm() {
  const [formData, setFormData] = useState<BriefFormData>(INITIAL_FORM_DATA);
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

  const handleFieldChange = (
    field: keyof BriefFormData,
    value: string
  ): void => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleToggleOption = (
    field: 'selectedGoals' | 'selectedFeatures',
    option: string
  ): void => {
    setFormData((prev) => {
      const currentList = prev[field];
      const isAlreadySelected = currentList.includes(option);

      return {
        ...prev,
        [field]: isAlreadySelected
          ? currentList.filter((item) => item !== option)
          : [...currentList, option],
      };
    });
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    if (formData.honeypot) return;

    setStatus('submitting');
    setServerError('');

    const goalParts: string[] = [];
    if (formData.companyAbout.trim()) {
      goalParts.push(`O firmie:\n${formData.companyAbout.trim()}`);
    }
    if (formData.selectedGoals.length > 0) {
      goalParts.push(`Cele strony:\n- ${formData.selectedGoals.join('\n- ')}`);
    }

    const noteParts: string[] = [];
    if (formData.preferredStyle.trim()) {
      noteParts.push(`Preferowany styl: ${formData.preferredStyle.trim()}`);
    }
    if (formData.inspirations.trim()) {
      noteParts.push(`Inspiracje: ${formData.inspirations.trim()}`);
    }
    if (formData.hasDomainAndHosting.trim()) {
      noteParts.push(
        `Domena i hosting: ${formData.hasDomainAndHosting.trim()}`
      );
    }

    const goalText = goalParts.join('\n\n');
    const notesText =
      noteParts.length > 0
        ? noteParts.join('\n')
        : goalText === '' && formData.selectedFeatures.length === 0
          ? 'Użytkownik zostawił pytania szczegółowe do omówienia na rozmowie.'
          : '';

    try {
      const response = await fetch('/api/brief.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: formData.clientName.trim(),
          email: formData.clientEmail.trim(),
          projectType: 'Strona WWW (Brief online)',
          deadline: formData.budgetAndDeadline.trim(),
          features: formData.selectedFeatures,
          goal: goalText,
          notes: notesText,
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
            'Nie udało się wysłać briefu. Spróbuj ponownie za chwilę.'
        );
        setStatus('error');
        return;
      }

      setSubmittedEmail(formData.clientEmail.trim());
      setFormData(INITIAL_FORM_DATA);
      setStatus('success');
    } catch {
      setServerError(
        'Brak połączenia z serwerem. Spróbuj ponownie za chwilę.'
      );
      setStatus('error');
    }
  };

  const inputClass =
    'w-full min-w-0 px-4 py-3 text-base sm:text-sm border rounded-lg bg-zinc-950/80 border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5]';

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
          Dziękuję! Twój brief został wysłany.
        </h2>
        <p className="max-w-xl mx-auto mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
          Kopia podsumowania trafiła na adres{' '}
          <strong className="break-all text-zinc-100">{submittedEmail}</strong>.
          Zapoznam się z Twoimi odpowiedziami i wrócę z prostą propozycją
          kolejnych kroków.
        </p>
      </div>
    );
  }


  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-full space-y-10 divide-y divide-zinc-800/80"
    >
      {/* Pole honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="brief-company-fax">Zostaw to pole puste.</label>
        <input
          id="brief-company-fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.honeypot}
          onChange={(e) => handleFieldChange('honeypot', e.target.value)}
        />
      </div>

      {/* 1. Kontakt zwrotny (jedyne wymagane pola) */}
      <fieldset className="space-y-5">
        <legend className="text-lg font-bold text-zinc-100">
          1. Dane do kontaktu zwrotnego
        </legend>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="brief-name"
              className="block mb-2 text-sm font-medium text-zinc-200"
            >
              Twoje imię <span className="text-[#2effb5]">*</span>
            </label>
            <input
              id="brief-name"
              type="text"
              required
              autoComplete="given-name"
              value={formData.clientName}
              onChange={(e) => handleFieldChange('clientName', e.target.value)}
              placeholder="Np. Anna"
              className={inputClass}
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="brief-email"
              className="block mb-2 text-sm font-medium text-zinc-200"
            >
              Adres e-mail <span className="text-[#2effb5]">*</span>
            </label>
            <input
              id="brief-email"
              type="email"
              required
              autoComplete="email"
              value={formData.clientEmail}
              onChange={(e) => handleFieldChange('clientEmail', e.target.value)}
              placeholder="anna@twojafirma.pl"
              className={inputClass}
            />
          </div>
        </div>
      </fieldset>

      {/* 2. O firmie (opcjonalne) */}
      <fieldset className="pt-8 space-y-4">
        <legend className="text-lg font-bold text-zinc-100">
          2. Czym zajmuje się Twoja firma?{' '}
          <span className="text-xs font-normal text-zinc-400">
            (opcjonalnie)
          </span>
        </legend>

        <div>
          <label htmlFor="brief-about" className="sr-only">
            Opisz krótko swoją firmę
          </label>
          <textarea
            id="brief-about"
            rows={3}
            value={formData.companyAbout}
            onChange={(e) => handleFieldChange('companyAbout', e.target.value)}
            placeholder="Napisz 2–3 zdania własnymi słowami — tak, jakbyś tłumaczył to nowemu klientowi..."
            className={inputClass}
          />
        </div>
      </fieldset>

      {/* 3. Główny cel strony (opcjonalne checkboxy) */}
      <fieldset className="pt-8 space-y-4">
        <legend className="text-lg font-bold text-zinc-100">
          3. Co ma robić nowa strona?{' '}
          <span className="text-xs font-normal text-zinc-400">
            (opcjonalnie)
          </span>
        </legend>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BRIEF_GOALS.map((goal) => {
            const isChecked = formData.selectedGoals.includes(goal);
            return (
              <label
                key={goal}
                className={`flex items-start gap-3 p-3.5 text-sm border rounded-xl cursor-pointer transition-colors ${
                  isChecked
                    ? 'border-[#2effb5]/70 bg-[#2effb5]/10 text-zinc-100'
                    : 'border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleToggleOption('selectedGoals', goal)}
                  className="mt-1 shrink-0 accent-[#2effb5] focus-visible:ring-2 focus-visible:ring-[#2effb5]"
                />
                <span>{goal}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* 4. Potrzebne funkcje (opcjonalne checkboxy) */}
      <fieldset className="pt-8 space-y-4">
        <legend className="text-lg font-bold text-zinc-100">
          4. Jakie funkcje mogą się przydać?{' '}
          <span className="text-xs font-normal text-zinc-400">
            (opcjonalnie)
          </span>
        </legend>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BRIEF_FEATURES.map((feature) => {
            const isChecked = formData.selectedFeatures.includes(feature);
            return (
              <label
                key={feature}
                className={`flex items-start gap-3 p-3.5 text-sm border rounded-xl cursor-pointer transition-colors ${
                  isChecked
                    ? 'border-[#2effb5]/70 bg-[#2effb5]/10 text-zinc-100'
                    : 'border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() =>
                    handleToggleOption('selectedFeatures', feature)
                  }
                  className="mt-1 shrink-0 accent-[#2effb5] focus-visible:ring-2 focus-visible:ring-[#2effb5]"
                />
                <span>{feature}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* 5. Styl wizualny (opcjonalne radio) */}
      <fieldset className="pt-8 space-y-4">
        <legend className="text-lg font-bold text-zinc-100">
          5. Jaki styl strony jest Ci najbliższy?{' '}
          <span className="text-xs font-normal text-zinc-400">
            (opcjonalnie)
          </span>
        </legend>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BRIEF_STYLES.map((styleOption) => {
            const isSelected = formData.preferredStyle === styleOption;
            return (
              <label
                key={styleOption}
                className={`flex items-start gap-3 p-3.5 text-sm border rounded-xl cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-[#2effb5]/70 bg-[#2effb5]/10 text-zinc-100'
                    : 'border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <input
                  type="radio"
                  name="preferredStyle"
                  value={styleOption}
                  checked={isSelected}
                  onChange={(e) =>
                    handleFieldChange('preferredStyle', e.target.value)
                  }
                  className="mt-1 shrink-0 accent-[#2effb5] focus-visible:ring-2 focus-visible:ring-[#2effb5]"
                />
                <span>{styleOption}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* 6. Inspiracje, domena i termin (opcjonalne) */}
      <fieldset className="pt-8 space-y-5">
        <legend className="text-lg font-bold text-zinc-100">
          6. Dodatkowe informacje{' '}
          <span className="text-xs font-normal text-zinc-400">
            (opcjonalnie)
          </span>
        </legend>

        <div className="min-w-0">
          <label
            htmlFor="brief-inspirations"
            className="block mb-2 text-sm font-medium text-zinc-200"
          >
            Linki do stron, które Ci się podobają
          </label>
          <input
            id="brief-inspirations"
            type="text"
            value={formData.inspirations}
            onChange={(e) => handleFieldChange('inspirations', e.target.value)}
            placeholder="Np. https://przyklad.pl — podoba mi się prosty układ"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="brief-domain"
              className="block mb-2 text-sm font-medium text-zinc-200"
            >
              Czy masz już domenę i hosting?
            </label>
            <input
              id="brief-domain"
              type="text"
              value={formData.hasDomainAndHosting}
              onChange={(e) =>
                handleFieldChange('hasDomainAndHosting', e.target.value)
              }
              placeholder="Np. Jeszcze nie, potrzebuję pomocy"
              className={inputClass}
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="brief-deadline"
              className="block mb-2 text-sm font-medium text-zinc-200"
            >
              Orientacyjny termin lub budżet
            </label>
            <input
              id="brief-deadline"
              type="text"
              value={formData.budgetAndDeadline}
              onChange={(e) =>
                handleFieldChange('budgetAndDeadline', e.target.value)
              }
              placeholder="Np. Bez pośpiechu / w ciągu miesiąca"
              className={inputClass}
            />
          </div>
        </div>
      </fieldset>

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

      {/* Przycisk wysyłki */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
        <p className="text-xs text-zinc-400">
          Pola oznaczone <span className="text-[#2effb5]">*</span> są potrzebne
          tylko po to, abym mógł Ci odpowiedzieć.
        </p>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-6 py-3.5 text-sm font-semibold transition-colors rounded-lg cursor-pointer bg-[#2effb5] text-zinc-950 hover:bg-emerald-300 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2effb5] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          <span>
            {status === 'submitting' ? 'Wysyłanie briefu...' : 'Wyślij brief'}
          </span>
          {status === 'submitting' ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </form>
  );
}
