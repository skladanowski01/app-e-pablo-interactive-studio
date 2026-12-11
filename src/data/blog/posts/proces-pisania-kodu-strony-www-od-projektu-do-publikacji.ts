// src/data/blog/posts/proces-pisania-kodu-strony-www-od-projektu-do-publikacji.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const procesPisaniaKoduStronyPost: BlogPost = {
  slug: 'proces-pisania-kodu-strony-www-od-projektu-do-publikacji',
  title:
    'Jak wygląda pisanie kodu strony internetowej od podstaw? Zajrzyj za kulisy powstawania lekkiej i bezpiecznej witryny',
  excerpt:
    'Co dokładnie dzieje się po tym, jak wspólnie ułożymy plan i wygląd Twojej nowej strony? Zobacz na prostych przykładach z codziennego życia, jak krok po kroku powstaje lekka witryna od zera oraz jak sprawdzamy jej szybkość i wygodę dla każdego pokolenia przed uruchomieniem.',
  category: 'Proces tworzenia',
  date: '2025-11-21',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Dla osoby, która na co dzień zajmuje się remontami, stolarstwem, księgowością czy prowadzeniem gabinetu, samo pisanie kodu strony internetowej bywa owiane sporą tajemnicą. W rzeczywistości jest to bardzo spokojne, uporządkowane rzemiosło — przypomina budowę solidnego mebla na wymiar w czystym warsztacie, gdzie każda deska i zawias mają swoje dokładne miejsce, a staranność wykonania decyduje o tym, czy drzwi będą się otwierać bez skrzypienia przez długie lata.',
    sections: [
      {
        heading:
          '1. Podział całej strony na małe, niezależne klocki — porządek ułatwiający rozwój za rok',
        body:
          'Zamiast sklejać całą stronę w jeden wielki, splątany plik, w którym każda drobna poprawka grozi zepsuciem reszty, dzielimy witrynę na małe, czytelne moduły w nowoczesnych technologiach (React i Next.js). Osobno powstaje górny pasek zakładek, osobno główna sekcja powitalna, karty opisujące poszczególne usługi, prosty licznik wstępnej wyceny, formularz kontaktowy oraz dolna stopka z danymi firmy. Przypomina to dobrze zaprojektowaną rozdzielnię elektryczną w domu, gdzie każdy pokój ma własny opisany bezpiecznik: gdy za pół roku zechcesz dopisać nową usługę albo dodać artykuł na bloga, zmieniamy dokładnie jeden klocek bez ruszania reszty konstrukcji.',
      },
      {
        heading:
          '2. Czytelna budowa dla wyszukiwarki Google oraz programów czytających ekran (WCAG 2.2 AA)',
        body:
          'Podczas pisania kodu od podstaw dbamy nie tylko o to, jak strona wygląda na ekranie smartfona czy monitora, ale również o to, jak „widzą” ją roboty wyszukiwarki Google oraz programy czytające tekst na głos osobom niewidomym i słabowidzącym. Każda zakładka otrzymuje wyraźną hierarchię nagłówków, każde pole w formularzu ma swój jasny podpis, zdjęcia dostają krótkie opisy tekstowe, a całą witrynę można obsłużyć samą klawiaturą z wyraźną obwódką wokół aktywnego miejsca zgodnie z zasadami dostępności WCAG 2.2 AA — bez dokładania ciężkich, zewnętrznych nakładek.',
      },
      {
        heading:
          '3. Starannie zmniejszone zdjęcia, wyraźne litery i niewidoczna metryczka firmy dla Google',
        body:
          'W kolejnym etapie każdą fotografię z Twojej pracy zmniejszamy do rozsądnego rozmiaru i zapisujemy w lekkim formacie (takim jak WebP lub AVIF), aby nie obciążała pakietu internetu odwiedzającego ani baterii w telefonie. Dobieramy czytelny krój liter o mocnym kontraście względem tła, zabezpieczamy formularz kontaktowy szyfrowaniem niczym zaklejona koperta oraz wpisujemy w kodzie niewidoczną metryczkę firmy (Schema.org) z nazwą działalności, numerem telefonu i obszarem obsługi — na przykład w Rzeszowie, w okolicznych miejscowościach lub w całym kraju.',
      },
      {
        heading:
          '4. Spokojne sprawdzanie na prawdziwych telefonach, testy szybkości i Twoja akceptacja przed startem',
        body:
          'Zanim gotowa witryna pojawi się pod Twoim oficjalnym adresem w sieci, uruchamiamy ją na prywatnym, roboczym adresie podglądowym. Możesz tam na spokojnie przeklikać każdą zakładkę na własnym telefonie i komputerze, sprawdzić treść oraz wypróbować formularz kontaktowy. Równolegle mierzymy lekkość działania w darmowych testach szybkości Google (celując w zieloną strefę powyżej dziewięćdziesięciu pięciu punktów) i sprawdzamy obsługę jednym kciukiem na małym ekranie. Dopracowanie wszystkich tych kroków od zera wymaga cierpliwości i nie jest tak szybkie, jak kliknięcie gotowego szablonu — ale daje Ci bezpieczną, własną stronę gotową na przyjęcie pierwszych klientów.',
      },
    ],
  },
};
