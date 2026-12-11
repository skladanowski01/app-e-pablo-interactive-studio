// src/data/pricing/calculatorData.ts

// 1. Definicja kształtu (typ) pojedynczego pakietu bazowego
export interface PricingPackage {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly basePrice: number;
  readonly includedPages: number;
  readonly features: readonly string[];
}

// 2. Definicja kształtu pojedynczego dodatku (opcji)
export interface PricingAddon {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly price: number;
}

// 3. Stała cena za każdą dodatkową podstronę
export const EXTRA_PAGE_PRICE = 350;

// 4. Lista pakietów bazowych
export const PRICING_PACKAGES: readonly PricingPackage[] = [
  {
    id: 'start',
    name: 'Pakiet Start (Wizytówka)',
    subtitle: 'Jedna konkretna strona na dobry początek w sieci.',
    basePrice: 600,
    includedPages: 1,
    features: [
      'Indywidualny wygląd dopasowany do Twojej branży — bez gotowców.',
      'Błyskawiczne ładowanie na telefonie (95–100 pkt w testach Google).',
      'Prosty, dostępny formularz kontaktowy i przycisk „Zadzwoń”.',
      'Podstawowe ustawienia, dzięki którym Google rozumie Twoją firmę.',
    ],
  },
  {
    id: 'business',
    name: 'Pakiet Biznes (Kilka podstron)',
    subtitle: 'Pełna strona firmowa z miejscem na ofertę, blog i kontakt.',
    basePrice: 1600,
    includedPages: 6,
    features: [
      'Do 6 przejrzystych podstron (np. Oferta, O firmie, Blog, Kontakt).',
      'Gotowe miejsce na proste poradniki, które pomagają zdobywać klientów.',
      'Rozszerzone dane firmy dla wyszukiwarki i Map Google.',
      'Pełna wygoda czytania i płynne działanie na smartfonach.',
    ],
  },
  {
    id: 'premium',
    name: 'Pakiet Premium (Z animacjami)',
    subtitle: 'Rozbudowana strona z płynnymi animacjami i efektem „wow”.',
    basePrice: 2300,
    includedPages: 10,
    features: [
      'Do 10 podstron oraz indywidualne, interaktywne elementy na stronie.',
      'Płynne animacje przy przewijaniu lub lekkie elementy 3D.',
      'Pełna dostępność dla seniorów i osób słabowidzących (WCAG 2.2 AA).',
      'Priorytetowa realizacja i spokojne wsparcie po uruchomieniu.',
    ],
  },
];

// 5. Lista opcjonalnych dodatków
export const PRICING_ADDONS: readonly PricingAddon[] = [
  {
    id: 'wcag-audit',
    label: 'Audyt dostępności WCAG 2.2 AA + Raport',
    description:
      'Sprawdzenie kontrastu, obsługi klawiaturą i czytników ekranu wraz z prostą listą poprawek.',
    price: 250,
  },
  {
    id: 'local-seo',
    label: 'Wizytówka Google Firma i widoczność lokalna',
    description:
      'Założenie lub uporządkowanie profilu w Google i na Mapach, żeby klienci z okolicy łatwo Cię znaleźli.',
    price: 250,
  },
  {
    id: 'multilingual',
    label: 'Wersja dwujęzyczna (PL / EN)',
    description:
      'Wygodny przełącznik języka na stronie, poprawne ustawienia pod Google oraz przetłumaczenie przycisków i menu.',
    price: 900,
  },
];
