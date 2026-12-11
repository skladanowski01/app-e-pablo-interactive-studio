// src/components/home/ServicesPreviewSection.tsx
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Lock,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  SERVICES_BG_KEYWORDS,
  SERVICES_PREVIEW,
  type ServicePreviewItem,
} from '@/data/home/servicesPreview';
import { AmbientKeywordGrid } from '@/components/ui-home/AmbientKeywordGrid';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';
import { ServicesPreviewAnimator } from '@/components/ui-home/ServicesPreviewAnimator';

const ICON_MAP: Record<ServicePreviewItem['iconName'], LucideIcon> = {
  code: Code2,
  shield: ShieldCheck,
  map: MapPin,
  lock: Lock,
};

export default function ServicesPreviewSection() {
  return (
    <section
      id="uslugi-glowna"
      aria-labelledby="services-preview-heading"
      className="relative flex flex-col justify-center px-6 py-20 overflow-x-clip border-t min-h-svh md:px-16 bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)]"
    >
      {/* Dekoracyjna siatka słów kluczowych w tle */}
      <AmbientKeywordGrid keywords={SERVICES_BG_KEYWORDS} />

      {/* Główna warstwa treści i animacji ponad tłem */}
      <div className="relative z-10 w-full">
        <ServicesPreviewAnimator>
          <div className="w-full mx-auto max-w-7xl">
            {/* Górna belka litery F */}
            <header className="max-w-3xl">
              <span
                data-f-header
                className="inline-block font-mono uppercase md-label-sm text-[var(--md-sys-color-primary)]"
              >
                W czym mogę pomóc // Rzeszów i cała Polska
              </span>
              <h2
                id="services-preview-heading"
                data-f-header
                className="mt-3 md-headline-lg"
              >
                Cztery rzeczy, które mogę ogarnąć za Ciebie na start.
              </h2>
              <p data-f-header className="mt-4 md-body-lg">
                Poniżej w czterech prostych kartach widzisz, z czym najczęściej
                przychodzą do mnie osoby zaczynające w sieci — możesz wybrać
                jedną rzecz albo przejść ze mną całą drogę od zera.
              </p>
            </header>

            {/* Siatka 4 elastycznych kart usług (brak sztywnego height pod WCAG 1.4.12) */}
            <div className="grid grid-cols-1 gap-6 mt-12 md:grid-cols-2 lg:grid-cols-4">
              {SERVICES_PREVIEW.map((service) => {
                const Icon = ICON_MAP[service.iconName];

                return (
                  <article
                    key={service.id}
                    data-f-card
                    className="relative flex flex-col justify-between p-6 transition-colors border rounded-2xl border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] will-change-transform"
                  >
                    {/* Ostry, neonowo-szmaragdowy obrys SVG */}
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-[1px] h-[calc(100%+2px)] w-[calc(100%+2px)] overflow-visible"
                    >
                      <rect
                        data-f-border
                        x="1"
                        y="1"
                        rx={16}
                        ry={16}
                        width="calc(100% - 2px)"
                        height="calc(100% - 2px)"
                        fill="none"
                        pathLength={100}
                        strokeDasharray={100}
                        strokeDashoffset={100}
                        strokeWidth={1.75}
                        strokeLinecap="round"
                        className="opacity-0 stroke-[#2effb5]"
                      />
                    </svg>

                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="inline-block px-2.5 py-1 font-mono uppercase border rounded md-label-sm text-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-surface)] border-[var(--md-sys-color-outline-variant)]">
                          {service.badge}
                        </span>
                        <Icon
                          className="w-5 h-5 text-[var(--md-sys-color-primary)] shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="md-headline-sm">{service.title}</h3>

                      <p className="mt-3 md-body-md">{service.description}</p>

                      <ul className="mt-5 space-y-3">
                        {service.highlights.map((item) => (
                          <li
                            key={item.lead}
                            className="flex items-start gap-2.5 md-body-md"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="font-semibold text-[var(--md-sys-color-on-surface)]">
                                {item.lead}
                              </strong>{' '}
                              — {item.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Dolny pasek CTA — jedno wyraźne działanie */}
            <div
              data-f-cta
              className="flex flex-wrap items-center justify-start gap-4 mt-10"
            >
              <ProgressBorderLink
                href="/uslugi"
                borderRadiusPx={8}
                strokeColorClass="stroke-zinc-950"
                className="w-full sm:w-auto md-label-lg min-h-[var(--md-sys-target-comfortable)] px-6 py-3.5 transition-colors rounded-lg bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] hover:bg-[var(--md-sys-color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface-container-low)]"
              >
                <span>Sprawdź pełną ofertę i kalkulator wyceny</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </ProgressBorderLink>
            </div>
          </div>
        </ServicesPreviewAnimator>
      </div>
    </section>
  );
}
