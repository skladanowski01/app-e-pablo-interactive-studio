// src/data/architecture/architecturePillars.ts
import { Zap, MapPin, Accessibility, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ArchitecturePillar {
  readonly id: string;
  readonly shortLabel: string;
  readonly chartSummary: string;
  readonly icon: LucideIcon;
  readonly lead: string;
  readonly title: string;
  readonly description: string;
}

export interface MaintenanceCostItem {
  readonly id: string;
  readonly label: string;
  readonly priceRange: string;
  readonly note: string;
}

export const ARCHITECTURE_PILLARS: readonly ArchitecturePillar[] = [
  {
    id: 'speed-lighthouse',
    shortLabel: 'SZYBKOŚĆ 95+',
    chartSummary: 'Otwiera się w ułamku sekundy',
    icon: Zap,
    lead: 'Szybkość na telefonie',
    title: 'Strona, na którą klient nie musi czekać',
    description:
      'Większość ludzi szuka usług w telefonie i zamyka stronę, jeśli kręci się kółko ładowania. Piszę lekkie strony od podstaw (95–100 pkt w testach Google) — bez ciężkich gotowców, które zwalniają po kilku miesiącach.',
  },
  {
    id: 'google-firma-seo',
    shortLabel: 'GOOGLE I MAPY',
    chartSummary: 'Widoczność w Twojej okolicy',
    icon: MapPin,
    lead: 'Łatwo Cię znaleźć',
    title: 'Porządek, który Google od razu rozumie',
    description:
      'Od pierwszego dnia układam nagłówki, opisy i dane firmy tak, aby wyszukiwarka dokładnie wiedziała, czym się zajmujesz i gdzie działasz — a klienci z okolicy trafiali prosto na Twój numer.',
  },
  {
    id: 'wcag-accessibility',
    shortLabel: 'DOSTĘPNOŚĆ',
    chartSummary: 'Wygodna dla każdego wieku',
    icon: Accessibility,
    lead: 'Standard WCAG 2.2 AA',
    title: 'Czytelna dla każdego — bez barier',
    description:
      'Wyraźne litery, spokojny kontrast i prosty układ sprawiają, że stronę łatwo obsłużą seniorzy, osoby słabowidzące, niewidome oraz korzystające z klawiatury. Nikogo nie wykluczasz i spełniasz aktualne wymogi.',
  },
  {
    id: 'cybersecurity-ssl',
    shortLabel: 'BEZPIECZEŃSTWO',
    chartSummary: 'Kłódka SSL i zero wtyczek',
    icon: ShieldCheck,
    lead: 'Spokój na co dzień',
    title: 'Kłódka bezpieczeństwa i pełna własność',
    description:
      'Szyfrowane połączenie SSL chroni dane z formularza kontaktowego, a brak podatnych na włamania wtyczek daje Ci spokój. Adres strony i serwer są zarejestrowane na Ciebie — bez abonamentowych pułapek.',
  },
] as const;

export const MAINTENANCE_COSTS: readonly MaintenanceCostItem[] = [
  {
    id: 'domain-pl',
    label: 'Adres strony (.pl)',
    priceRange: 'ok. 15–25 zł (1. rok) / 80–120 zł rocznie',
    note: 'Najlepszy wybór dla firm działających lokalnie i w całej Polsce.',
  },
  {
    id: 'domain-com',
    label: 'Adres strony (.com)',
    priceRange: 'ok. 50–70 zł (1. rok) / 70–110 zł rocznie',
    note: 'Warto wybrać, jeśli planujesz klientów zagranicznych lub międzynarodową nazwę.',
  },
  {
    id: 'server-hosting',
    label: 'Miejsce w sieci (serwer)',
    priceRange: 'od 0 zł (prosta wizytówka) do ok. 50–100 zł rocznie',
    note: 'Lekka strona nie potrzebuje drogich pakietów — na start wystarcza prosty, tani serwer (np. seoHost.pl) lub darmowy plan.',
  },
] as const;
