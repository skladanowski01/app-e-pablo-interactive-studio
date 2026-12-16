// src/app/polityka-prywatnosci/page.tsx
import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '@/data/contact/contact';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';

export const metadata: Metadata = {
  title: 'Polityka prywatności i pliki cookies',
  description:
    'Zasady przetwarzania danych osobowych (RODO) oraz wykorzystywania plików cookies w serwisie e-pablo.pl.',
  alternates: {
    canonical: '/polityka-prywatnosci',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      <div className="w-full px-6 pb-24 mx-auto max-w-4xl pt-28 md:pt-36 md:px-16">
        <div className="mb-8">
          <BackToHomeButton />
        </div>

        <header className="pb-10 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
          <span className="inline-flex items-center gap-2 font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
            <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>RODO // Ochrona danych osobowych</span>
          </span>

          <h1 className="mt-3 md-headline-lg">
            Polityka prywatności i pliki cookies
          </h1>

          <p className="mt-4 md-body-lg">
            Szanuję Twoją prywatność. Poniżej znajdziesz proste i konkretne
            informacje o tym, jakie dane zbiera strona e-pablo.pl, w jakim celu
            są przetwarzane oraz jakie prawa Ci przysługują.
          </p>

          <p className="mt-4 font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
            Ostatnia aktualizacja: grudzień 2026
          </p>
        </header>

        <article className="mt-12 space-y-12 text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
          {/* 1. Administrator */}
          <section className="space-y-3">
            <h2 className="md-headline-sm text-[var(--md-sys-color-on-surface,#f1f3f2)]">
              1. Administrator danych osobowych
            </h2>
            <p className="md-body-md leading-relaxed">
              Administratorem Twoich danych osobowych jest{' '}
              <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                {CONTACT_INFO.companyName}
              </strong>{' '}
              ({CONTACT_INFO.owner}), {CONTACT_INFO.postalCode}{' '}
              {CONTACT_INFO.city}, NIP: {CONTACT_INFO.nip}.
            </p>
            <p className="md-body-md leading-relaxed">
              W sprawach związanych z ochroną danych osobowych możesz
              skontaktować się bezpośrednio pod adresem e-mail:{' '}
              <a
                href={CONTACT_INFO.emailHref}
                className="text-[var(--md-sys-color-primary,#2effb5)] md-inline-link rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
              >
                {CONTACT_INFO.email}
              </a>{' '}
              lub telefonicznie:{' '}
              <a
                href={CONTACT_INFO.phoneHref}
                className="text-[var(--md-sys-color-primary,#2effb5)] md-inline-link rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              .
            </p>
          </section>

          {/* 2. Cele i podstawy prawne */}
          <section className="space-y-3">
            <h2 className="md-headline-sm text-[var(--md-sys-color-on-surface,#f1f3f2)]">
              2. W jakim celu i na jakiej podstawie przetwarzam dane?
            </h2>
            <ul className="space-y-3 list-disc pl-5 md-body-md leading-relaxed">
              <li>
                <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  Obsługa zapytań z formularza kontaktowego, briefu, e-maila i
                  telefonu
                </strong>{' '}
                — w celu udzielenia odpowiedzi, przygotowania wyceny oraz
                podjęcia działań zmierzających do zawarcia umowy (art. 6 ust. 1
                lit. b oraz lit. f RODO — prawnie uzasadniony interes
                administratora).
              </li>
              <li>
                <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  Realizacja zawartych umów i rozliczenia księgowe
                </strong>{' '}
                — w celu wykonania zamówionej usługi, wystawienia faktury oraz
                wypełnienia obowiązków podatkowych (art. 6 ust. 1 lit. b oraz
                lit. c RODO).
              </li>
              <li>
                <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  Statystyka i ulepszanie strony (Google Analytics 4)
                </strong>{' '}
                — w celu analizy ruchu na stronie i poprawy jej działania (art.
                6 ust. 1 lit. a RODO — zgoda użytkownika lub art. 6 ust. 1 lit.
                f RODO).
              </li>
              <li>
                <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  Bezpieczeństwo techniczne (logi serwera)
                </strong>{' '}
                — zapewnienie stabilnego i bezpiecznego działania serwisu (art.
                6 ust. 1 lit. f RODO).
              </li>
            </ul>
          </section>

          {/* 3. Jakie dane są zbierane */}
          <section className="space-y-3">
            <h2 className="md-headline-sm text-[var(--md-sys-color-on-surface,#f1f3f2)]">
              3. Jakie dane mogą być zbierane?
            </h2>
            <p className="md-body-md leading-relaxed">
              Podanie danych jest dobrowolne, ale niezbędne do udzielenia
              odpowiedzi na wiadomość lub przygotowania wyceny. W zależności od
              formy kontaktu przetwarzam: imię i nazwisko, adres e-mail, numer
              telefonu, nazwę firmy oraz informacje dobrowolnie wpisane w treści
              wiadomości lub formularza briefu.
            </p>
          </section>

          {/* 4. Odbiorcy danych */}
          <section className="space-y-3">
            <h2 className="md-headline-sm text-[var(--md-sys-color-on-surface,#f1f3f2)]">
              4. Komu mogą być powierzane dane?
            </h2>
            <p className="md-body-md leading-relaxed">
              Twoje dane nie są sprzedawane ani przekazywane podmiotom trzecim w
              celach marketingowych. Dostęp do nich mogą mieć wyłącznie zaufani
              dostawcy usług technicznych niezbędnych do działania strony:
            </p>
            <ul className="space-y-2 list-disc pl-5 md-body-md leading-relaxed">
              <li>dostawca hostingu i infrastruktury serwerowej oraz poczty e-mail,</li>
              <li>dostawca narzędzia analitycznego — Google Ireland Limited (Google Analytics 4),</li>
              <li>biuro rachunkowe (wyłącznie w przypadku zawarcia umowy i wystawienia dokumentu księgowego).</li>
            </ul>
            <p className="md-body-md leading-relaxed">
              W związku z korzystaniem z usług Google dane analityczne mogą być
              przekazywane poza Europejski Obszar Gospodarczy (do USA) na
              podstawie zatwierdzonych mechanizmów prawnych (EU-U.S. Data
              Privacy Framework).
            </p>
          </section>

          {/* 5. Czas przechowywania */}
          <section className="space-y-3">
            <h2 className="md-headline-sm text-[var(--md-sys-color-on-surface,#f1f3f2)]">
              5. Jak długo przechowuję dane?
            </h2>
            <ul className="space-y-2 list-disc pl-5 md-body-md leading-relaxed">
              <li>
                Dane z korespondencji i formularzy — przez czas potrzebny na
                załatwienie sprawy, a następnie nie dłużej niż 12 miesięcy od
                zakończenia rozmów (chyba że wcześniej poprosisz o ich
                usunięcie).
              </li>
              <li>
                Dane związane z zawartą umową i dokumentacją księgową — przez
                okres wymagany przepisami prawa podatkowego (co do zasady 5 lat
                od końca roku podatkowego).
              </li>
            </ul>
          </section>

          {/* 6. Prawa użytkownika */}
          <section className="space-y-3">
            <h2 className="md-headline-sm text-[var(--md-sys-color-on-surface,#f1f3f2)]">
              6. Twoje prawa
            </h2>
            <p className="md-body-md leading-relaxed">
              W każdej chwili masz prawo do:
            </p>
            <ul className="space-y-2 list-disc pl-5 md-body-md leading-relaxed">
              <li>dostępu do swoich danych oraz otrzymania ich kopii,</li>
              <li>sprostowania (poprawienia) swoich danych,</li>
              <li>usunięcia danych lub ograniczenia ich przetwarzania,</li>
              <li>wniesienia sprzeciwu wobec przetwarzania danych,</li>
              <li>cofnięcia zgody w dowolnym momencie (bez wpływu na zgodność z prawem wcześniejszego przetwarzania),</li>
              <li>
                wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych
                (PUODO), jeśli uznasz, że dane są przetwarzane niezgodnie z
                prawem.
              </li>
            </ul>
          </section>

          {/* 7. Pliki cookies */}
          <section className="space-y-3">
            <h2 className="md-headline-sm text-[var(--md-sys-color-on-surface,#f1f3f2)]">
              7. Pliki cookies (ciasteczka)
            </h2>
            <p className="md-body-md leading-relaxed">
              Strona wykorzystuje pliki cookies — niewielkie pliki tekstowe
              zapisywane w Twojej przeglądarce — w dwóch celach:
            </p>
            <ul className="space-y-2 list-disc pl-5 md-body-md leading-relaxed">
              <li>
                <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  Niezbędne:
                </strong>{' '}
                odpowiadają za prawidłowe i bezpieczne wyświetlanie strony.
              </li>
              <li>
                <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  Analityczne (Google Analytics 4):
                </strong>{' '}
                pomagają zrozumieć, które poradniki i podstrony są najbardziej
                przydatne dla odwiedzających.
              </li>
            </ul>
            <p className="md-body-md leading-relaxed">
              Możesz w każdej chwili zablokować lub usunąć pliki cookies w
              ustawieniach swojej przeglądarki internetowej (Chrome, Firefox,
              Safari, Edge).
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
