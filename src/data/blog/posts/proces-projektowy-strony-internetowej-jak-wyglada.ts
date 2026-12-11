// src/data/blog/posts/proces-projektowy-strony-internetowej-jak-wyglada.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const procesProjektowyStronyPost: BlogPost = {
  slug: 'proces-projektowy-strony-internetowej-jak-wyglada',
  title:
    'Jak wygląda spokojny proces projektowy strony internetowej — co dzieje się zanim powstanie pierwsza linijka kodu?',
  excerpt:
    'Dobry projekt strony internetowej to nie przypadkowe układanie kolorowych okienek na ekranie. Zobacz na prostych przykładach z codziennego życia, jak wygląda przemyślana praca projektowa krok po kroku i dlaczego chroni Cię przed nerwowymi poprawkami tuż przed uruchomieniem.',
  category: 'Proces tworzenia',
  date: '2025-11-14',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Gdy zamawiasz pierwszą stronę internetową dla swojej firmy, naturalnym odruchem jest chęć zobaczenia już po dwóch dniach gotowego, kolorowego widoku z logo, zdjęciami i przyciskami. W codziennej praktyce najbardziej wartościowa część pracy dzieje się jednak wcześniej — podczas spokojnego procesu projektowego, który zamienia luźny pomysł w głowie w przejrzysty, wygodny dla klienta plan witryny, zupełnie jak dokładny szkic stolarski przed cięciem pierwszej deski.',
    sections: [
      {
        heading:
          '1. Spokojna rozmowa o Twojej codziennej pracy i prawdziwych potrzebach klienta',
        body:
          'Każdy rzetelny projekt strony zaczyna się nie od programu graficznego, lecz od zwykłej, życzliwej rozmowy przy kawie lub przez telefon: komu najczęściej pomagasz na co dzień, z jaką wątpliwością człowiek wchodzi na Twoją stronę i co musi na niej zobaczyć, żeby poczuć spokój oraz chęć kontaktu. Inaczej układamy witrynę dla lokalnego fachowca w Rzeszowie czy w okolicznych miejscowościach, gdzie klient trzyma w ręku telefon i szuka przede wszystkim wyraźnego numeru oraz zakresu dojazdu, a inaczej dla firmy doradczej czy pracowni projektowej, gdzie odbiorca chce spokojnie przeczytać o etapach współpracy i przybliżonych widełkach cenowych.',
      },
      {
        heading:
          '2. Układ treści i prosty czarno-biały szkielet zakładek — najpierw na mały ekran telefonu',
        body:
          'Zanim zaczniemy dobierać kolory i krój liter, rozrysowujemy prosty, czytelny szkielet każdej podstrony. Ustalamy logiczną kolejność poszczególnych sekcji, długość nagłówków, miejsce na prawdziwe zdjęcia z realizacji oraz rozmieszczenie przycisków kontaktu — myśląc w pierwszej kolejności o wąskim ekranie smartfona trzymanego w jednej ręce, a następnie o większym ekranie komputera. Przypomina to ustawianie ścian działowych w nowym lokalu przed malowaniem: od razu widzisz, czy przejścia są szerokie, czy wszystko ma swoje naturalne miejsce i czy odwiedzający nie musi szukać ważnych informacji po kątach.',
      },
      {
        heading:
          '3. Spokojna oprawa graficzna i wygoda dla każdego człowieka wpisana w projekt (WCAG 2.2 AA)',
        body:
          'Na sprawdzony, uporządkowany szkielet nakładamy harmonijną szatę graficzną: dobieramy stonowane barwy, wyraźną czcionkę z odpowiednimi odstępami dającymi oczom oddech oraz duże, wygodne przyciski pod kciuk. Już na tym etapie sprawdzamy mocny kontrast liter względem tła, czytelne podpisy pól w formularzu oraz pełną wygodę poruszania się samą klawiaturą zgodnie z zasadami dostępności WCAG 2.2 AA. Dzięki temu gotowa strona służy bez trudu zarówno zabieganym osobom w pełnym słońcu na telefonie, jak i seniorom czy osobom słabowidzącym.',
      },
      {
        heading:
          '4. Wspólny przegląd i akceptacja projektu przed wejściem w budowę kodu',
        body:
          'Dobrze poprowadzony proces projektowy kończy się spokojnym przejrzeniem całego układu i treści razem z Tobą przed napisaniem właściwego kodu strony (w nowoczesnych, lekkich technologiach React i Next.js). Przesunięcie sekcji, dopisanie pytania w formularzu czy doprecyzowanie opisu usługi na etapie szkicu zajmuje kilkanaście minut, podczas gdy przerabianie gotowej, zaprogramowanej witryny trwa wielokrotnie dłużej. Dopracowanie takiego planu od zera wymaga cierpliwości i nie jest tak szybkie, jak kliknięcie gotowego szablonu — ale daje Ci pełny spokój, lekkość działania powyżej dziewięćdziesięciu pięciu punktów w testach szybkości Google oraz bezpieczny, szyfrowany formularz gotowy na start.',
      },
    ],
  },
};
