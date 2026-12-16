// src/app/kontakt/page.tsx
import type { Metadata } from 'next';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT_INFO } from '@/data/contact/contact';
import { ContactForm } from '@/components/contact/ContactForm';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';

export const metadata: Metadata = {
  title: 'Kontakt i bezpłatna konsultacja na start | E-Pablo Rzeszów',
  description:
    'Skontaktuj się z E-Pablo w Rzeszowie lub online. Zamów pierwszą stronę WWW, audyt dostępności WCAG 2.2 AA albo bezpłatne sprawdzenie szybkości obecnej strony.',
    alternates: {
    canonical: '/kontakt',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      <section className="w-full px-6 pb-24 mx-auto max-w-7xl pt-36 md:px-16">
        <div className="mb-8">
          <BackToHomeButton fallbackHash="kontakt" />
        </div>

        <header className="pb-12 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
          <span className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
            Kontakt // {CONTACT_INFO.city} oraz cała Polska
          </span>
          <h1 className="mt-3 md-headline-lg">
            Napisz, na jakim etapie jesteś.
          </h1>
          <p className="mt-4 md-body-lg">
            Nie musisz znać się na technikaliach ani mieć gotowego planu. Opisz
            swoimi słowami, czego potrzebujesz — wrócę z prostą propozycją i
            wyceną lub bezpłatnie sprawdzę Twoją obecną stronę.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12 mt-12 lg:grid-cols-12">
          {/* Lewa kolumna: Dane kontaktowe i co zyskujesz na pierwszej rozmowie */}
          <div className="space-y-8 lg:col-span-5">
            <div className="p-8 space-y-6 border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)]">
              <h2 className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                Dane kontaktowe
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 mt-1 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                      Firma i lokalizacja
                    </span>
                    <span className="block mt-1 md-body-md font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      {CONTACT_INFO.companyName}
                    </span>
                    <span className="block mt-0.5 md-label-sm text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                      {CONTACT_INFO.postalCode} {CONTACT_INFO.city}, woj.{' '}
                      {CONTACT_INFO.region.toLowerCase()} • NIP:{' '}
                      {CONTACT_INFO.nip}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 mt-2.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                      Telefon
                    </span>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="inline-flex items-center min-h-[var(--md-sys-target-min,44px)] md-body-md font-semibold rounded text-[var(--md-sys-color-on-surface,#f1f3f2)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-5 h-5 mt-2.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                      Adres e-mail
                    </span>
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="inline-flex items-center min-h-[var(--md-sys-target-min,44px)] break-all md-body-md font-semibold rounded text-[var(--md-sys-color-on-surface,#f1f3f2)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 mt-1 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                      Dostępność
                    </span>
                    <span className="block mt-1 md-body-md">
                      Poniedziałek – Piątek: 09:00 – 17:00
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--md-sys-color-outline-variant,#232a28)]">
                <a
                  href={CONTACT_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[var(--md-sys-target-min,44px)] py-2 md-label-lg rounded text-[var(--md-sys-color-primary,#2effb5)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                >
                  <span>Zobacz wizytówkę w Google Firma</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="p-6 border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container-low,#0c100f)]">
              <h3 className="md-headline-sm">W czym mogę pomóc od razu?</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-2.5 md-body-md">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--md-sys-color-primary,#2effb5)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>Uruchomienie pierwszej strony WWW i domeny od zera</span>
                </li>
                <li className="flex items-start gap-2.5 md-body-md">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--md-sys-color-primary,#2effb5)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    Audyt dostępności WCAG 2.2 AA dla osób z niepełnosprawnościami
                  </span>
                </li>
                <li className="flex items-start gap-2.5 md-body-md">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--md-sys-color-primary,#2effb5)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    Przyspieszenie obecnej strony do 95+ pkt w PageSpeed Insights
                  </span>
                </li>
                <li className="flex items-start gap-2.5 md-body-md">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--md-sys-color-primary,#2effb5)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>Założenie i konfiguracja Profilu Firmy w Google</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Prawa kolumna: Formularz kontaktowy */}
          <div className="lg:col-span-7">
            <div className="p-8 border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)] md:p-10">
              <h2 className="mb-2 md-headline-sm sm:text-2xl">
                Wyślij wiadomość
              </h2>
              <p className="mb-8 md-body-md">
                Odpowiadam zazwyczaj tego samego dnia roboczego.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}