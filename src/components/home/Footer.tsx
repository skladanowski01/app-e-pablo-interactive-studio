// src/components/footer/Footer.tsx
import Link from 'next/link';
import {
  ArrowUpRight,
  ExternalLink,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { FooterHorizonSvg } from '@/components/footer/FooterHorizonSvg';
import { CONTACT_INFO } from '@/data/contact/contact';

const FOOTER_NAV = [
  { href: '/', label: 'Strona główna' },
  { href: '/uslugi', label: 'Oferta i usługi' },
  { href: '/architektura', label: 'Architektura' },
  { href: '/brief', label: 'Brief projektu' },
  { href: '/umowy', label: 'Umowy i zasady' },
  { href: '/blog', label: 'Baza wiedzy' },
  { href: '/o-firmie', label: 'O firmie' },
  { href: '/kontakt', label: 'Kontakt i wycena' },
] as const;

export function Footer() {
  const currentYear = 2026;

  return (
    <footer
      aria-label="Stopka witryny E-Pablo Studio"
      className="relative bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface-variant)]"
    >
      {/* Interaktywny wektor 3D SVG na górnej krawędzi */}
      <FooterHorizonSvg />

      <div className="px-6 pt-10 pb-14 md:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 border-b pb-14 border-[var(--md-sys-color-outline-variant)] md:grid-cols-12">
            {/* Kolumna 1 (5/12): Marka, manifest oraz profile zewnętrzne */}
            <div className="space-y-4 md:col-span-5">
              <Link
                href="/"
                prefetch={false}
                className="inline-flex items-center min-h-[var(--md-sys-target-min)] font-mono text-base font-bold tracking-wider uppercase transition-colors rounded text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
              >
                <span>E-Pablo.pl</span>
                <span className="ml-2 md-label-sm font-normal text-[var(--md-sys-color-primary)]">
                  || Rzeszów
                </span>
              </Link>

              <p className="max-w-sm md-body-md">
                Projektuję i wdrażam szybkie strony internetowe dla
                początkujących, małych i średnich firm. Łączę nowoczesny
                front-end, standardy WCAG 2.2 AA oraz lokalne SEO.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={CONTACT_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Wizytówka Google Firma (otwiera się w nowej karcie)"
                  className="inline-flex items-center gap-1.5 min-h-[var(--md-sys-target-min)] px-3.5 py-2 font-mono md-label-sm transition-colors border rounded-lg border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] hover:border-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
                >
                  <span>Google Firma</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-[var(--md-sys-color-primary)] shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={CONTACT_INFO.vercelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil wdrożeń na platformie Vercel (otwiera się w nowej karcie)"
                  className="inline-flex items-center gap-1.5 min-h-[var(--md-sys-target-min)] px-3.5 py-2 font-mono md-label-sm transition-colors border rounded-lg border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface-variant)] hover:border-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-on-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
                >
                  <span>Vercel</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Repozytoria kodu na GitHub (otwiera się w nowej karcie)"
                  className="inline-flex items-center gap-1.5 min-h-[var(--md-sys-target-min)] px-3.5 py-2 font-mono md-label-sm transition-colors border rounded-lg border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface-variant)] hover:border-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-on-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil zawodowy LinkedIn (otwiera się w nowej karcie)"
                  className="inline-flex items-center gap-1.5 min-h-[var(--md-sys-target-min)] px-3.5 py-2 font-mono md-label-sm transition-colors border rounded-lg border-[var(--md-sys-color-outline)] bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface-variant)] hover:border-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-on-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Kolumna 2 (3/12): Pełna nawigacja 8 podstron */}
            <nav aria-label="Nawigacja w stopce" className="md:col-span-3">
              <h2 className="mb-4 font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                Nawigacja
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1 lg:grid-cols-2">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      className="inline-flex items-center min-h-[var(--md-sys-target-min)] py-1 md-body-md rounded text-[var(--md-sys-color-on-surface-variant)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Kolumna 3 (4/12): Dane NAP */}
            <div className="md:col-span-4">
              <h2 className="mb-4 font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                Kontakt bezpośredni
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 md-body-md">
                  <MapPin
                    className="w-4 h-4 mt-1 text-[var(--md-sys-color-primary)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[var(--md-sys-color-on-surface)]">
                      {CONTACT_INFO.companyName}
                    </strong>
                    <br />
                    <span className="md-label-sm text-[var(--md-sys-color-on-surface-muted)]">
                      {CONTACT_INFO.postalCode} {CONTACT_INFO.city}, woj.{' '}
                      {CONTACT_INFO.region.toLowerCase()} • NIP:{' '}
                      {CONTACT_INFO.nip}
                    </span>
                  </span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Phone
                    className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center min-h-[var(--md-sys-target-min)] md-body-md rounded text-[var(--md-sys-color-on-surface)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </li>

                <li className="flex items-center gap-2.5">
                  <Mail
                    className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="inline-flex items-center min-h-[var(--md-sys-target-min)] break-all md-body-md rounded text-[var(--md-sys-color-on-surface)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Dolny pasek prawny i status jakości */}
          <div className="flex flex-col items-start justify-between gap-4 pt-8 font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted)] lg:flex-row lg:items-center">
            <p className="leading-relaxed">
              © {currentYear} {CONTACT_INFO.companyName}. Wszelkie prawa
              zastrzeżone.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-2 text-[var(--md-sys-color-on-surface-variant)]">
                <span
                  className="w-2 h-2 rounded-full bg-[var(--md-sys-color-primary)] animate-pulse shrink-0"
                  aria-hidden="true"
                />
                WCAG 2.2 AA // WYDAJNOŚĆ // POZYCJONOWANIE // BEZPIECZEŃSTWO
              </span>

              <Link
                href="/kontakt"
                prefetch={false}
                className="inline-flex items-center gap-1 min-h-[var(--md-sys-target-min)] rounded text-[var(--md-sys-color-on-surface)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
              >
                <span>Darmowa wycena</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/polityka-prywatnosci"
                prefetch={false}
                className="inline-flex items-center min-h-[var(--md-sys-target-min)] rounded text-[var(--md-sys-color-on-surface-muted)] hover:text-[var(--md-sys-color-on-surface)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)]"
              >
                Polityka prywatności
              </Link>

            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
