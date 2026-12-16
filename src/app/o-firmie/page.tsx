// src/app/o-firmie/page.tsx
import type { Metadata } from 'next';
import {
  ArrowUpRight,
  Compass,
  Gauge,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CONTACT_INFO } from '@/data/contact/contact';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

export const metadata: Metadata = {
  title: 'O mnie i podejście do pracy',
  description:
    'Poznaj Pawła Składanowskiego i studio E-Pablo z Rzeszowa. Pomagam małym firmom, JDG i osobom prywatnym spokojnie wejść do internetu — bez żargonu i ukrytych abonamentów.',
    alternates: {
    canonical: '/o-firmie',
  },
};

interface ValueItem {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly description: string;
}

const VALUES: readonly ValueItem[] = [
  {
    icon: Compass,
    title: 'Zero żargonu — tłumaczę z technicznego na ludzki',
    description:
      'Wiem, jak trudno zacząć, gdy nie ma się jeszcze strony, domeny ani wiedzy technicznej. Prowadzę Cię krok po kroku i wyjaśniam każdą decyzję prostym językiem, bez oceniania.',
  },
  {
    icon: ShieldCheck,
    title: 'Strony otwarte dla każdego (WCAG 2.2 AA)',
    description:
      'Od pierwszego dnia dbam o wyraźny kontrast, czytelne litery i logiczny układ, żeby z Twojej strony swobodnie korzystali seniorzy, osoby słabowidzące, niewidome oraz obsługujące komputer samą klawiaturą.',
  },
  {
    icon: Gauge,
    title: 'Lekkie działanie na telefonie (95+ pkt w Google)',
    description:
      'Zamiast ciężkich gotowców, które zwalniają po kilku miesiącach, piszę lekkie strony od podstaw. Dzięki temu witryna otwiera się błyskawicznie nawet na słabszym internecie komórkowym.',
  },
  {
    icon: HeartHandshake,
    title: 'Uczciwe zasady i strona w 100% na własność',
    description:
      'Nie wiążę Cię drogimi abonamentami ani ukrytymi opłatami. Adres strony i serwer rejestrujemy bezpośrednio na Twoje dane, a po uruchomieniu nie zostajesz z tym sam.',
  },
] as const;

export default function AboutCompanyPage() {
  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      <section className="w-full px-6 pb-24 mx-auto max-w-7xl pt-28 md:pt-36 md:px-16">
        <div className="mb-8">
          <BackToHomeButton fallbackHash="o-firmie-skrot" />
        </div>

        <header className="max-w-3xl pb-12 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
          <span className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
            O mnie // {CONTACT_INFO.city} i zdalnie
          </span>
          <h1 className="mt-3 md-headline-lg">
            Pomagam tym, którzy dopiero zaczynają w sieci
          </h1>
          <p className="mt-4 md-body-lg">
            Nazywam się Paweł Składanowski i prowadzę studio E-Pablo w
            Rzeszowie. Wiem, że pierwsze kroki w internecie potrafią przytłoczyć
            — dlatego łączę doświadczenie grafika z czystym kodem i pomagam
            początkującym firmom oraz osobom prywatnym spokojnie wejść na wyższy
            poziom.
          </p>
        </header>

        {/* Historia i podejście */}
        <div className="grid grid-cols-1 gap-10 border-b py-14 border-[var(--md-sys-color-outline-variant,#232a28)] lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="md-headline-sm sm:text-2xl">
              Dlaczego skupiam się na małych firmach i osobach na starcie?
            </h2>
            <p className="md-body-md">
              Większość agencji kieruje swoją ofertę do dużych spółek i mówi
              językiem, który dla osoby zakładającej pierwszą działalność brzmi
              jak obcy dialekt. Efekt? Młode firmy przepłacają za wolne strony
              pełne zbędnych dodatków albo w ogóle rezygnują z obecności w
              sieci.
            </p>
            <p className="md-body-md">
              W E-Pablo odwracam tę kolejność. Zaczynamy od zwykłej rozmowy o
              tym, czym się zajmujesz i czego szukają Twoi klienci. Pomagam
              uporządkować wszystko od podstaw: od wyboru prostego adresu strony
              i wizytówki w{' '}
              <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                Google Firma
              </strong>
              , po estetyczną, szybką i dostępną witrynę, która po prostu
              pracuje na Twoje zlecenia.
            </p>
          </div>

          <aside
            aria-label="Jak wygląda współpraca w skrócie"
            className="flex flex-col justify-between p-6 border sm:p-8 rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)] lg:col-span-5"
          >
            <div>
              <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                Jak wygląda współpraca
              </span>
              <ul className="mt-5 space-y-3.5 md-body-md">
                <li className="pb-3 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
                  <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                    Z kim pracujesz
                  </span>
                  <span className="block mt-1 text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    Bezpośrednio ze mną — od pierwszej rozmowy aż po uruchomienie
                  </span>
                </li>
                <li className="pb-3 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
                  <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                    Dla kogo
                  </span>
                  <span className="block mt-1 text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    Początkujące firmy, JDG i osoby prywatne stawiające pierwsze
                    kroki
                  </span>
                </li>
                <li>
                  <span className="block font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                    Miejsce działania
                  </span>
                  <span className="block mt-1 text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                    {CONTACT_INFO.city}, Podkarpacie oraz współpraca zdalna w
                    całej Polsce
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--md-sys-color-outline-variant,#232a28)]">
              <ProgressBorderLink
                href="/uslugi"
                borderRadiusPx={8}
                strokeColorClass="stroke-[#2effb5]"
                className="w-full sm:w-auto md-label-lg inline-flex items-center justify-center gap-2 min-h-[var(--md-sys-target-comfortable,48px)] px-5 py-3 transition-colors border rounded-lg border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
              >
                <span>Sprawdź ofertę i kalkulator wyceny</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </ProgressBorderLink>
            </div>
          </aside>
        </div>

        {/* 4 zasady współpracy */}
        <section aria-labelledby="about-values-heading" className="pt-14">
          <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
            Zasady współpracy
          </span>
          <h2 id="about-values-heading" className="mt-2 md-headline-lg">
            Na czym opiera się nasza wspólna praca?
          </h2>

          <div className="grid grid-cols-1 gap-6 mt-8 md:grid-cols-2">
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="p-6 border sm:p-8 rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)]"
                >
                  <div className="flex items-center justify-center w-10 h-10 mb-5 border rounded-lg bg-[var(--md-sys-color-surface,#09090b)] border-[var(--md-sys-color-outline-variant,#232a28)] text-[var(--md-sys-color-primary,#2effb5)]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="md-headline-sm">{item.title}</h3>
                  <p className="mt-2.5 md-body-md">{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Zamknięcie CTA */}
        <section
          aria-labelledby="about-closing-heading"
          className="flex flex-col items-start justify-between gap-6 p-6 mt-16 border sm:p-8 rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)] lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <h2 id="about-closing-heading" className="md-headline-sm">
              Porozmawiajmy o Twoim starcie w sieci
            </h2>
            <p className="mt-1.5 md-body-md">
              Chętnie podpowiem, od czego zacząć — na spotkaniu przy kawie w
              Rzeszowie albo podczas krótkiej rozmowy online, bez żadnych
              zobowiązań.
            </p>
          </div>
          <ProgressBorderLink
            href="/kontakt"
            borderRadiusPx={8}
            strokeColorClass="stroke-zinc-950"
            className="w-full sm:w-auto md-label-lg inline-flex items-center justify-center gap-2 min-h-[var(--md-sys-target-comfortable,48px)] px-6 py-3.5 transition-colors rounded-xl bg-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-on-primary,#041f16)] hover:bg-[var(--md-sys-color-primary-hover,#5cffc4)] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
          >
            <span>Przejdź do kontaktu</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </ProgressBorderLink>
        </section>
      </section>
    </div>
  );
}
