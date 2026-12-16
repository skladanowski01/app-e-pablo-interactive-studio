// src/app/uslugi/page.tsx
import type { Metadata } from 'next';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PricingCalculator } from '@/components/pricing/PricingCalculator';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

export const metadata: Metadata = {
  title: 'Oferta i wycena stron WWW',
  description:
    'Kompleksowe usługi cyfrowe dla małych przedsiębiorstw z Rzeszowa i okolic: architektura stron WWW w Next.js, audyty dostępności WCAG 2.2 oraz lokalne pozycjonowanie Google.',
    alternates: {
    canonical: '/uslugi',
  },
};

const SERVICES = [
  {
    badge: 'Flagowa usługa.',
    title: 'Dedykowane strony WWW dla biznesu.',
    target:
      'Dla małych firm, gabinetów, kancelarii i usługodawców chcących dominować lokalny rynek.',
    description:
      'Projektujemy serwisy od czystej karty w Next.js i React. Żadnych wolnych szablonów WordPress. Strona wczytuje się w ułamku sekundy, zachwyca minimalistycznym designem i natychmiast buduje autorytet Twojej marki.',
    features: [
      'Zielona strefa Google Lighthouse (95–100 pkt).',
      'Błyskawiczne ładowanie na smartfonach.',
      'Intuicyjny system edycji treści MDX lub CMS.',
      'Podpięcie analityki konwersji i leadów.',
    ],
  },
  {
    badge: 'Zgodność z prawem.',
    title: 'Audyty & Dopasowanie do WCAG 2.2.',
    target:
      'Dla firm realizujących zamówienia publiczne, instytucji oraz przedsiębiorstw dbających o inkluzywność.',
    description:
      'Eliminujemy bariery uniemożliwiające korzystanie z witryn osobom słabowidzącym, seniorom czy użytkownikom korzystającym wyłącznie z klawiatury. Zabezpieczamy Twój biznes przed zarzutami wykluczenia cyfrowego.',
    features: [
      'Weryfikacja kontrastu i struktury semantycznej.',
      'Testy z użyciem czytników ekranowych.',
      'Dostosowanie nawigacji klawiaturowej.',
      'Oficjalny raport z certyfikacją AA.',
    ],
  },
  {
    badge: 'Wzrost sprzedaży.',
    title: 'Lokalne pozycjonowanie & Profil Google Firma.',
    target:
      'Dla przedsiębiorców z Rzeszowa, którzy chcą być na szczycie wyników w Mapach Google i wyszukiwarce.',
    description:
      'Konfigurujemy dane strukturalne JSON-LD, optymalizujemy metatagi i synchronizujemy witrynę z profilem Google Firma, aby klienci szukający usług w Twojej branży trafiali wprost do Ciebie.',
    features: [
      'Optymalizacja wizytówki Google Firma pod Rzeszów.',
      'Wdrożenie mikrodanych Schema.org.',
      'Optymalizacja Core Web Vitals.',
      'Budowanie lokalnego profilu NAP.',
    ],
  },
] as const;

export default function ServicePage() {
  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      <section className="w-full px-6 pb-24 mx-auto max-w-7xl pt-36 md:px-16">
        <div className="mb-8">
          <BackToHomeButton fallbackHash="uslugi-glowna" />
        </div>

        <header className="pb-12 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
          <span className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
            Oferta &amp; Projekty wdrożeniowe.
          </span>
          <h1 className="mt-3 md-headline-lg">
            Rozwiązania cyfrowe dla rozwoju Twojego biznesu.
          </h1>
          <p className="mt-4 md-body-lg">
            Inwestycja w technologię, która realnie przekłada się na zapytania
            ofertowe, stabilność w sieci i przewagę nad lokalną konkurencją
            opartą na WordPressie.
          </p>
        </header>

        {/* Lista usług */}
        <div className="mt-12 space-y-10">
          {SERVICES.map((service, index) => (
            <article
              key={index}
              className="grid grid-cols-1 gap-8 p-8 transition-all border md:p-12 rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)] lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <span className="inline-block px-2.5 py-1 mb-4 font-mono uppercase border rounded md-label-sm text-[var(--md-sys-color-primary,#2effb5)] bg-[var(--md-sys-color-surface,#09090b)] border-[var(--md-sys-color-outline-variant,#232a28)]">
                    {service.badge}
                  </span>
                  <h2 className="md-headline-sm sm:text-2xl">
                    {service.title}
                  </h2>
                  <p className="mt-2 font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                    {service.target}
                  </p>
                  <p className="mt-4 md-body-md">{service.description}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-[var(--md-sys-color-outline-variant,#232a28)]">
                  <ProgressBorderLink
                    href="/kontakt"
                    borderRadiusPx={8}
                    className="md-label-lg min-h-[var(--md-sys-target-min,44px)] px-4 py-2 transition-colors border rounded-lg border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                  >
                    <span>Zapytaj o wycenę tego wdrożenia</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </ProgressBorderLink>
                </div>
              </div>

              <div className="flex flex-col justify-center p-6 border lg:col-span-5 bg-[var(--md-sys-color-surface,#09090b)]/80 rounded-xl border-[var(--md-sys-color-outline-variant,#232a28)]">
                <span className="block mb-4 font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                  W standardzie realizacji:
                </span>
                <ul className="space-y-3">
                  {service.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-start gap-2.5 md-body-md"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--md-sys-color-primary,#2effb5)] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Interaktywny kalkulator wyceny */}
        <div
          id="kalkulator"
          className="pt-20 mt-20 border-t border-[var(--md-sys-color-outline-variant,#232a28)] scroll-mt-28"
        >
          <div className="mb-10">
            <span className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
              Konfigurator inwestycji // Rzeszów
            </span>
            <h2 className="mt-2 md-headline-lg">
              Wycena projektu w czasie rzeczywistym.
            </h2>
            <p className="mt-3 md-body-md">
              Wybierz pakiet bazowy, dopasuj liczbę podstron i dobierz opcje
              optymalizacji, aby poznać orientacyjny koszt wdrożenia.
            </p>
          </div>

          <PricingCalculator />
        </div>

        {/* Domknięcie i transparentność */}
        <div className="flex flex-col items-center justify-between gap-6 p-8 mt-16 border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)] sm:flex-row">
          <div>
            <h3 className="md-headline-sm">
              Nie wiesz, od czego zacząć w swojej firmie?
            </h3>
            <p className="mt-1 md-body-md">
              Prześlij link do swojej obecnej strony. Przeprowadzimy bezpłatną
              analizę szybkości Lighthouse, dostępności WCAG i podpowiemy
              kolejne kroki.
            </p>
          </div>
          <ProgressBorderLink
            href="/kontakt"
            borderRadiusPx={8}
            className="md-label-lg min-h-[var(--md-sys-target-comfortable,48px)] px-6 py-3 uppercase transition-colors rounded-lg bg-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-on-primary,#041f16)] hover:bg-[var(--md-sys-color-primary-hover,#5cffc4)] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
          >
            <span>Bezpłatna analiza strony</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </ProgressBorderLink>
        </div>
      </section>
    </div>
  );
}