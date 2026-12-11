// src/components/architecture/ArchitecturePillarsGrid.tsx
import { Server } from 'lucide-react';
import {
  ARCHITECTURE_PILLARS,
  MAINTENANCE_COSTS,
} from '@/data/architecture/architecturePillars';

/**
 * Odpowiedzialność (SRP): Prezentacja 4 szczegółowych filarów oferty
 * oraz przejrzystego zestawienia rocznych kosztów domeny (.pl, .com) i serwera.
 */
export function ArchitecturePillarsGrid() {
  return (
    <div className="w-full mx-auto mt-8 space-y-6 text-left max-w-7xl">
      {/* 4 szerokie kafelki filarów (Wzorzec F) */}
      <div className="grid w-full grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
        {ARCHITECTURE_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.id}
              data-arch-card
              className="p-5 transition-colors border sm:p-6 rounded-2xl border-zinc-800 bg-zinc-900/85 hover:border-[#2effb5]/50 will-change-transform"
            >
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#2effb5]">
                  {pillar.lead}
                </span>
                <Icon
                  className="w-5 h-5 text-[#2effb5] shrink-0"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-base font-bold sm:text-lg text-zinc-100">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed sm:text-sm text-zinc-300">
                {pillar.description}
              </p>
            </article>
          );
        })}
      </div>

      {/* Przejrzyste koszty utrzymania: domena .pl / .com i serwer */}
      <aside
        data-arch-reveal
        aria-label="Orientacyjne koszty utrzymania domeny i serwera"
        className="p-5 border sm:p-6 rounded-2xl border-[#2effb5]/25 bg-zinc-900/75 will-change-transform"
      >
        <div className="flex items-center gap-2.5 mb-4">
          <Server className="w-4 h-4 text-[#2effb5]" aria-hidden="true" />
          <h3 className="font-mono text-xs font-semibold tracking-wider uppercase text-[#2effb5]">
            Przejrzyste koszty utrzymania na start (płacisz bezpośrednio u operatora)
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {MAINTENANCE_COSTS.map((cost) => (
            <div
              key={cost.id}
              className="p-4 border rounded-xl border-zinc-800 bg-zinc-950/70"
            >
              <p className="text-xs font-semibold tracking-wide uppercase text-zinc-400">
                {cost.label}
              </p>
              <p className="mt-1 text-sm font-bold text-zinc-100">
                {cost.priceRange}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {cost.note}
              </p>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}