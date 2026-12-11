// src/data/blog/posts/co-to-jest-json-ld-i-dlaczego-wordpress-tego-nie-ma.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const coToJestJsonLdWordpressPost: BlogPost = {
  slug: 'co-to-jest-json-ld-i-dlaczego-wordpress-tego-nie-ma',
  title:
    'Czym jest cyfrowa wizytówka dla Google (JSON-LD) i dlaczego zwykły szablon nie ma jej od razu po instalacji?',
  excerpt:
    'Skrót JSON-LD brzmi tajemniczo, ale w praktyce to prosta, niewidoczna dla oka metryczka Twojej firmy, dzięki której Google od razu wie, co robisz i jak się z Tobą skontaktować. Zobacz na zwykłych przykładach, jak to działa i dlaczego budowa od zera daje tu przewagę.',
  category: 'SEO i widoczność',
  date: '2026-11-28',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Kiedy człowiek wchodzi na Twoją stronę internetową, od razu widzi zdjęcie, nagłówek, opis oferty i numer telefonu. Wyszukiwarka Google patrzy jednak na stronę inaczej niż ludzkie oko i często musi sama zgadywać, czy podane cyfry to telefon kontaktowy, numer konta, czy orientacyjna cena usługi. Żeby nie zostawiać miejsca na domysły, stosuje się prostą, uporządkowaną metryczkę o nazwie JSON-LD — oficjalny sposób podpowiadania Google najważniejszych faktów o Twojej firmie.',
    sections: [
      {
        heading:
          '1. Czym jest ta niewidoczna metryczka i jak pomaga klientom trafić prosto do Ciebie?',
        body:
          'Kiedy podajesz wyszukiwarce uporządkowane informacje o swojej firmie, nie musi ona niczego zgadywać ani mylić danych. Wyobraź sobie dużą paczkę albo teczkę z dokumentami położoną na ladzie: jeśli na wierzchu jest przyklejona czytelna etykieta z nazwą firmy, adresem, godzinami pracy i zakresem usług, pracownik od razu wie, gdzie ją odłożyć i komu przekazać. Dokładnie tak samo działa ten ukryty blok informacji w środku strony — dla osoby przeglądającej ofertę na telefonie jest całkowicie niewidoczny i nie zaśmieca ekranu, ale wyszukiwarka odczytuje go w ułamku sekundy. Dostaje jasny komunikat: to jest lokalna firma działająca w konkretnym mieście, zajmuje się tymi usługami, przyjmuje zgłoszenia pod tym numerem telefonu i ma takie godziny otwarcia. Dzięki temu gdy ktoś z okolicy wpisuje w telefonie zapytanie o Twoje usługi, Google znacznie pewniej dopasowuje Twoją stronę do jego potrzeby.',
      },
      {
        heading:
          '2. Dlaczego popularny system blogowy (WordPress) nie ma takiej metryczki na starcie?',
        body:
          'Gotowy system stworzony dawniej głównie do pisania blogów nie posiada od razu wbudowanej, pełnej wizytówki dla lokalnej firmy i jej usług. Można to porównać do zakupu surowego garażu albo pustego lokalu bez półek i tabliczek informacyjnych — niby ściany już stoją, ale żeby wygodnie przyjmować klientów, musisz dokupić lub zamontować dodatkowe wyposażenie. W przypadku popularnego WordPressa właściciel strony zwykle musi doinstalować osobne dodatki do widoczności w sieci, a często także ich płatne rozszerzenia, żeby w ogóle opisać swoją firmę, poszczególne usługi czy najczęstsze pytania klientów. Każdy taki dodatek dokłada jednak kolejne elementy do załadowania, przez co strona na telefonie potrafi otwierać się wolniej i wymaga stałego pilnowania aktualizacji.',
      },
      {
        heading:
          '3. Co się dzieje, gdy kilka różnych dodatków zaczyna sobie wchodzić w drogę?',
        body:
          'Doklejanie kolejnych wtyczek od różnych autorów często kończy się tym, że wyszukiwarka dostaje niepełne albo sprzeczne sygnały o Twojej firmie. Wyobraź sobie sytuację, w której na drzwiach biura wisi jedna kartka z godzinami otwarcia, na oknie druga, a na ulotce jeszcze inna — klient staje przed wejściem i nie wie, której wersji zaufać. W rozbudowanych szablonach z wieloma dodatkami jeden moduł potrafi opisywać stronę jako zwykły blog, drugi jako sklep, a trzeci pomija lokalizację albo numer telefonu. Właściciel firmy zazwyczaj w ogóle nie widzi tego zamieszania na ekranie, ale wyszukiwarka widzi niespójne dane i trudniej jej polecać taką stronę osobom szukającym pomocy w okolicy.',
      },
      {
        heading:
          '4. Czysta, ręcznie ułożona wizytówka od zera — porządek, lekkość i pełna kontrola',
        body:
          'Zbudowanie tej metryczki od podstaw w lekkiej, nowoczesnej stronie daje porządek od pierwszego dnia, bez dokładania ciężkich wtyczek. Przypomina to uszycie ubrania dokładnie na miarę zamiast poprawiania gotowego stroju z wieszaka kilkoma agrafkami: wpisujemy wyłącznie prawdziwe, sprawdzone informacje o Twojej firmie, obszarze działania, poszczególnych usługach oraz poradnikach na blogu. Strona nie traci ani grama szybkości na telefonie, pozostaje bezpieczna i w pełni Twoja, a każdy element współgra ze sobą bez ukrytych konfliktów. Przygotowanie takiego zaplecza od zera nie jest tak proste, jak mogłoby się wydawać z boku, bo wymaga cierpliwości i starannego sprawdzenia każdego szczegółu — ale naprawdę warto poświęcić na to czas, ponieważ wyszukiwarka dostaje klarowny obraz Twojej firmy już od pierwszego uruchomienia.',
      },
    ],
  },
};
