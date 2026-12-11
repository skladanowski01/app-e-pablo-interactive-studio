// src/data/home/servicesPreview.ts
export interface ServiceHighlight {
  readonly lead: string;
  readonly detail: string;
}

export interface ServicePreviewItem {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly iconName: 'code' | 'shield' | 'map' | 'lock';
  readonly highlights: readonly ServiceHighlight[];
}

export const SERVICES_BG_KEYWORDS: readonly string[] = [
  'pierwsza strona',
  'bez żargonu',
  'krok po kroku',
  'czytelna na telefonie',
  'mapy google',
  'rzeszów i zdalnie',
  'własna domena',
  'wygodna dla seniorów',
  'prosty start',
  'twoja własność',
  'wizytówka google',
  'spokojna opieka',
] as const;

export const SERVICES_PREVIEW: readonly ServicePreviewItem[] = [
  {
    id: 'websites-nextjs',
    badge: 'Start od zera',
    title: 'Pierwsza strona WWW dla Twojej firmy',
    description:
      'Nie masz jeszcze strony i nie wiesz, od czego zacząć? Wspólnie ułożymy proste teksty i stworzymy czytelną witrynę, która od razu dobrze wygląda na telefonie.',
    iconName: 'code',
    highlights: [
      { lead: 'Bez gotowych materiałów', detail: 'pomogę Ci poukładać ofertę zwykłymi słowami' },
      { lead: 'Wygoda dla klienta', detail: 'jasny układ i szybki przycisk „Zadzwoń” lub „Napisz”' },
    ],
  },
  {
    id: 'local-seo-google',
    badge: 'Klienci z okolicy',
    title: 'Wizytówka Google Firma i Mapy',
    description:
      'Pomagam założyć i uporządkować profil Twojej firmy w Google, żeby osoby szukające usług w Rzeszowie, okolicy lub zdalnie szybko znalazły Twój numer.',
    iconName: 'map',
    highlights: [
      { lead: 'Widoczność na Mapach', detail: 'poprawny opis usług, godzin i obszaru działania' },
      { lead: 'Spójne dane firmy', detail: 'Google od razu wie, czym się zajmujesz i jak się z Tobą skontaktować' },
    ],
  },
  {
    id: 'wcag-audits',
    badge: 'Wygoda dla każdego',
    title: 'Poprawa obecnej strony i dostępności',
    description:
      'Masz już stronę, ale słabo się ją czyta lub źle działa na telefonie? Sprawdzę ją krok po kroku i dostosuję tak, by była przyjazna dla seniorów i osób słabowidzących.',
    iconName: 'shield',
    highlights: [
      { lead: 'Wyraźny kontrast', detail: 'czytelne litery i łatwa obsługa również z klawiatury' },
      { lead: 'Konkretna lista zmian', detail: 'dostajesz prosty plan poprawek zamiast niezrozumiałego raportu' },
    ],
  },
  {
    id: 'security-ssl',
    badge: 'Technikalia z głowy',
    title: 'Domena, poczta i spokojny start',
    description:
      'Nie musisz znać się na serwerach ani ustawieniach. Pomagam wybrać adres strony, podpiąć firmowego maila oraz kłódkę bezpieczeństwa — wszystko jest na Twoje dane.',
    iconName: 'lock',
    highlights: [
      { lead: '100% Twoja własność', detail: 'adres strony i serwer są zarejestrowane bezpośrednio na Ciebie' },
      { lead: 'Zero abonamentu u mnie', detail: 'płacisz za wykonanie pracy, bez ukrytych miesięcznych opłat' },
    ],
  },
] as const;
