// src/data/blog/posts/jak-uzytkownicy-czytaja-i-skanuja-strony-internetowe.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const jakUzytkownicySkanujaStronyPost: BlogPost = {
  slug: 'jak-uzytkownicy-czytaja-i-skanuja-strony-internetowe',
  title:
    'Jak ludzie naprawdę czytają strony internetowe? Proste wzorce skanowania wzrokiem (F i Z) i przejrzysty układ oferty',
  excerpt:
    'Odwiedzający nie czytają stron internetowych jak powieści od pierwszej do ostatniej strony — przebiegają je wzrokiem w kilka sekund. Zobacz na prostych przykładach z codziennego życia, jak porusza się oko po ekranie i jak ułożyć ofertę, żeby klient od razu zauważył to, co najważniejsze.',
  category: 'Projektowanie UI/UX',
  date: '2026-03-26',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Wielu właścicieli małych firm spędza długie wieczory nad pisaniem rozbudowanych, starannych akapitów na swoją stronę główną, a potem dziwi się, że klienci dzwonią i pytają dokładnie o te rzeczy, które zostały opisane w połowie tekstu. Wieloletnie obserwacje tego, jak ludzie korzystają z internetu na telefonach i komputerach, pokazują prostą prawdę: w sieci zazwyczaj nie czytamy wszystkiego od deski do deski, lecz szybko skanujemy ekran wzrokiem w poszukiwaniu konkretnych wskazówek, zupełnie jak przy przeglądaniu tablicy ogłoszeń albo menu w restauracji.',
    sections: [
      {
        heading:
          '1. Wzorzec litery F — jak wzrok ślizga się po dłuższych opisach usług i poradnikach',
        body:
          'Kiedy odwiedzający wchodzi na podstronę z opisem konkretnej usługi albo otwiera artykuł poradnikowy, jego spojrzenie układa się najczęściej w kształt dużej litery F. Najpierw przebiega poziomo wzdłuż samej góry ekranu, czytając główny tytuł, następnie zjeżdża nieco niżej i sprawdza drugi krótki pasek w poziomie, a potem przesuwa się już głównie wzdłuż lewej krawędzi tekstu w dół, wyłapując początki kolejnych nagłówków. Wyobraź sobie przeglądanie spisu treści w książce: patrzysz na pierwsze słowa każdego wiersza, żeby szybko ocenić, czy dany rozdział Cię dotyczy. Jeśli najważniejsze informacje o zakresie usług czy widełkach cenowych schowasz w samym środku długiego, zbitego bloku tekstu, spora część zabieganych osób na smartfonie po prostu je przeoczy.',
      },
      {
        heading:
          '2. Wzorzec litery Z — jak naturalnie oglądamy przejrzyste strony główne',
        body:
          'Na bardziej otwartych stronach głównych, gdzie jest więcej powietrza, zdjęć i wyraźnych sekcji, wzrok człowieka porusza się zazwyczaj po ścieżce przypominającej literę Z. Zaczyna w lewym górnym rogu od nazwy lub znaku firmy, przechodzi w prawo do prostego menu i przycisku rozmowy telefonicznej, następnie biegnie po przekątnej przez główne zdanie wyjaśniające, w czym pomagasz, a na końcu zatrzymuje się w prawym dolnym rogu na wyraźnym przycisku działania. Znając ten naturalny nawyk ludzkiego oka, układamy najważniejsze elementy dokładnie w tych miejscach, na których spojrzenie zatrzymuje się bez żadnego wysiłku.',
      },
      {
        heading:
          '3. Jak ułożyć treść na stronie, żeby szybkie spojrzenie zamieniało się w spokojną rozmowę?',
        body:
          'Zamiast długich ścian gęstego tekstu lepiej sprawdzają się jasne, konkretne nagłówki zaczynające się od najważniejszego słowa, przejrzyste odstępy między akapitami oraz wyraźny podział na spokojne sekcje. Pomyśl o dobrze ułożonej gazecie albo czytelnej ulotce informacyjnej: od razu widzisz nagłówek, pod nim dwa lub trzy zrozumiałe zdania wyjaśnienia, a obok wyraźny numer telefonu. Dzięki temu klient w Rzeszowie czy w Twojej okolicy w ciągu kilku sekund rozumie, czym dokładnie się zajmujesz, komu pomagasz oraz jak może bezpiecznie wysłać krótkie zapytanie.',
      },
      {
        heading:
          '4. Przejrzyste skanowanie wzrokiem a wygoda dla każdego człowieka (WCAG 2.2 AA)',
        body:
          'Logiczny układ nagłówków, mocny kontrast między literami a tłem oraz spokojne odstępy między wierszami ułatwiają życie nie tylko zabieganym osobom przeglądającym ofertę na małym ekranie telefonu w biegu. Dokładnie z tych samych nagłówków i punktów zaczepienia korzystają osoby niewidome używające programów czytających ekran na głos, seniorzy oraz osoby mające trudności z dłuższym skupieniem wzroku — dzięki czemu strona naturalnie spełnia zasady dostępności WCAG 2.2 AA. Dopracowanie takiego przejrzystego, lekkiego i przyjaznego układu od zera wymaga cierpliwości i nie jest tak proste, jak wrzucenie długiego tekstu w gotowy szablon — ale sprawia, że Twoja oferta przemawia do każdego odwiedzającego od pierwszej chwili.',
      },
    ],
  },
};
