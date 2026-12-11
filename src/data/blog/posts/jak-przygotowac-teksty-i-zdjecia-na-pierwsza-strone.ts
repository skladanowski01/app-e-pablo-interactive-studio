// src/data/blog/posts/jak-przygotowac-teksty-i-zdjecia-na-pierwsza-strone.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '@/data/blog/types';

export const przygotowanieTekstowIZdjecPost: BlogPost = {
  slug: 'jak-przygotowac-teksty-i-zdjecia-na-pierwsza-strone',
  title:
    'Jak przygotować proste teksty i zdjęcia przed uruchomieniem pierwszej strony internetowej? Spokojna lista krok po kroku',
  excerpt:
    'Nie musisz być zawodowym pisarzem ani zatrudniać drogiego fotografa, żeby spokojnie wystartować ze swoją pierwszą stroną. Zobacz na prostych przykładach z codziennego życia, co warto zebrać na kartce przed startem — i jak wspólnie poukładamy to w czytelną całość.',
  category: 'Poradnik na start',
  date: '2026-04-02',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Wiele osób odsuwa uruchomienie swojej pierwszej strony internetowej o długie miesiące, ponieważ wydaje im się, że muszą wcześniej napisać wielostronicowe wypracowania jak do szkolnej lektury i zamówić kosztowną sesję zdjęciową. W codziennym życiu klient wchodzący na Twoją stronę nie szuka kwiecistych opowieści — szuka szybkich, uczciwych odpowiedzi na kilka zwykłych pytań. Zobacz spokojną listę rzeczy, które naprawdę warto zebrać przed rozpoczęciem prac.',
    sections: [
      {
        heading:
          '1. Zapisz własnymi słowami proste odpowiedzi na cztery codzienne pytania klienta',
        body:
          'Zamiast męczyć się nad oficjalnym, sztywnym tekstem „o firmie”, wyobraź sobie, że siedzisz przy stole przy kubku herbaty z sąsiadem, który pyta, czym teraz się zajmujesz. Zapisz w zwykłym zeszycie lub dokumencie odpowiedzi na cztery proste pytania: Co dokładnie robisz na co dzień? Komu pomagasz i na jakim terenie działasz (na przykład w Rzeszowie, w okolicznych miejscowościach albo zdalnie w całej Polsce)? Co wyróżnia Twój sposób pracy na tle innych? W jaki sposób najwygodniej się z Tobą skontaktować? Na podstawie takich naturalnych, ludzkich notatek wspólnie ułożymy przejrzyste nagłówki i czytelne sekcje, po których każdy od razu poczuje zaufanie.',
      },
      {
        heading:
          '2. Uporządkuj ofertę w 3–5 czytelnych punktów zamiast jednej długiej ściany tekstu',
        body:
          'Początkujący przedsiębiorcy bardzo często próbują opisać w jednym akapicie absolutnie wszystko, co potrafią zrobić — przez co klient gubi się już po trzech linijkach. Znacznie lepiej sprawdza się spokojny podział na trzy do pięciu głównych usług lub prostych pakietów, podobnie jak na przejrzystej tablicy informacyjnej w warsztacie czy gabinecie. Przy każdym punkcie wystarczy napisać dwa lub trzy konkretne zdania: na czym polega usługa, dla kogo jest przeznaczona oraz jakie są przybliżone widełki cenowe lub co wchodzi w skład zlecenia. Taki układ ułatwia odwiedzającemu szybkie podjęcie decyzji i pomaga wyszukiwarce Google dokładnie zrozumieć, czym zajmuje się Twoja firma.',
      },
      {
        heading:
          '3. Prawdziwe zdjęcia Twojej pracy zamiast sztucznych uśmiechów z katalogu reklamowego',
        body:
          'Klienci znacznie bardziej ufają małym, lokalnym firmom wtedy, gdy widzą prawdziwe miejsce pracy, zadbane narzędzia, efekty wcześniejszych zleceń albo uśmiechnięte zdjęcie właściciela zamiast plastikowej fotografii z obcego biurowca. Na sam początek w zupełności wystarczą wyraźne zdjęcia zrobione zwykłym smartfonem w dobrym świetle dziennym — najlepiej trzymając telefon poziomo i dbając o porządek w tle. Przed umieszczeniem na stronie każde takie zdjęcie zostanie odpowiednio zmniejszone i zapisane w lekkim formacie (takim jak WebP), dzięki czemu zachowa pełną ostrość, nie zużyje pakietu internetu klienta i pozwoli utrzymać zielony wynik powyżej dziewięćdziesięciu pięciu punktów w testach szybkości Google.',
      },
      {
        heading:
          '4. Krótkie opisy przy każdym zdjęciu — wygoda dla osób niewidomych i wsparcie dla Google',
        body:
          'Zbierając fotografie na stronę, warto przy każdym pliku zapisać jedno krótkie, zwyczajne zdanie mówiące o tym, co dokładnie widać na obrazku — na przykład „Drewniane schody dębowe po montażu w domu jednorodzinnym pod Rzeszowem”. Dzięki temu osoby niewidome i słabowidzące korzystające z programów czytających ekran na głos usłyszą jasny opis fotografii zamiast pustego komunikatu, a Twoja strona od pierwszego dnia spełni zasady dostępności WCAG 2.2 AA i będzie znacznie lepiej rozumiana przez wyszukiwarkę Google. Przygotowanie tych prostych materiałów krok po kroku wymaga chwili spokoju i nie jest tak szybkie, jak skopiowanie gotowca — ale daje Ci autentyczną, bezpieczną stronę na własność, która naprawdę pokazuje Twoją pracę.',
      },
    ],
  },
};
