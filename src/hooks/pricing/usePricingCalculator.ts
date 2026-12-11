'use client';

import { useState, useMemo, useCallback } from 'react';
import {
  PRICING_PACKAGES,
  PRICING_ADDONS,
  EXTRA_PAGE_PRICE,
  type PricingPackage,
} from '@/data/pricing/calculatorData';

// Maksymalna liczba dodatkowych podstron (zabezpieczenie suwaka)
export const MAX_EXTRA_PAGES = 20;
const VAT_RATE = 1.23;

export function usePricingCalculator() {
  // 1. Stany kalkulatora (domyślnie środkowy pakiet z bezpiecznym fallbackiem)
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    () => PRICING_PACKAGES[1]?.id ?? PRICING_PACKAGES[0]?.id ?? ''
  );
  const [extraPages, setExtraPages] = useState<number>(0);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [isGross, setIsGross] = useState<boolean>(false);

  // 2. Znalezienie aktualnego pakietu
  const currentPackage: PricingPackage = useMemo(() => {
    return (
      PRICING_PACKAGES.find((pkg) => pkg.id === selectedPackageId) ??
      PRICING_PACKAGES[0]
    );
  }, [selectedPackageId]);

  // 3. Bezpieczna zmiana liczby dodatkowych podstron (zakres 0 .. MAX_EXTRA_PAGES)
  const updateExtraPages = useCallback((nextValue: number) => {
    if (!Number.isFinite(nextValue)) return;
    const clamped = Math.max(0, Math.min(MAX_EXTRA_PAGES, Math.round(nextValue)));
    setExtraPages(clamped);
  }, []);

  const incrementPages = useCallback(() => {
    setExtraPages((prev) => Math.min(MAX_EXTRA_PAGES, prev + 1));
  }, []);

  const decrementPages = useCallback(() => {
    setExtraPages((prev) => Math.max(0, prev - 1));
  }, []);

  // 4. Przełączanie dodatków (checkboxy)
  const toggleAddon = useCallback((addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  }, []);

  // 5. Obliczanie sumy końcowej netto i brutto
  const pricingSummary = useMemo(() => {
    const pagesCost = extraPages * EXTRA_PAGE_PRICE;

    const addonsCost = PRICING_ADDONS.reduce((sum, addon) => {
      return selectedAddonIds.includes(addon.id) ? sum + addon.price : sum;
    }, 0);

    const totalNet = currentPackage.basePrice + pagesCost + addonsCost;
    const totalGross = Math.round(totalNet * VAT_RATE);
    const totalPagesCount = currentPackage.includedPages + extraPages;

    return {
      pagesCost,
      addonsCost,
      totalNet,
      totalGross,
      displayedPrice: isGross ? totalGross : totalNet,
      totalPagesCount,
    };
  }, [currentPackage, extraPages, selectedAddonIds, isGross]);

  return {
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
    ...pricingSummary,
  };
}
