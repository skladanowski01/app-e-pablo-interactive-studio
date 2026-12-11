'use client';

import Link from 'next/link';
import { Check, Plus, Minus, ArrowUpRight } from 'lucide-react';
import {
  PRICING_PACKAGES,
  PRICING_ADDONS,
  EXTRA_PAGE_PRICE,
} from '@/data/pricing/calculatorData';
import {
  usePricingCalculator,
  MAX_EXTRA_PAGES,
} from '@/hooks/pricing/usePricingCalculator';

function formatPagesLabel(count: number): string {
  if (count === 1) return 'strona';
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return 'strony';
  }
  return 'stron';
}

export function PricingCalculator() {
  const {
    selectedPackageId,
    setSelectedPackageId,
    currentPackage,
    extraPages,
    updateExtraPages,
    incrementPages,
    decrementPages,
    selectedAddonIds,
    toggleAddon,
    isGross,
    setIsGross,
    displayedPrice,
    totalPagesCount,
  } = usePricingCalculator();

  // Rozszerzona obsługa klawiatury (WCAG 2.2) na suwaku
  const handlePagesKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'Home':
        e.preventDefault();
        updateExtraPages(0);
        break;
      case 'End':
        e.preventDefault();
        updateExtraPages(MAX_EXTRA_PAGES);
        break;
      case 'PageUp':
        e.preventDefault();
        updateExtraPages(extraPages + 5);
        break;
      case 'PageDown':
        e.preventDefault();
        updateExtraPages(extraPages - 5);
        break;
      default:
        break;
    }
  };

  const pagesWord = formatPagesLabel(totalPagesCount);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Lewa kolumna (7 kolumn): Konfigurator krok po kroku */}
      <div className="space-y-10 lg:col-span-7">
        {/* Krok 1: Wybór pakietu bazowego */}
        <section aria-labelledby="step-package-heading">
          <div className="flex items-center justify-between mb-4">
            <h3
              id="step-package-heading"
              className="font-mono text-xs tracking-widest uppercase text-emerald-400"
            >
              01 // Wybierz wariant na start
            </h3>
          </div>

          <div
            role="radiogroup"
            aria-labelledby="step-package-heading"
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {PRICING_PACKAGES.map((pkg) => {
              const isSelected = pkg.id === selectedPackageId;

              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`cursor-pointer flex flex-col justify-between p-5 text-left transition-all border rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    isSelected
                      ? 'border-emerald-400 bg-emerald-950/20 shadow-[0_0_25px_-5px_rgba(16,185,129,0.25)]'
                      : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] uppercase text-zinc-400">
                        {pkg.includedPages === 1
                          ? '1 strona w cenie'
                          : `Do ${pkg.includedPages} podstron`}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'border-emerald-400 bg-emerald-400'
                            : 'border-zinc-600'
                        }`}
                      >
                        {isSelected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                        )}
                      </span>
                    </div>

                    <span className="block text-base font-bold text-zinc-100">
                      {pkg.name}
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {pkg.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-zinc-800/80">
                    <span className="font-mono text-lg font-bold text-zinc-100">
                      {pkg.basePrice.toLocaleString('pl-PL')} zł
                    </span>
                    <span className="ml-1 font-mono text-[11px] text-zinc-400">
                      netto
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Krok 2: Liczba dodatkowych podstron (Suwak + Przyciski -/+, bez blokowania scrolla) */}
        <section
          aria-labelledby="step-pages-heading"
          className="p-6 border rounded-2xl border-zinc-800 bg-zinc-900/40"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h3
                id="step-pages-heading"
                className="font-mono text-xs tracking-widest uppercase text-emerald-400"
              >
                02 // Dodatkowe podstrony (+{EXTRA_PAGE_PRICE} zł / szt.)
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Użyj przycisków − / + albo przesuń suwak, jeśli potrzebujesz więcej zakładek.
              </p>
            </div>

            {/* Panel przycisków - oraz + (cele dotykowe 44px) */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={decrementPages}
                disabled={extraPages <= 0}
                aria-label="Zmniejsz liczbę dodatkowych podstron o 1"
                className="flex items-center justify-center transition-colors border rounded-lg cursor-pointer w-11 h-11 border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-emerald-400 hover:text-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Minus className="w-4 h-4 pointer-events-none" aria-hidden="true" />
              </button>

              <output
                htmlFor="extra-pages-slider"
                aria-live="polite"
                className="min-w-[3.5rem] text-center font-mono text-lg font-bold text-zinc-100 select-none tabular-nums"
              >
                +{extraPages}
              </output>

              <button
                type="button"
                onClick={incrementPages}
                disabled={extraPages >= MAX_EXTRA_PAGES}
                aria-label="Zwiększ liczbę dodatkowych podstron o 1"
                className="flex items-center justify-center transition-colors border rounded-lg cursor-pointer w-11 h-11 border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-emerald-400 hover:text-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Plus className="w-4 h-4 pointer-events-none" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Suwak zakresu */}
          <div className="mt-4">
            <label htmlFor="extra-pages-slider" className="sr-only">
              Liczba dodatkowych podstron (od 0 do {MAX_EXTRA_PAGES})
            </label>
            <input
              id="extra-pages-slider"
              type="range"
              min={0}
              max={MAX_EXTRA_PAGES}
              step={1}
              value={extraPages}
              onChange={(e) => updateExtraPages(Number(e.target.value))}
              onKeyDown={handlePagesKeyDown}
              aria-valuetext={`${extraPages} dodatkowych podstron, łącznie ${totalPagesCount} ${pagesWord}`}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-zinc-800 accent-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 mt-2 font-mono text-[11px] text-zinc-400">
              <span>0 dodatkowych</span>
              <span className="text-zinc-300">
                Łącznie w projekcie:{' '}
                <strong className="text-emerald-400 tabular-nums">
                  {totalPagesCount}
                </strong>{' '}
                {pagesWord}
              </span>
              <span>+{MAX_EXTRA_PAGES} stron</span>
            </div>
          </div>
        </section>

        {/* Krok 3: Opcje dodatkowe */}
        <section aria-labelledby="step-addons-heading">
          <h3
            id="step-addons-heading"
            className="mb-4 font-mono text-xs tracking-widest uppercase text-emerald-400"
          >
            03 // Rozszerzenia i wsparcie na start
          </h3>

          <div className="space-y-3">
            {PRICING_ADDONS.map((addon) => {
              const isChecked = selectedAddonIds.includes(addon.id);

              return (
                <button
                  key={addon.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => toggleAddon(addon.id)}
                  className={`cursor-pointer flex items-start justify-between w-full gap-4 p-5 text-left transition-all border rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    isChecked
                      ? 'border-emerald-400 bg-emerald-950/20'
                      : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`flex items-center justify-center w-5 h-5 mt-0.5 rounded border transition-colors shrink-0 ${
                        isChecked
                          ? 'border-emerald-400 bg-emerald-400 text-zinc-950'
                          : 'border-zinc-600 bg-zinc-950'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold text-zinc-100">
                        {addon.label}
                      </span>
                      <span className="block mt-1 text-xs leading-relaxed text-zinc-400">
                        {addon.description}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-sm font-semibold whitespace-nowrap text-emerald-400 shrink-0 tabular-nums">
                    +{addon.price.toLocaleString('pl-PL')} zł
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Prawa kolumna (5 kolumn): Przyklejone podsumowanie wyceny */}
      <aside aria-label="Podsumowanie wyceny" className="lg:col-span-5">
        <div className="p-6 border sm:p-8 lg:sticky lg:top-28 rounded-3xl border-zinc-800 bg-zinc-900/60 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-800">
            <span className="font-mono text-xs tracking-wider uppercase text-zinc-400">
              Orientacyjny koszt
            </span>

            {/* Przełącznik Netto / Brutto (wygodny cel dotykowy) */}
            <div
              role="group"
              aria-label="Wybór sposobu prezentacji ceny"
              className="inline-flex p-1 border rounded-lg bg-zinc-950 border-zinc-800"
            >
              <button
                type="button"
                aria-pressed={!isGross}
                onClick={() => setIsGross(false)}
                className={`cursor-pointer min-h-10 px-3.5 py-2 font-mono text-xs rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  !isGross
                    ? 'bg-emerald-400 text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Netto
              </button>
              <button
                type="button"
                aria-pressed={isGross}
                onClick={() => setIsGross(true)}
                className={`cursor-pointer min-h-10 px-3.5 py-2 font-mono text-xs rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  isGross
                    ? 'bg-emerald-400 text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Brutto
              </button>
            </div>
          </div>

          {/* Główna kwota */}
          <div className="py-6 border-b border-zinc-800">
            <div aria-live="polite" className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-4xl font-bold tracking-tight sm:text-5xl tabular-nums text-zinc-100">
                {displayedPrice.toLocaleString('pl-PL')} zł
              </span>
              <span className="font-mono text-xs uppercase text-zinc-400">
                {isGross ? 'brutto (z VAT)' : 'netto'}
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-400">
              Wybrany wariant:{' '}
              <strong className="text-zinc-200">{currentPackage.name}</strong> (
              {totalPagesCount} {pagesWord}).
            </p>
          </div>

          {/* Lista elementów w pakiecie */}
          <div className="py-6">
            <span className="block mb-3 font-mono text-xs tracking-wider uppercase text-zinc-400">
              W pakiecie otrzymujesz:
            </span>
            <ul className="space-y-2.5">
              {currentPackage.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-xs text-zinc-300"
                >
                  <Check
                    aria-hidden="true"
                    className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Przycisk przejścia do formularza kontaktowego */}
          <Link
            href="/kontakt"
            className="flex items-center justify-center w-full gap-2 px-6 py-4 text-sm font-semibold transition-all rounded-xl bg-emerald-400 text-zinc-950 hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <span>Omówmy ten wariant bez zobowiązań</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>

          <p className="mt-3 text-center text-[11px] leading-relaxed text-zinc-400">
            To tylko szacunkowa kwota — dokładny zakres zawsze ustalamy spokojnie w rozmowie.
          </p>
        </div>
      </aside>
    </div>
  );
}
