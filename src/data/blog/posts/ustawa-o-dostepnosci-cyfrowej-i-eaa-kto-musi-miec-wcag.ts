// src/data/blog/posts/ustawa-o-dostepnosci-cyfrowej-i-eaa-kto-musi-miec-wcag.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const ustawaIEaaKtoMusiMiecWcagPost: BlogPost = {
  slug: 'ustawa-o-dostepnosci-cyfrowej-i-eaa-kto-musi-miec-wcag',
  title:
    'Przepisy o dostępności cyfrowej i Polski Akt o Dostępności (EAA) — kto w Polsce musi dbać o standard WCAG i co to oznacza dla małej firmy?',
  excerpt:
    'Zasady dostępności stron internetowych kojarzyły się dawniej głównie z urzędami, ale nowe przepisy objęły także wybrane firmy prywatne. Zobacz na prostych przykładach z codziennego życia, kogo dotyczą te regulacje, jakie wyłączenia chronią najmniejsze działalności i dlaczego wygoda WCAG 2.2 AA opłaca się każdemu właścicielowi witryny.',
  category: 'Prawo i WCAG',
  date: '2025-10-03',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Przez kilka ostatnich lat zasady dostępności cyfrowej WCAG kojarzyły się większości osób wyłącznie z urzędami gmin, szkołami i instytucjami państwowymi. Sytuację zmieniły unijne przepisy znane jako Europejski Akt o Dostępności (EAA), wdrożone w naszym kraju jako Polski Akt o Dostępności, który obowiązuje od dwudziestego ósmego czerwca dwa tysiące dwudziestego piątego roku. Zobacz spokojnie i bez trudnego prawniczego żargonu, kogo obejmują te obowiązki i jak wygląda to w przypadku małej, lokalnej firmy.',
    sections: [
      {
        heading:
          '1. Instytucje publiczne: urzędy, samorządy, szkoły, przychodnie oraz organizacje społeczne',
        body:
          'Pierwszą grupą objęta krajowymi przepisami już od dwa tysiące dziewiętnastego roku są wszystkie podmioty publiczne — od ministerstw i urzędów miast, takich jak Rzeszów czy okoliczne gminy na Podkarpaciu, przez szkoły, przedszkola i uczelnie, aż po publiczne przychodnie, szpitale, domy kultury oraz organizacje pozarządowe działające ze środków publicznych lub na rzecz osób z niepełnosprawnościami. Ich witryny internetowe oraz aplikacje na telefon muszą być czytelne i obsługiwane na poziomie dostępności AA.',
      },
      {
        heading:
          '2. Firmy prywatne po wejściu w życie Polskiego Aktu o Dostępności — kogo dotyczą przepisy?',
        body:
          'Polski Akt o Dostępności rozszerzył wymogi dostępności cyfrowej na wybrane, kluczowe usługi świadczone zwykłym konsumentom przez sektor prywatny. Chodzi przede wszystkim o sklepy internetowe i platformy sprzedaży online, banki oraz usługi płatnicze, operatorów telefonii i internetu, przewoźników pasażerskich sprzedających bilety lub publikujących rozkłady jazdy w sieci, serwisy z filmami na życzenie oraz dostawców książek elektronicznych. Przypomina to wymóg wygodnego podjazdu przy wejściu do dużego punktu obsługi — kluczowe miejsca codziennego życia mają być otwarte dla każdego obywatela.',
      },
      {
        heading:
          '3. Wyłączenie dla mikroprzedsiębiorców — kiedy mała, lokalna firma jest zwolniona z obowiązku?',
        body:
          'Ustawodawca wziął pod uwagę możliwości najmniejszych, codziennych biznesów. Z obowiązków wynikających z Polskiego Aktu o Dostępności zwolnione są mikroprzedsiębiorstwa świadczące usługi — czyli firmy zatrudniające średniorocznie mniej niż dziesięciu pracowników, których roczny obrót lub suma bilansowa nie przekracza dwóch milionów euro. Jeśli więc prowadzisz jednoosobową działalność, niewielki warsztat, gabinet czy lokalną firmę usługową, przepisy EAA nie nakładają na Ciebie przymusu ani kar — możesz wprowadzać wygodne rozwiązania we własnym, spokojnym tempie.',
      },
      {
        heading:
          '4. Nowszy standard WCAG 2.2 AA zamiast samego minimum — dlaczego warto zrobić krok naprzód z myślą o klientach?',
        body:
          'Choć zapisy prawne jako podstawowy punkt odniesienia wskazują zazwyczaj starszą wersję wytycznych WCAG 2.1 AA, aktualnym światowym standardem jest już nowszy zestaw zasad WCAG 2.2 AA. Dodaje on bardzo życiowe ułatwienia dla osób przeglądających strony na małym ekranie smartfona — większe przyciski z bezpiecznym odstępem pod kciuk, mocny kontrast liter wygodny dla seniorów i osób słabowidzących, brak pułapek przy obsłudze samą klawiaturą oraz proste formularze bez zawiłych łamigłówek. Dopracowanie tak lekkiej, dostępnej strony od podstaw (w nowoczesnych technologiach React i Next.js, z wynikiem powyżej dziewięćdziesięciu pięciu punktów w testach szybkości Google oraz szyfrowanym formularzem niczym zaklejona koperta) wymaga cierpliwości i nie jest tak proste, jak kliknięcie gotowego szablonu — ale sprawia, że po prostu zyskujesz więcej zadowolonych klientów z każdego pokolenia.',
      },
    ],
  },
};
