// src/data/blog/posts/z-czego-klient-czasem-musi-zrezygnowac-dla-dobra-projektu.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const zCzegoKlientMusiZrezygnowacPost: BlogPost = {
  slug: 'z-czego-klient-czasem-musi-zrezygnowac-dla-dobra-projektu',
  title:
    'Z czego właściciel firmy czasem musi spokojnie zrezygnować dla dobra swojej strony internetowej — i dlaczego wychodzi mu to na plus?',
  excerpt:
    'Rzetelny wykonawca nie przytakuje bezmyślnie każdemu pomysłowi, jeśli widzi, że zaszkodzi on czytelności lub zniechęci odwiedzających na telefonie. Zobacz na prostych przykładach z codziennego życia cztery rzeczy, z których warto świadomie zrezygnować, aby witryna przynosiła więcej spokojnych zapytań.',
  category: 'Projektowanie UI/UX',
  date: '2025-09-05',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Zamawiając pierwszą stronę internetową dla swojej działalności, zupełnie naturalnie chcesz pokazać na niej jak najwięcej — w końcu wkładasz w swoją pracę serce, znasz każdy jej szczegół i masz za sobą dziesiątki zrealizowanych zleceń. Codzienna praktyka pokazuje jednak, że niektóre ozdobniki i rozbudowane bloki tekstu, które wydają się atrakcyjne z perspektywy właściciela, w oczach zabieganego klienta przeglądającego ofertę na telefonie wprowadzają chaos i obniżają liczbę telefonów. Czasami mądra, świadoma rezygnacja z nadmiaru okazuje się najlepszą decyzją dla rozwoju firmy.',
    sections: [
      {
        heading:
          '1. Rezygnacja z wyskakujących okienek (pop-upów) zaraz po wejściu na stronę',
        body:
          'Wyskakujące na cały ekran okienko z zapisem na wiadomości albo z hasłem promocyjnym w pierwszej sekundzie po otwarciu strony niezwykle irytuje odwiedzających — szczególnie na małym ekranie smartfona, gdzie trudno trafić kciukiem w maleńki krzyżyk zamknięcia. Przypomina to natarczywego sprzedawcę, który staje w drzwiach sklepu i zagradza drogę, zanim klient zdąży rozejrzeć się po półkach. Rezygnując z takich wyskakujących przeszkód, od razu poprawiasz spokój odbiorcy, dbasz o wygodę seniorów i osób korzystających z klawiatury zgodnie z zasadami dostępności WCAG 2.2 AA i pozwalasz klientowi bez nerwów przeczytać ofertę.',
      },
      {
        heading:
          '2. Rezygnacja z długich, oficjalnych opowieści „o historii firmy” na samej górze ekranu',
        body:
          'Człowiek wchodzący na Twoją stronę z wyszukiwarki w Rzeszowie czy w Twojej okolicy szuka w pierwszej kolejności prostej odpowiedzi na własną sprawę: w czym dokładnie pomagasz, na jakim terenie działasz, jakie są przybliżone widełki cenowe i jak szybko można się skontaktować. Długie, trzyakapitowe wypracowanie o roku założenia działalności umieszczone na samym szczycie strony zabiera najcenniejsze miejsce na telefonie. Przenosząc opowieść o doświadczeniu firmy do spokojnej sekcji niżej, a na górze stawiając konkretne korzyści dla klienta, zatrzymujesz jego uwagę od pierwszego spojrzenia.',
      },
      {
        heading:
          '3. Rezygnacja z ciężkiego filmu w tle oraz automatycznie włączającego się dźwięku',
        body:
          'Film odtwarzany samoczynnie na samej górze witryny potrafi w kilkanaście sekund zużyć sporą część pakietu internetu odwiedzającego w telefonie, rozgrzać procesor starszego smartfona, wywołać zawroty głowy u osób z wrażliwym błędnikiem oraz wyraźnie obniżyć wynik w darmowych testach szybkości Google. Zastąpienie ciężkiego wideo jednym ostrym, lekkim zdjęciem z Twojej prawdziwej pracy (zapisanym w nowoczesnym formacie WebP) albo subtelną, nieruchomą grafiką daje spokojny, rzetelny wygląd i pozwala utrzymać zieloną strefę szybkości powyżej dziewięćdziesięciu pięciu punktów.',
      },
      {
        heading:
          '4. Rezygnacja z dziesięciu obowiązkowych rubryk w formularzu kontaktowym',
        body:
          'Każde dodatkowe pole do wypełnienia — takie jak dokładny adres zamieszkania, numer NIP, dokładna godzina kontaktu czy rozwijana lista kilkunastu kategorii — sprawia, że klient stojący na przystanku lub w przerwie w pracy po prostu odkłada telefon na później i nigdy nie wraca. Zostawiając wyłącznie trzy lub cztery najpotrzebniejsze rubryki (na przykład imię, numer telefonu lub adres e-mail oraz krótkie pole na opis sprawy) i chroniąc całość szyfrowaniem niczym zaklejona koperta, ułatwiasz pierwszy krok. Dopracowanie tak lekkiej, przemyślanej strony od podstaw (w nowoczesnych technologiach React i Next.js) na pełną własność wymaga cierpliwości i nie jest tak szybkie, jak kliknięcie gotowego szablonu — ale zamienia znacznie więcej odwiedzin w konkretne rozmowy o współpracy.',
      },
    ],
  },
};
