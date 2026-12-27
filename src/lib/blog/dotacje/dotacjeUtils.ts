import type { SzybkiFiltr } from "@/types/dotacje/dotacje";

interface WykrytaKwota {
    kwotaZl: number | null;
    etykieta: string | null;
}

export function wyciagnijKwote(tekst: string): WykrytaKwota {
    const dopasowanie = tekst.match(
        /(\d[\d\s.,]*)\s*(tys\.?|mln)?\s*(zł|pln)/i
    );

    if (!dopasowanie) {
        return {kwotaZl: null, etykieta: null};
    }

    const surowaLiczba = dopasowanie[1].replace(/\s+/g, "").replace(",", ".");
    const wartosc = Number.parseFloat(surowaLiczba);

    if (Number.isNaN(wartosc) || wartosc <= 0) {
        return { kwotaZl: null, etykieta: null};
    }

    const mnoznikSlowny = (dopasowanie[2] || "").toLowerCase();
    let mnoznik = 1;
    if (mnoznikSlowny.startsWith("tys")) mnoznik = 1_000;
    if (mnoznikSlowny.startsWith("mln")) mnoznik = 1_000_000;

    const kwotaZl = Math.round(wartosc * mnoznik);

    return {
        kwotaZl,
        etykieta: `${kwotaZl.toLocaleString("pl-PL")} zł`
    };
}

export function policzPunkty(
    tytul: string,
    kategoria: string | undefined,
    szukaneSlowo: string,
    aktywnyFiltr: SzybkiFiltr | null,
): number {
    const fraza = szukaneSlowo.trim().toLowerCase();
    const tytulMaly = (tytul || "").toLowerCase();
    const kategoriaMala = (kategoria || "").toLowerCase();
    const calyTekst = `${tytulMaly} ${kategoriaMala}`;

    if (aktywnyFiltr) {
        const pasuje = aktywnyFiltr.hasla.some((haslo) => 
            calyTekst.includes(haslo)
        );
        if (!pasuje) return 0;
    }

    if (!fraza) {
        return aktywnyFiltr ? 10 : 1;
    }

    let punkty = 0;
    if(tytulMaly.startsWith(fraza)) {
        punkty += 15;
    }   else if (tytulMaly.includes(fraza)) {
        punkty += 10;
    }

    if (kategoriaMala.includes(fraza)) {
        punkty += 5;
    }

    return punkty;
}