"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Dotacja, WybranaKwota, WynikDotacji } from "@/types/dotacje/dotacje";
import { SZYBKIE_FILTRY } from "@/data/dotacje/dotacjeFiltry";
import { policzPunkty, wyciagnijKwote } from "@/lib/blog/dotacje/dotacjeUtils";
import LogoKolaTlo from "@/components/ui-home/LogoKolaTlo";
import { AmbientKeywordGrid } from "@/components/ui-home/AmbientKeywordGrid";

// Dokładnie 12 fraz, żeby AmbientKeywordGrid rozłożył je na obwodzie sekcji
const DOTACJE_KEYWORDS: readonly string[] = [
  "dotacje 2026",
  "pfron",
  "fundusze ue",
  "nabory online",
  "na start",
  "urząd pracy",
  "rozwój firmy",
  "kpo",
  "ministerstwo",
  "aktualne codziennie",
  "bezzwrotne",
  "wsparcie biznesu",
] as const;

export default function WyszukiwarkaDotacji() {
  const [baza, setBaza] = useState<Dotacja[]>([]);
  const [fraza, setFraza] = useState("");
  const [aktywnyFiltr, setAktywnyFiltr] = useState<string | null>(null);
  const [ladowanie, setLadowanie] = useState(true);
  const [blad, setBlad] = useState<string | null>(null);

  const [wybraneKwoty, setWybraneKwoty] = useState<WybranaKwota[]>([]);
  const [zminimalizowanyKoszyk, setZminimalizowanyKoszyk] = useState(false);
  const nastepneIdRef = useRef(0);

  useEffect(() => {
    async function pobierzBaze() {
      try {
        const res = await fetch("/data/dotacje.json", { cache: "no-store" });
        if (!res.ok) {
          throw new Error("Nie udało się pobrać listy dotacji.");
        }
        const dane: Dotacja[] = await res.json();
        setBaza(dane);
      } catch (err) {
        console.error(err);
        setBlad("Nie udało się załadować bazy ogłoszeń.");
      } finally {
        setLadowanie(false);
      }
    }
    pobierzBaze();
  }, []);

  const obiektFiltru = useMemo(
    () => SZYBKIE_FILTRY.find((f) => f.etykieta === aktywnyFiltr) || null,
    [aktywnyFiltr]
  );

  const wyniki = useMemo<WynikDotacji[]>(() => {
    return baza
      .map((item) => {
        const punkty = policzPunkty(
          item.tytul,
          item.kategoria,
          fraza,
          obiektFiltru
        );
        const infoKwota = wyciagnijKwote(item.tytul);
        return {
          ...item,
          punkty,
          kwotaZl: infoKwota.kwotaZl,
          kwotaEtykieta: infoKwota.etykieta,
        };
      })
      .filter((item) => item.punkty > 0)
      .sort((a, b) => b.punkty - a.punkty);
  }, [baza, fraza, obiektFiltru]);

  const sumaKwot = useMemo(
    () => wybraneKwoty.reduce((acc, el) => acc + el.kwotaZl, 0),
    [wybraneKwoty]
  );

  function przelaczFiltr(etykieta: string) {
    setAktywnyFiltr((poprzedni) => (poprzedni === etykieta ? null : etykieta));
  }

  function dodajKwote(item: WynikDotacji, idx: number) {
    if (!item.kwotaZl || !item.kwotaEtykieta) return;

    const wpis: WybranaKwota = {
      id: `${item.link}-${idx}-${nastepneIdRef.current++}`,
      tytul: item.tytul,
      link: item.link,
      kwotaZl: item.kwotaZl,
      etykieta: item.kwotaEtykieta,
    };

    setWybraneKwoty((prev) => [...prev, wpis]);
    setZminimalizowanyKoszyk(false);
  }

  function usunKwote(id: string) {
    setWybraneKwoty((prev) => prev.filter((el) => el.id !== id));
  }

  return (
    <section
      id="wyszukiwarka-dotacji"
      aria-labelledby="naglowek-wyszukiwarki-dotacji"
      className="relative z-0 flex min-h-dvh w-full flex-col justify-center overflow-x-clip border-t border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-6 py-24 md:px-16 md:py-28"
    >
      {/* Siatka fraz na obwodzie sekcji */}
      <AmbientKeywordGrid keywords={DOTACJE_KEYWORDS} />

      {/* Szmaragdowy neonowy blur w tle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2effb5]/[0.07] blur-[120px] sm:h-[680px] sm:w-[680px]"
      />

      {/* Główna warstwa treści: max-w-7xl jak w reszcie strony */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Górny rząd: 5 kolumn opis (lewo) + 7 kolumn wyszukiwarka (prawo) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="text-left lg:col-span-5">
            <span className="font-mono uppercase md-label-sm text-[var(--md-sys-color-primary)]">
              Narzędzie na start // Aktualizacja codziennie
            </span>

            <h2
              id="naglowek-wyszukiwarki-dotacji"
              className="mt-3 md-headline-lg text-[var(--md-sys-color-on-surface)]"
            >
              Wyszukiwarka dotacji i naborów.
            </h2>

            <p className="mt-4 md-body-lg text-[var(--md-sys-color-on-surface-muted)]">
              Zaprojektowałem to narzędzie z myślą o osobach, które dopiero{" "}
              <strong className="font-semibold text-[var(--md-sys-color-on-surface)]">
                startują z własną działalnością
              </strong>{" "}
              i chcą szybko zorientować się w dostępnym wsparciu. Zamiast
              przekopywać się przez dziesiątki urzędowych portali, masz w jednym
              miejscu aktualne nabory z PFRON, funduszy unijnych, urzędów pracy
              i programów rządowych.
            </p>

            <p className="mt-3 md-body-md text-[var(--md-sys-color-on-surface-muted)]">
              Baza odświeża się automatycznie każdego ranka. Wpisz słowo kluczowe lub
              wybierz kategorię, żeby od razu przejść do aktualnych naborów.
            </p>

          </div>

          {/* Strefa wyszukiwania z obracającym się logo SVG w tle */}
          <div className="relative rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)]/90 p-5 backdrop-blur-sm sm:p-6 lg:col-span-7">
            <LogoKolaTlo
              aktywneSzukanie={fraza.trim().length > 0 || aktywnyFiltr !== null}
            />

            <div className="relative z-10 text-left">
              <label
                htmlFor="szukaj-dotacji"
                className="mb-2 block text-sm font-medium text-[var(--md-sys-color-on-surface)]"
              >
                Wyszukaj po słowie kluczowym
              </label>
              <input
                id="szukaj-dotacji"
                type="search"
                value={fraza}
                onChange={(e) => setFraza(e.target.value)}
                placeholder="Np. nabór, rolnik, firma, start..."
                className="min-h-[48px] w-full rounded-xl border border-zinc-600 bg-[#18181b]/95 px-4 py-3 text-base text-white placeholder-zinc-400 focus-visible:border-[var(--md-sys-color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
              />

              {/* Przyciski szybkiego filtrowania — wyrównane do lewej */}
              <div
                role="group"
                aria-label="Szybkie filtry kategorii"
                className="mt-4 flex flex-wrap justify-start gap-2.5"
              >
                {SZYBKIE_FILTRY.map((filtr) => {
                  const aktywny = aktywnyFiltr === filtr.etykieta;
                  return (
                    <button
                      key={filtr.etykieta}
                      type="button"
                      onClick={() => przelaczFiltr(filtr.etykieta)}
                      aria-pressed={aktywny}
                      className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121215] ${
                        aktywny
                          ? "border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary,#09090b)]"
                          : "border-zinc-600 bg-[#18181b]/95 text-zinc-100 hover:border-[var(--md-sys-color-primary)]"
                      }`}
                    >
                      {filtr.etykieta}
                    </button>
                  );
                })}

                {(aktywnyFiltr || fraza.trim() !== "") && (
                  <button
                    type="button"
                    onClick={() => {
                      setAktywnyFiltr(null);
                      setFraza("");
                    }}
                    className="min-h-[44px] cursor-pointer rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                  >
                    Wyczyść filtry
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Zwijany panel sumowania kwot */}
        {wybraneKwoty.length > 0 && (
          <aside
            aria-label="Zestawienie wybranych kwot"
            className="mt-8 rounded-2xl border border-[var(--md-sys-color-primary)]/50 bg-[var(--md-sys-color-surface-container)] p-4 text-left sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--md-sys-color-primary)]">
                  Zestawienie kwot ({wybraneKwoty.length})
                </p>
                <p className="text-xl font-bold text-white">
                  Suma: {sumaKwot.toLocaleString("pl-PL")} zł
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWybraneKwoty([])}
                  className="min-h-[44px] cursor-pointer rounded-lg border border-zinc-600 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                >
                  Wyczyść
                </button>
                <button
                  type="button"
                  aria-expanded={!zminimalizowanyKoszyk}
                  aria-controls="lista-wybranych-kwot"
                  onClick={() => setZminimalizowanyKoszyk((prev) => !prev)}
                  className="min-h-[44px] cursor-pointer rounded-lg border border-[var(--md-sys-color-primary)] bg-[#2effb5]/15 px-3.5 py-2 text-xs font-semibold text-[var(--md-sys-color-primary)] hover:bg-[#2effb5]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                >
                  {zminimalizowanyKoszyk ? "Rozwiń" : "Minimalizuj"}
                </button>
              </div>
            </div>

            {!zminimalizowanyKoszyk && (
              <ul
                id="lista-wybranych-kwot"
                className="mt-3 space-y-2 border-t border-[var(--md-sys-color-outline-variant)] pt-3"
              >
                {wybraneKwoty.map((wpis) => (
                  <li
                    key={wpis.id}
                    className="flex items-center justify-between gap-3 rounded-lg bg-zinc-900/90 px-3 py-2 text-sm"
                  >
                    <span className="line-clamp-1 text-zinc-100">
                      {wpis.tytul}
                    </span>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-semibold text-[var(--md-sys-color-primary)]">
                        {wpis.etykieta}
                      </span>
                      <button
                        type="button"
                        onClick={() => usunKwote(wpis.id)}
                        aria-label={`Usuń kwotę ${wpis.etykieta} z zestawienia`}
                        className="min-h-[36px] cursor-pointer rounded px-2 text-xs font-medium text-zinc-300 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                      >
                        Usuń
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        )}

        {/* Licznik wyników */}
        <p
          aria-live="polite"
          className="mt-8 text-left text-sm font-medium text-zinc-300"
        >
          {ladowanie
            ? "Ładuję bazę ogłoszeń..."
            : blad
            ? blad
            : `Znaleziono ogłoszeń: ${wyniki.length}`}
        </p>

        {!ladowanie && !blad && wyniki.length === 0 && (
          <p className="mt-4 text-left text-zinc-300">
            Brak ogłoszeń pasujących do wybranych kryteriów.
          </p>
        )}

        {/* Przewijany kontener wyników — trzyma sekcję w ryzach 100dvh */}
        {!ladowanie && !blad && wyniki.length > 0 && (
          <div
            role="region"
            aria-label="Lista znalezionych dotacji"
            tabIndex={0}
            className="mt-4 max-h-[38vh] overflow-y-auto rounded-xl pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
          >
            <div className="grid grid-cols-1 gap-3 text-left md:grid-cols-2">
              {wyniki.map((item, idx) => (
                <article
                  key={`${item.link}-${idx}`}
                  className="flex flex-col justify-between rounded-xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] p-4 transition hover:border-zinc-500"
                >
                  <div>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--md-sys-color-primary)]">
                      <span>Kategoria: {item.kategoria || "ogólne"}</span>
                      <div className="flex items-center gap-3">
                        {item.kwotaEtykieta && (
                          <span className="rounded bg-[#2effb5]/15 px-2 py-0.5 text-zinc-100">
                            Wykryto: {item.kwotaEtykieta}
                          </span>
                        )}
                        {(fraza.trim() !== "" || aktywnyFiltr !== null) && (
                          <span className="text-zinc-300">
                            Trafność: {item.punkty} pkt
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-base font-semibold leading-snug text-white">
                      {item.tytul}
                    </h3>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--md-sys-color-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                    >
                      Zobacz ogłoszenie →
                      <span className="sr-only">
                        {" "}
                        (otwiera się w nowej karcie)
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => dodajKwote(item, idx)}
                      className="min-h-[44px] cursor-pointer rounded-lg border border-zinc-600 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-100 transition hover:border-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                    >
                      {item.kwotaEtykieta
                        ? `+ Dodaj kwotę (${item.kwotaEtykieta})`
                        : "+ Dodaj do budżetu"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

