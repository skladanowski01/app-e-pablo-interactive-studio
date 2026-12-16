// src/app/brief/page.tsx
import type { Metadata } from 'next';
import { BriefForm } from '@/components/brief/BriefFrom';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';

export const metadata: Metadata = {
  title: 'Brief na stronę internetową | E-Pablo Rzeszów',
  description:
    'Krótki, nieobowiązkowy formularz briefu na stronę WWW. Pomóż nam poznać cel Twojej firmy — bez trudnego słownictwa i bez zobowiązań.',
    alternates: {
    canonical: '/brief',
  },
};

export default function BriefPage() {
  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      <section className="w-full px-6 pb-24 mx-auto max-w-7xl pt-36 md:px-16">
        <div className="w-full max-w-4xl">
          <div className="mb-8">
            <BackToHomeButton fallbackHash="czym-jest-brief" />
          </div>

          <header className="pb-10 mb-10 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
            <span className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
              Przygotowanie do projektu // Bez zobowiązań
            </span>
            <h1 className="mt-3 md-headline-lg">
              Brief na stronę internetową
            </h1>
            <p className="mt-4 md-body-lg">
              Wypełnij tylko te pola, na które znasz odpowiedź. Resztę bez
              problemu omówimy wspólnie podczas krótkiej rozmowy.
            </p>
          </header>

          <section
            id="formularz"
            aria-label="Formularz briefu na stronę internetową"
            className="scroll-mt-28"
          >
            <BriefForm />
          </section>
        </div>
      </section>
    </div>
  );
}