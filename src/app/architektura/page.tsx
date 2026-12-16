// src/app/architektura/page.tsx
import type { Metadata } from 'next';
import {
  Accessibility,
  ArrowLeft,
  Calculator,
  CheckCircle2,
  Gauge,
  KeyRound,
  LayoutTemplate,
  Lock,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

export const metadata: Metadata = {
  title:
    'Cztery filary dobrej strony internetowej — prosty przewodnik dla małych firm',
  description:
    'Spokojne wyjaśnienie bez żargonu: 95–100 pkt Lighthouse, widoczność w Google i Mapach, dostępność WCAG 2.2 AA oraz bezpieczeństwo HTTPS. Plus bonus o WordPressie, własności strony i tanim hostingu w SeoHost.pl.',
    alternates: {
    canonical: '/architektura',
  },
};

interface TocItem {
  readonly id: string;
  readonly label: string;
}

interface ComparisonRow {
  readonly topic: string;
  readonly customNext: string;
  readonly wordpressTemplate: string;
}

interface CostItem {
  readonly id: string;
  readonly title: string;
  readonly startPrice: string;
  readonly renewalPrice: string;
  readonly explanation: string;
}

const TOC_ITEMS: readonly TocItem[] = [
  {
    id: 'filar-lighthouse',
    label: '1. 95–100 pkt Lighthouse — szybka strona na telefonie bez wtyczek',
  },
  {
    id: 'filar-google-mapy',
    label: '2. Google i Mapy — widoczność lokalna i Profil Google Firma',
  },
  {
    id: 'filar-wcag',
    label: '3. Dostępność dla każdego — standard WCAG 2.2 AA bez barier',
  },
  {
    id: 'filar-https',
    label: '4. Szyfrowanie HTTPS — cyberbezpieczeństwo i certyfikat SSL',
  },
  {
    id: 'bonus-wlasnosc-wordpress',
    label:
      'BONUS: Własny projekt w Next.js vs WordPress, własność strony i koszty w SeoHost.pl',
  },
] as const;

const SEOHOST_COSTS: readonly CostItem[] = [
  {
    id: 'domena-pl',
    title: 'Adres strony (.pl)',
    startPrice: 'ok. 18 zł brutto za pierwszy rok',
    renewalPrice: 'odnowienie ok. 122 zł brutto rocznie',
    explanation:
      'To nazwa Twojej firmy w internecie (np. twojafirma.pl). Płacisz raz w roku bezpośrednio u operatora — bez marży agencji.',
  },
  {
    id: 'domena-com',
    title: 'Adres międzynarodowy (.com)',
    startPrice: 'ok. 73 zł brutto za pierwszy rok',
    renewalPrice: 'zbliżona stawka przy odnowieniu',
    explanation:
      'Dobre rozwiązanie, jeśli planujesz sprzedawać lub świadczyć usługi także poza Polską.',
  },
  {
    id: 'serwer-sh1',
    title: 'Serwer na start (pakiet SH 1)',
    startPrice: 'ok. 46 zł brutto za pierwszy rok',
    renewalPrice: 'odnowienie ok. 156 zł brutto rocznie',
    explanation:
      'Bezpieczne miejsce na Twoją stronę i firmową pocztę e-mail. Bez „pułapki drugiego roku”, gdzie rachunek rośnie do 800 zł.',
  },
] as const;

const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    topic: 'Szybkość otwierania na telefonie',
    customNext: 'Błyskawiczna — strona zawiera tylko to, co potrzebne klientowi.',
    wordpressTemplate:
      'Często ociężała — ładuje w tle dziesiątki zbędnych dodatków z szablonu.',
  },
  {
    topic: 'Spokój i bezpieczeństwo',
    customNext:
      'Brak ciągłych aktualizacji wtyczek. Strona nie „rozsypuje się” po cichu.',
    wordpressTemplate:
      'Wymaga regularnego klikania aktualizacji i pilnowania, czy nic się nie zepsuło.',
  },
  {
    topic: 'Wygląd i dopasowanie do oferty',
    customNext:
      'Układ zaprojektowany pod Twoich klientów — od razu widzą ofertę i kontakt.',
    wordpressTemplate:
      'Musisz wciskać swoją firmę w gotowe okienka, z których korzystają setki innych firm.',
  },
  {
    topic: 'Koszty po pierwszym roku',
    customNext:
      'Tylko domena i tani serwer (łącznie ok. 23–25 zł miesięcznie).',
    wordpressTemplate:
      'Często dochodzą płatne wtyczki, droższy serwer oraz abonament za opiekę.',
  },
  {
    topic: 'Własność strony',
    customNext: '100% Twoja — dostajesz komplet plików i pełne dostępy.',
    wordpressTemplate:
      'Bywa powiązana z kontem wykonawcy albo płatną licencją szablonu.',
  },
] as const;

export default function FourPillarsArticlePage() {
  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      <div className="w-full px-6 pb-24 mx-auto max-w-7xl pt-36 md:px-16">
        {/* Nawigacja powrotna */}
        <nav aria-label="Nawigacja artykułu" className="mb-10">
          <BackToHomeButton fallbackHash="filary-architektury" />
        </nav>

        {/* Nagłówek redakcyjny z szerokim oddechem */}
        <header className="max-w-3xl pb-12 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
          <span className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
            Architektura oferty // Spokojny przewodnik przy kawie
          </span>

          <h1 className="mt-4 md-headline-lg">
            Cztery filary solidnej strony internetowej dla małej firmy i JDG.
          </h1>

          <p className="mt-6 text-base leading-[1.8] sm:text-lg text-[var(--md-sys-color-on-surface-variant,#c4cbc8)] max-w-[65ch]">
            Kiedy zamawiasz stronę dla swojej firmy, nie musisz znać technicznego
            słownika. Poniżej w prostych słowach tłumaczę cztery fundamenty, na
            których buduję każdą witrynę — a na końcu dorzucam praktyczny bonus
            o WordPressie, własności strony i realnych kosztach jej utrzymania.
          </p>

          <div className="flex flex-wrap items-center mt-6 font-mono gap-x-6 gap-y-2 md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
            <span>Czas czytania: ok. 8 minut</span>
            <span>Poziom: od podstaw</span>
            <span>Zero trudnego żargonu</span>
          </div>
        </header>

        {/* Model redakcyjny: lewa kolumna czytania (65ch) + prawa kolumna ze spisem treści */}
        <div className="grid grid-cols-1 gap-12 mt-14 lg:grid-cols-12 lg:gap-16">
          <article className="space-y-16 lg:col-span-8">
            {/* FILAR 1: 95-100 PKT LIGHTHOUSE */}
            <section id="filar-lighthouse" className="space-y-6 scroll-mt-28">
              <div className="flex items-center gap-3.5">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--md-sys-color-primary-container,#0c2b21)] border border-[#2effb5]/35 shrink-0">
                  <Gauge
                    className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                    Filar 1 // 95–100 pkt Lighthouse
                  </span>
                  <h2 className="mt-1 md-headline-sm sm:text-2xl">
                    Szybka strona na telefonie bez ciężkich wtyczek
                  </h2>
                </div>
              </div>

              <div className="space-y-5 max-w-[65ch] text-base leading-[1.8] sm:text-[1.0625rem] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                <p>
                  Zastanów się, jak sam szukasz dziś usług — mechanika, księgowej
                  czy firmy remontowej. Najczęściej wyjmujesz telefon, wpisujesz
                  hasło w Google i klikasz pierwszy wynik. Jeśli przez 3–4
                  sekundy widzisz tylko biały ekran albo kręcące się kółeczko, po
                  prostu zamykasz kartę i sprawdzasz kolejną firmę. Dokładnie tak
                  samo zachowują się Twoi klienci.
                </p>

                <p>
                  <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    Google Lighthouse
                  </strong>{' '}
                  (znane też jako PageSpeed Insights) to darmowy, bezstronny
                  „przegląd techniczny”, który udostępnia samo Google. Wpisujesz
                  adres strony, a system wystawia jej ocenę od 0 do 100 punktów.
                  Wynik w przedziale{' '}
                  <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    95–100 punktów
                  </strong>{' '}
                  świeci się na zielono i oznacza, że strona otwiera się niemal w
                  mgnieniu oka — nawet gdy klient jedzie autobusem i ma słaby
                  zasięg internetu.
                </p>
              </div>

              <div className="py-1 pl-6 border-l-2 border-[#2effb5]/40 max-w-[65ch]">
                <h3 className="md-headline-sm">
                  Skąd bierze się taka lekkość strony?
                </h3>
                <ul className="mt-4 space-y-3.5 text-[0.9375rem] leading-[1.7] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                        Budowa od zera w Next.js:
                      </strong>{' '}
                      zamiast ciężkiego, gotowego szablonu z dziesiątkami ukrytych
                      dodatków, strona zawiera wyłącznie to, czego naprawdę
                      potrzebujesz.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                        Brak płatnych i wolnych wtyczek:
                      </strong>{' '}
                      każda dodatkowa wtyczka to kolejny ciężar do pobrania przez
                      telefon klienta. Bez nich witryna działa płynnie jak
                      aplikacja.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                        Zoptymalizowane zdjęcia:
                      </strong>{' '}
                      fotografie wyglądają ostro i czysto, ale ważą ułamek tego,
                      co surowy plik z aparatu, więc nie blokują otwierania
                      strony.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <hr className="border-[var(--md-sys-color-outline-variant,#232a28)]/70" />

            {/* FILAR 2: GOOGLE I MAPY */}
            <section id="filar-google-mapy" className="space-y-6 scroll-mt-28">
              <div className="flex items-center gap-3.5">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--md-sys-color-primary-container,#0c2b21)] border border-[#2effb5]/35 shrink-0">
                  <MapPin
                    className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                    Filar 2 // Google i Mapy
                  </span>
                  <h2 className="mt-1 md-headline-sm sm:text-2xl">
                    Widoczność lokalna i Profil Google Firma
                  </h2>
                </div>
              </div>

              <div className="space-y-5 max-w-[65ch] text-base leading-[1.8] sm:text-[1.0625rem] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                <p>
                  Nawet najładniejsza strona na świecie nie przyniesie zapytań,
                  jeśli nikt na nią nie trafi. To trochę jak otwarcie świetnego
                  warsztatu albo biura w bocznej uliczce bez szyldu — ludzie
                  przechodzą obok, bo po prostu nie wiedzą, że tam jesteś.
                </p>

                <p>
                  Dla małej firmy i JDG najważniejsi są klienci z okolicy. Kiedy
                  ktoś wpisuje w telefonie nazwę usługi i nazwę swojego miasta,
                  Google w pierwszej kolejności pokazuje mapkę z trzema firmami,
                  a dopiero pod nią zwykłe strony internetowe. Dlatego sama
                  strona to połowa sukcesu — drugą połową jest dobrze ustawiony{' '}
                  <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    Profil Google Firma
                  </strong>{' '}
                  (dawniej Google Moja Firma).
                </p>

                <p>
                  Aby wyszukiwarka bezbłędnie rozumiała, czym się zajmujesz i
                  gdzie działasz, łączę trzy proste elementy:
                </p>
              </div>

              <ul className="py-1 pl-6 space-y-3.5 border-l-2 border-[#2effb5]/40 max-w-[65ch] text-[0.9375rem] leading-[1.7] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      Wizytówka w Mapach Google:
                    </strong>{' '}
                    pomagam ją założyć, uzupełnić ofertę, godziny otwarcia i
                    obszar działania, żeby klient mógł zadzwonić jednym
                    kliknięciem prosto z mapy.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      Czytelne nagłówki (SEO):
                    </strong>{' '}
                    zamiast ogólnego „Witamy na naszej stronie”, jasno nazywamy
                    Twoje usługi i lokalizację, dokładnie tak, jak wpisują je
                    klienci w wyszukiwarce.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      Dane Schema.org (cyfrowa wizytówka dla Google):
                    </strong>{' '}
                    to niewidoczny dla oka, uporządkowany opis Twojej firmy w
                    kodzie strony. Dzięki niemu roboty Google od razu wiedzą,
                    jaki masz numer telefonu, jakie usługi świadczysz i w jakich
                    miastach przyjmujesz zlecenia.
                  </span>
                </li>
              </ul>
            </section>

            <hr className="border-[var(--md-sys-color-outline-variant,#232a28)]/70" />

            {/* FILAR 3: DOSTĘPNOŚĆ WCAG 2.2 AA */}
            <section id="filar-wcag" className="space-y-6 scroll-mt-28">
              <div className="flex items-center gap-3.5">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--md-sys-color-primary-container,#0c2b21)] border border-[#2effb5]/35 shrink-0">
                  <Accessibility
                    className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                    Filar 3 // Dostępność dla każdego
                  </span>
                  <h2 className="mt-1 md-headline-sm sm:text-2xl">
                    Standard WCAG 2.2 AA bez barier cyfrowych
                  </h2>
                </div>
              </div>

              <div className="space-y-5 max-w-[65ch] text-base leading-[1.8] sm:text-[1.0625rem] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                <p>
                  Skrót{' '}
                  <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    WCAG 2.2 AA
                  </strong>{' '}
                  brzmi urzędowo, ale kryje się za nim bardzo ludzka i prosta
                  idea: strona internetowa powinna być wygodna dla każdego, a nie
                  tylko dla osoby ze zdrowym wzrokiem i najnowszym monitorem. To
                  odpowiednik podjazdu dla wózka przy wejściu do sklepu —
                  korzystają z niego osoby z niepełnosprawnością, ale też rodzice
                  z wózkiem dziecięcym czy seniorzy.
                </p>

                <p>
                  W praktyce codziennie z internetu korzystają osoby starsze,
                  osoby słabowidzące, niewidome (używające programów czytających
                  stronę na głos), ludzie z daltonizmem, a także ktoś, kto po
                  prostu sprawdza Twoją ofertę na telefonie w pełnym słońcu.
                  Jeśli tekst jest bladoszary, a przyciski mikroskopijne — taka
                  osoba zamknie stronę i pójdzie do konkurencji.
                </p>
              </div>

              <div className="py-1 pl-6 border-l-2 border-[#2effb5]/40 max-w-[65ch]">
                <h3 className="md-headline-sm">
                  Co w praktyce daje dobrze wdrożona dostępność?
                </h3>
                <ul className="mt-4 space-y-3.5 text-[0.9375rem] leading-[1.7] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                        Wyraźny kontrast i czytelne litery:
                      </strong>{' '}
                      tekst łatwo przeczytać bez mrużenia oczu, również na
                      słabszym ekranie lub w ostrym świetle.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                        Obsługa samą klawiaturą i czytnikami ekranu:
                      </strong>{' '}
                      każdy przycisk, link i formularz jest poprawnie opisany,
                      więc osoba niewidoma lub niemogąca używać myszki swobodnie
                      przejdzie przez całą ofertę.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 mt-1.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                        Więcej klientów i spokój z przepisami:
                      </strong>{' '}
                      Twoja firma nikogo nie wyklucza, buduje profesjonalny
                      wizerunek i już teraz spełnia rosnące wymogi prawne
                      dotyczące dostępności cyfrowej w Europie.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <hr className="border-[var(--md-sys-color-outline-variant,#232a28)]/70" />

            {/* FILAR 4: SZYFROWANIE HTTPS I BEZPIECZEŃSTWO */}
            <section id="filar-https" className="space-y-6 scroll-mt-28">
              <div className="flex items-center gap-3.5">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--md-sys-color-primary-container,#0c2b21)] border border-[#2effb5]/35 shrink-0">
                  <Lock
                    className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                    Filar 4 // Szyfrowanie HTTPS
                  </span>
                  <h2 className="mt-1 md-headline-sm sm:text-2xl">
                    Cyberbezpieczeństwo i certyfikat SSL
                  </h2>
                </div>
              </div>

              <div className="space-y-5 max-w-[65ch] text-base leading-[1.8] sm:text-[1.0625rem] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                <p>
                  Zwróciłeś kiedyś uwagę na małą kłódkę obok adresu strony w
                  przeglądarce? To znak, że działa{' '}
                  <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    certyfikat SSL i szyfrowanie HTTPS
                  </strong>
                  . Bez niego przeglądarka potrafi wyświetlić klientowi wielki
                  czerwony napis „Połączenie nie jest bezpieczne” — a to
                  najskuteczniejszy sposób, by wystraszyć kogoś, kto właśnie
                  chciał wysłać Ci zapytanie.
                </p>

                <p>
                  Najprostsze porównanie? Zwykłe połączenie bez szyfrowania jest
                  jak wysłanie pocztówki — każdy po drodze może przeczytać, co na
                  niej napisano. Połączenie{' '}
                  <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    HTTPS
                  </strong>{' '}
                  to zaklejona, pancerna koperta. Gdy klient wpisuje w formularzu
                  kontaktowym swoje imię, numer telefonu i adres e-mail, dane
                  lecą na serwer w zaszyfrowanej postaci, chronione przed
                  podsłuchem.
                </p>

                <p>
                  Druga strona bezpieczeństwa to sama konstrukcja strony.
                  Większość włamań na strony małych firm nie wynika z ataku
                  hakerów z filmów, tylko z automatycznych botów, które skanują
                  internet w poszukiwaniu starych, nieaktualizowanych wtyczek
                  (najczęściej w WordPressie). Nowoczesna architektura bez
                  dziurawych wtyczek i panelu logowania wystawionego na świat
                  sprawia, że te automaty po prostu nie mają czego zaatakować.
                </p>
              </div>
            </section>

            {/* SEKCJA BONUS */}
            <section
              id="bonus-wlasnosc-wordpress"
              aria-labelledby="bonus-heading"
              className="p-6 space-y-10 border sm:p-8 rounded-3xl border-[#2effb5]/30 bg-[var(--md-sys-color-surface-container,#121716)]/60 scroll-mt-28"
            >
              <header className="pb-6 space-y-3 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
                <div className="inline-flex items-center gap-2 px-3 py-1 font-mono uppercase border rounded-full md-label-sm border-[#2effb5]/35 bg-[var(--md-sys-color-primary-container,#0c2b21)] text-[var(--md-sys-color-primary,#2effb5)]">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Bonus do czterech filarów</span>
                </div>
                <h2 id="bonus-heading" className="md-headline-sm sm:text-2xl">
                  WordPress czy własny projekt? Oraz ile naprawdę kosztuje własna
                  strona
                </h2>
                <p className="max-w-[65ch] text-[0.9375rem] leading-[1.75] sm:text-base text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                  Skoro wiesz już, na jakich czterech filarach opiera się dobra
                  strona, warto jeszcze na spokojnie wyjaśnić trzy pytania, które
                  klienci zadają najczęściej przed podjęciem decyzji.
                </p>
              </header>

              {/* BONUS 1: React/Next.js vs WordPress */}
              <div className="space-y-5">
                <div className="flex items-center gap-2.5">
                  <LayoutTemplate
                    className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="md-headline-sm">
                    Dlaczego własny projekt w React/Next.js wygrywa z szablonem
                    WordPress?
                  </h3>
                </div>

                <div className="space-y-4 max-w-[65ch] text-[0.9375rem] leading-[1.75] sm:text-base text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                  <p>
                    Gotowy szablon na WordPressie przypomina garnitur w rozmiarze
                    „uniwersalnym” — na manekinie wygląda nieźle, ale kiedy
                    wkładasz w niego swoje prawdziwe teksty, cennik i zdjęcia,
                    coś zawsze nie pasuje. Dodatkowo WordPress przypomina jazdę
                    po bułki wielką ciężarówką wyładowaną skrzynkami narzędzi:
                    potrzebuje dziesiątek wtyczek, które spowalniają stronę i
                    wymagają ciągłych aktualizacji.
                  </p>

                  <p>
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      Własny projekt w React / Next.js
                    </strong>{' '}
                    to lekki, zwinny samochód dopasowany dokładnie do Twojej
                    firmy. Najpierw układamy to, czego szukają Twoi klienci
                    (ofertę, orientacyjne koszty, szybki kontakt), a dopiero
                    potem ubieramy to w czysty, minimalistyczny wygląd — bez
                    balastu i bez obawy, że jutrzejsza aktualizacja zepsuje układ
                    strony.
                  </p>
                </div>

                <div className="overflow-x-auto border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface,#09090b)]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container-high,#1a2220)]/70">
                        <th
                          scope="col"
                          className="px-4 py-3.5 font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]"
                        >
                          Na co patrzysz
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3.5 font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]"
                        >
                          Własna strona (Next.js)
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3.5 font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]"
                        >
                          Gotowy szablon WordPress
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--md-sys-color-outline-variant,#232a28)]">
                      {COMPARISON_ROWS.map((row) => (
                        <tr key={row.topic} className="align-top">
                          <th
                            scope="row"
                            className="px-4 py-3.5 md-body-md font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]"
                          >
                            {row.topic}
                          </th>
                          <td className="px-4 py-3.5 md-body-md text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                            {row.customNext}
                          </td>
                          <td className="px-4 py-3.5 md-body-md text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                            {row.wordpressTemplate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* BONUS 2: Strona na własność i SeoHost.pl */}
              <div className="pt-6 space-y-5 border-t border-[var(--md-sys-color-outline-variant,#232a28)]">
                <div className="flex items-center gap-2.5">
                  <KeyRound
                    className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="md-headline-sm">
                    Strona na własność i tanie utrzymanie w SeoHost.pl
                  </h3>
                </div>

                <div className="space-y-4 max-w-[65ch] text-[0.9375rem] leading-[1.75] sm:text-base text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                  <p>
                    Coraz więcej firm oferuje dziś strony „w abonamencie” za
                    150–200 zł miesięcznie. Haczyk? Gdy przestajesz płacić,
                    strona znika, bo nigdy nie była Twoja.{' '}
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      Strona na własność
                    </strong>{' '}
                    działa uczciwie: płacisz raz za wykonanie, a potem dostajesz
                    komplet plików i pełne dostępy. Nikt nie trzyma ręki na Twoim
                    adresie.
                  </p>

                  <p>
                    Jedyne stałe koszty to raz do roku{' '}
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      domena
                    </strong>{' '}
                    (Twój adres w sieci) oraz{' '}
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      serwer
                    </strong>{' '}
                    (miejsce na stronę i firmowe skrzynki e-mail). Polecam
                    sprawdzonych, uczciwych operatorów takich jak{' '}
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      SeoHost.pl
                    </strong>
                    , ponieważ nie stosują „pułapki drugiego roku”, w której
                    rachunek za przedłużenie rośnie nagle do 800–1000 zł.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-3">
                  {SEOHOST_COSTS.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface,#09090b)]"
                    >
                      <div className="flex items-center gap-2">
                        <Server
                          className="w-3.5 h-3.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                          aria-hidden="true"
                        />
                        <p className="font-mono font-semibold uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                          {item.title}
                        </p>
                      </div>
                      <p className="mt-2 md-body-md font-bold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                        {item.startPrice}
                      </p>
                      <p className="mt-1 md-label-sm text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                        {item.renewalPrice}
                      </p>
                      <p className="mt-2.5 md-body-md">{item.explanation}</p>
                    </div>
                  ))}
                </div>

                <p className="flex items-start gap-2 md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                  <ShieldCheck
                    className="w-4 h-4 mt-0.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Kwoty są orientacyjne (brutto z VAT) według standardowego
                    cennika SeoHost.pl. Po pierwszym roku pełne utrzymanie strony
                    i firmowej poczty wychodzi ok. 23–25 zł miesięcznie — tyle co
                    jedna kawa na mieście.
                  </span>
                </p>
              </div>
            </section>

            {/* ZAKOŃCZENIE I CTA */}
            <section className="pt-2 space-y-5">
              <h2 className="md-headline-sm sm:text-2xl">
                Spokojna głowa zamiast technicznych problemów
              </h2>
              <p className="max-w-[65ch] text-base leading-[1.8] sm:text-[1.0625rem] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                Te cztery filary — szybkość, widoczność w Google i Mapach,
                dostępność dla każdego oraz bezpieczeństwo HTTPS — sprawiają, że
                strona po prostu robi swoją robotę: pomaga klientom Cię znaleźć i
                buduje zaufanie od pierwszej sekundy.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <ProgressBorderLink
                  href="/uslugi#kalkulator"
                  borderRadiusPx={8}
                  className="md-label-lg min-h-[var(--md-sys-target-comfortable,48px)] px-5 py-3 transition-colors rounded-lg bg-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-on-primary,#041f16)] hover:bg-[var(--md-sys-color-primary-hover,#5cffc4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface,#09090b)]"
                >
                  <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Policz orientacyjną wycenę</span>
                </ProgressBorderLink>

                <ProgressBorderLink
                  href="/blog"
                  borderRadiusPx={8}
                  className="md-label-lg min-h-[var(--md-sys-target-comfortable,48px)] px-5 py-3 transition-colors border rounded-lg border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface,#09090b)]"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Wszystkie poradniki na blogu</span>
                </ProgressBorderLink>
              </div>
            </section>
          </article>

          {/* PRAWA KOLUMNA: Lekki, przyklejony spis treści */}
          <aside className="lg:col-span-4">
            <nav
              aria-label="Spis treści artykułu"
              className="p-6 border lg:sticky lg:top-28 rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)]/50 backdrop-blur-md"
            >
              <p className="pb-3 font-mono font-semibold uppercase border-b md-label-sm border-[var(--md-sys-color-outline-variant,#232a28)] text-[var(--md-sys-color-primary,#2effb5)]">
                O czym porozmawiamy w tym poradniku:
              </p>
              <ul className="mt-4 space-y-2.5">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-block py-1 md-body-md text-[var(--md-sys-color-on-surface-variant,#c4cbc8)] md-inline-link rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </div>
  );
}