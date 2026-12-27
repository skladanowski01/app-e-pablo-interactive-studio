export interface Dotacja {
    tytul: string;
    link: string;
    kategoria?: string;
    data?: string;
}

export interface WynikDotacji extends Dotacja {
    punkty: number;
    kwotaZl: number | null;
    kwotaEtykieta: string | null;
}

export interface WybranaKwota {
    id: string;
    tytul: string;
    link: string;
    kwotaZl: number;
    etykieta: string;
}

export interface SzybkiFiltr {
    etykieta: string;
    hasla: string[];
}