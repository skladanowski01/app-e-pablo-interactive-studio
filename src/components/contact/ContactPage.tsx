import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Building2,
  Clock,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/contact/contact";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt i darmowa wycena | Tworzenie stron WWW Rzeszów i okolice.",
  description:
    "Skontaktuj się z nami on-line lub osobiście umawiając się na spotkanie. Zamów darmową wycenę nowoczesnej strony internetowej, audyt dostępności WCAG 2.2 lub bezpłatną analizę swojej obecnej witryny.",
  alternates: {
    canonical: "https://e-pablo.pl/kontakt",
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl min-h-screen px-6 pb-24 mx-auto pt-36 md:px-16">
      {/* Nagłówek strony */}
      <header className="pb-12 border-b border-zinc-800">
        <span className="font-mono text-xs tracking-widest uppercase text-emerald-400">
          Kontakt & Konsultacje // Rzeszów.
        </span>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl text-zinc-100">
          Porozmawiajmy o rozwoju Twojej firmy w sieci.
        </h1>
        <p className="max-w-2xl mt-4 text-lg leading-relaxed text-zinc-400">
          Czy szukasz strony, która realnie przyciąga klientów z Rzeszowa i Podkarpacia? Opisz krótko swój cel – przygotujemy konkretną propozycję bez żargonu i ukrytych kosztów.
        </p>
      </header>

      {/* Główna siatka 2-kolumnowa */}
      <div className="grid grid-cols-1 gap-12 mt-12 lg:grid-cols-12">
        {/* Lewa kolumna: Dane NAP i Google Firma */}
        <aside aria-label="Bezpośrednie dane kontaktowe" className="space-y-8 lg:col-span-5">
          <div className="p-8 border rounded-2xl border-zinc-900 bg-zinc-900/30">
            <h2 className="mb-6 text-xl font-bold tracking-tight text-zinc-100">
              Dane kontaktowe (NAP).
            </h2>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="p-2.5 mt-0.5 border rounded-xl bg-zinc-950 border-zinc-800 text-emerald-400 shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-zinc-500">
                    Firma.
                  </span>
                  <p className="mt-0.5 text-sm font-medium text-zinc-200">
                    {CONTACT_INFO.companyName}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-400">
                    NIP: {CONTACT_INFO.nip}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="p-2.5 mt-0.5 border rounded-xl bg-zinc-950 border-zinc-800 text-emerald-400 shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-zinc-500">
                    Obszar działania.
                  </span>
                  <p className="mt-0.5 text-sm text-zinc-200">
                    {CONTACT_INFO.city}, woj. {CONTACT_INFO.region.toLowerCase()}
                  </p>
                  <a
                    href={CONTACT_INFO.googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-xs font-medium transition-colors rounded text-emerald-400 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <span>Wizytówka Google Firma i opinie.</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="p-2.5 mt-0.5 border rounded-xl bg-zinc-950 border-zinc-800 text-emerald-400 shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-zinc-500">
                    Telefon.
                  </span>
                  <a
                    className="block mt-0.5 text-sm font-medium transition-colors rounded text-zinc-200 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    href={CONTACT_INFO.phoneHref}
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="p-2.5 mt-0.5 border rounded-xl bg-zinc-950 border-zinc-800 text-emerald-400 shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-zinc-500">
                    Adres e-mail.
                  </span>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="block mt-0.5 text-sm font-medium break-all transition-colors rounded text-zinc-200 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Karta procesu odpowiedzi */}
          <div className="p-6 border rounded-2xl border-zinc-800/80 bg-zinc-950/60">
            <div className="flex items-center gap-2.5 mb-2 text-emerald-400">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <h3 className="font-mono text-xs tracking-wider uppercase">
                Szybki czas reakcji.
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400">
              Na zapytania odpowiadamy zwykle w ciągu kilku godzin. W Rzeszowie możemy również umówić się na bezpośrednie spotkanie przy kawie, aby omówić strukturę Twojej nowej witryny.
            </p>
          </div>
        </aside>

        {/* Prawa kolumna: Formularz */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}