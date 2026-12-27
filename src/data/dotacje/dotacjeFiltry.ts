import { SzybkiFiltr } from "@/types/dotacje/dotacje";

export const SZYBKIE_FILTRY: SzybkiFiltr[] = [
    {
        etykieta: "PFRON",
        hasla: ["pfron"]
    },
    {
        etykieta: "Unijne",
        hasla: ["unijne", "ue", "fundusze europejskie", "kpo", "fep"]
    },
    {
        etykieta: "Rządowe",
        hasla: ["rządowe", "rzadowe", "rządowy", "budżet państwa"]
    },
    {
        etykieta: "Ministerstwo",
        hasla: ["ministerstwo", "ministra", "resort"]
    },
    {
        etykieta: "Dla niepełnosprawnych",
        hasla: [
            "niepelnosprawn",
            "niepełnosprawn",
            "pfron",
            "rehabilitac",
            "dostępność"
        ]
    },
    {
        etykieta: "Dla bezrobotnych",
        hasla: [
            "bezrobotn",
            "urząd pracy",
            "pup",
            "działalność gospodarcz",
            "dotacja na start"
        ]
    }
]