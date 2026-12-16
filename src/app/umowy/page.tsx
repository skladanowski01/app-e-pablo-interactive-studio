// src/app/umowy/page.tsx
import type { Metadata } from 'next';
import {
  ArrowUpRight,
  FileCheck2,
  FileText,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { AmbientKeywordGrid } from '@/components/ui-home/AmbientKeywordGrid';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

export const metadata: Metadata = {
  title: 'Zasady umów i bezpieczeństwo współpracy | E-Pablo',
  description:
    'Sprawdź prostym językiem, na jakich umowach tworzę strony WWW, audyty WCAG 2.2 AA i wizytówki Google Firma. Jasne zasady, które chronią Ciebie i Twój projekt.',
    alternates: {
    canonical: '/umowy',
  },
};

const CONTRACTS_KEYWORDS: readonly string[] = [
  'umowa o dzieło',
  'umowa zlecenie',
  'zadatek 30–50%',
  'prawa autorskie',
  'zakres prac',
  'odbiór projektu',
  'rodo',
  'wcag 2.2 aa',
  'bezpieczeństwo',
  'harmonogram',
  'jasne warunki',
  'własność strony',
] as const;

interface ContractTypeRow {
  readonly service: string;
  readonly contractType: string;
  readonly rationale: string;
}

const CONTRACT_TYPES: readonly ContractTypeRow[] = [
  {
    service: 'Strona WWW od zera (projekt i wykonanie)',
    contractType: 'Umowa o dzieło (z przekazaniem praw autorskich)',
    rationale:
      'Liczy się konkretny, gotowy efekt — działająca strona internetowa. Łatwo podzielić pracę na etapy i mieć pewność, że po rozliczeniu strona należy w całości do Ciebie.',
  },
  {
    service: 'Sprawdzenie strony i audyt WCAG 2.2 AA',
    contractType: 'Umowa o dzieło',
    rationale:
      'Efektem pracy jest konkretny dokument: przejrzysty raport z listą barier oraz prostą instrukcją, co poprawić.',
  },
  {
    service: 'Wizytówka Google Firma i widoczność lokalna',
    contractType: 'Umowa o świadczenie usług (zlecenie)',
    rationale:
      'Na ostateczną pozycję w Google wpływają algorytmy wyszukiwarki, dlatego rozliczamy się za staranne ustawienie i uporządkowanie profilu, bez pustych obietnic „1. miejsca w tydzień”.',
  },
  {
    service: 'Opieka techniczna, aktualizacje i konsultacje',
    contractType: 'Umowa o świadczenie usług (godzinowo lub cyklicznie)',
    rationale:
      'To bieżące wsparcie i drobne zmiany wtedy, gdy ich potrzebujesz — bez jednego zamkniętego produktu na koniec.',
  },
  {
    service: 'Pakiet łączony (np. Strona WWW + Wizytówka Google)',
    contractType: 'Umowa mieszana (wdrożeniowo-usługowa)',
    rationale:
      'Jeden czytelny dokument, który oddziela budowę samej strony od konfiguracji profilu w Google i opieki na start.',
  },
] as const;

interface ProtectionClause {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

const PROTECTION_CLAUSES: readonly ProtectionClause[] = [
  {
    number: '01',
    title: 'Zadatek na start — zwykle 30–50% kwoty',
    description:
      'Zadatek (art. 394 Kodeksu cywilnego) potwierdza, że obie strony traktują projekt poważnie. Dla Ciebie to gwarancja zarezerwowanego terminu w kalendarzu, a dla mnie zabezpieczenie czasu poświęconego na start prac.',
  },
  {
    number: '02',
    title: 'Prosta lista prac w załączniku (bez niespodzianek)',
    description:
      'Do umowy dołączamy konkretną listę podstron i funkcji ustalonych wcześniej w rozmowie lub briefie. Jeśli w trakcie wpadnie Ci do głowy nowy pomysł (np. dodatkowa zakładka), po prostu wyceniamy go osobno przed wykonaniem.',
  },
  {
    number: '03',
    title: 'Jasne zasady poprawek (np. 2 spokojne rundy)',
    description:
      'Po pokazaniu gotowego etapu zbierasz wszystkie uwagi w jednej wiadomości (np. w ciągu 5 dni roboczych). Dzięki temu nie gubimy żadnych zmian w dziesiątkach maili, a projekt sprawnie idzie do przodu.',
  },
  {
    number: '04',
    title: 'Elastyczny termin, gdy potrzebujesz więcej czasu na materiały',
    description:
      'Jeśli nie zdążysz dosłać zdjęć lub opisów na czas, termin oddania strony po prostu przesuwa się o te dni — bez stresu i kar. Przy przerwie dłuższej niż 14 dni możemy spokojnie rozliczyć gotową już część pracy.',
  },
  {
    number: '05',
    title: 'Pełne prawa autorskie po końcowym rozliczeniu',
    description:
      'Z chwilą zaksięgowania pełnej kwoty przechodzą na Ciebie autorskie prawa majątkowe do projektu i kodu strony. Od tego momentu możesz z nią robić, co chcesz — bez żadnego uzależnienia ode mnie.',
  },
  {
    number: '06',
    title: 'Przejrzyste zasady dla osób prywatnych (B2C)',
    description:
      'Gdy podpisujemy umowę na odległość jako osoba prywatna i chcesz, żebym zaczął pracę od razu (przed upływem 14 dni), potwierdzamy to krótkim zapisem wymaganym przez ustawę o prawach konsumenta.',
  },
  {
    number: '07',
    title: 'Twoja domena, Twój serwer i legalne materiały',
    description:
      'Adres strony oraz serwer od pierwszego dnia rejestrujemy bezpośrednio na Twoje dane — masz do nich pełny dostęp. Jednocześnie potwierdzasz, że możesz legalnie użyć przesłanych zdjęć i logo.',
  },
] as const;

export default function ContractsPage() {
  return (
    <div className="relative w-full min-h-dvh overflow-x-clip bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      <AmbientKeywordGrid keywords={CONTRACTS_KEYWORDS} />

      <section className="relative z-10 w-full px-6 pb-24 mx-auto max-w-7xl pt-28 md:pt-36 md:px-16">
        <div className="mb-8">
          <BackToHomeButton fallbackHash="zasady-wspolpracy" />
        </div>

        <header className="max-w-3xl pb-10 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
          <span className="inline-flex items-center gap-2 font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
            <Scale aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>Bezpieczeństwo i przejrzystość // Zasady współpracy</span>
          </span>

          <h1 className="mt-3 md-headline-lg">
            Proste umowy, które chronią obie strony
          </h1>

          <p className="mt-4 md-body-lg">
            Nie musisz być prawnikiem, żeby czuć się bezpiecznie przy zamawianiu
            strony. Każdą współpracę opieram na krótkiej, zrozumiałej umowie bez
            drobnego druku — poniżej tłumaczę zwykłym językiem, jak to działa.
          </p>
        </header>

        {/* SEKCJA 1: Jaka umowa do jakiej usługi? */}
        <section aria-labelledby="contract-types-heading" className="mt-14">
          <div className="flex items-center gap-2.5">
            <FileText
              aria-hidden="true"
              className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
            />
            <h2 id="contract-types-heading" className="md-headline-sm sm:text-2xl">
              1. Jaka umowa do jakiej usługi?
            </h2>
          </div>

          {/* Widok mobilny (karty bez przewijania w bok) */}
          <div className="mt-6 space-y-4 md:hidden">
            {CONTRACT_TYPES.map((item) => (
              <article
                key={item.service}
                className="p-5 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container,#121716)]"
              >
                <h3 className="md-body-md font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  {item.service}
                </h3>
                <p className="mt-2 font-mono text-xs font-medium text-[var(--md-sys-color-primary,#2effb5)]">
                  {item.contractType}
                </p>
                <p className="mt-2.5 md-body-md">{item.rationale}</p>
              </article>
            ))}
          </div>

          {/* Widok desktopowy (tabela) */}
          <div className="hidden mt-6 overflow-x-auto border rounded-2xl md:block border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container,#121716)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container-high,#1a2220)]">
                  <th
                    scope="col"
                    className="px-6 py-4 font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]"
                  >
                    Rodzaj zlecenia
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]"
                  >
                    Właściwa umowa
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]"
                  >
                    Dlaczego akurat ta forma?
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--md-sys-color-outline-variant,#232a28)]">
                {CONTRACT_TYPES.map((item) => (
                  <tr
                    key={item.service}
                    className="transition-colors hover:bg-[var(--md-sys-color-surface-container-high,#1a2220)]/40"
                  >
                    <td className="px-6 py-4 align-top md-body-md font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                      {item.service}
                    </td>
                    <td className="px-6 py-4 align-top md-body-md font-medium text-[var(--md-sys-color-primary,#2effb5)]">
                      {item.contractType}
                    </td>
                    <td className="px-6 py-4 align-top md-body-md">
                      {item.rationale}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SEKCJA 2: Siedem zapisów, które realnie chronią współpracę */}
        <section aria-labelledby="protection-clauses-heading" className="mt-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <ShieldCheck
                aria-hidden="true"
                className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
              />
              <h2
                id="protection-clauses-heading"
                className="md-headline-sm sm:text-2xl"
              >
                2. Siedem zasad, które dają spokój po obu stronach
              </h2>
            </div>
            <p className="mt-2 md-body-md">
              Sama nazwa umowy to tylko nagłówek — o spokojnej współpracy
              decydują konkretne, uczciwe ustalenia wpisane w jej treść.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 mt-8 md:grid-cols-2">
            {PROTECTION_CLAUSES.map((clause) => (
              <article
                key={clause.number}
                className="p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container,#121716)]"
              >
                <span className="font-mono font-bold uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                  Zasada {clause.number}
                </span>
                <h3 className="mt-2 md-headline-sm">{clause.title}</h3>
                <p className="mt-2 md-body-md">{clause.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SEKCJA 3: Dwa dokumenty uzupełniające */}
        <section aria-labelledby="supplementary-docs-heading" className="mt-16">
          <div className="flex items-center gap-2.5">
            <FileCheck2
              aria-hidden="true"
              className="w-5 h-5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
            />
            <h2
              id="supplementary-docs-heading"
              className="md-headline-sm sm:text-2xl"
            >
              3. Dwie dodatkowe formalności, o których warto wiedzieć
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2">
            <article className="p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container,#121716)]">
              <h3 className="md-headline-sm">
                Sprawny odbiór gotowej strony
              </h3>
              <p className="mt-2 md-body-md">
                Gdy strona jest gotowa, wysyłam link do obejrzenia i masz{' '}
                <strong className="font-semibold text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  5 dni roboczych
                </strong>{' '}
                na spokojne sprawdzenie lub zgłoszenie uwag. Jeśli wszystko gra
                i nie zgłosisz poprawek w tym czasie, uznajemy etap za
                zaakceptowany i zamykamy rozliczenie.
              </p>
            </article>

            <article className="p-6 border rounded-xl border-[#2effb5]/40 bg-[var(--md-sys-color-surface-container,#121716)]">
              <h3 className="md-headline-sm">
                Bezpieczeństwo danych osobowych (RODO)
              </h3>
              <p className="mt-2 md-body-md">
                Przy budowie nowej strony od zera nie mam dostępu do danych
                Twoich klientów. Jeśli jednak pomagam Ci w istniejącej skrzynce
                mailowej, bazie newslettera lub panelu statystyk, podpisujemy
                prostą umowę powierzenia RODO jako załącznik.
              </p>
            </article>
          </div>
        </section>

        {/* Dolne CTA */}
        <div className="flex flex-wrap items-center gap-4 pt-12 mt-16 border-t border-[var(--md-sys-color-outline-variant,#232a28)]">
          <ProgressBorderLink
            borderRadiusPx={8}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 md-label-lg min-h-[var(--md-sys-target-comfortable,48px)] px-6 py-3.5 transition-colors rounded-lg bg-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-on-primary,#041f16)] hover:bg-[var(--md-sys-color-primary-hover,#5cffc4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface,#09090b)]"
            href="/brief#formularz"
            strokeColorClass="stroke-zinc-950"
          >
            <span>Wypełnij niezobowiązujący brief</span>
            <ArrowUpRight aria-hidden="true" className="w-4 h-4 shrink-0" />
          </ProgressBorderLink>

          <ProgressBorderLink
            borderRadiusPx={8}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 md-label-lg min-h-[var(--md-sys-target-comfortable,48px)] px-5 py-3.5 transition-colors border rounded-lg border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface,#09090b)]"
            href="/kontakt"
            strokeColorClass="stroke-[#2effb5]"
          >
            <span>Umów bezpłatną rozmowę</span>
          </ProgressBorderLink>
        </div>
      </section>
    </div>
  );
}
