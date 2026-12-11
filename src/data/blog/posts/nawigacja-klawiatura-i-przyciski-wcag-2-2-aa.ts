// src/data/blog/posts/nawigacja-klawiatura-i-przyciski-wcag-2-2-aa.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const nawigacjaKlawiaturaWcagPost: BlogPost = {
  slug: 'nawigacja-klawiatura-i-przyciski-wcag-2-2-aa',
  title:
    'Dlaczego obsługa strony samą klawiaturą i wygodne przyciski są tak ważne w zasadach dostępności WCAG 2.2 AA?',
  excerpt:
    'Wyobraź sobie korzystanie z internetu bez używania myszki — wyłącznie za pomocą klawisza Tab, strzałek oraz Enter. Zobacz na prostych przykładach z codziennego życia, komu służy pełna obsługa strony klawiaturą i dlaczego wyraźna obwódka wokół aktywnego przycisku otwiera drzwi każdemu klientowi.',
  category: 'WCAG 2.2 AA',
  date: '2026-01-29',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Większość z nas na co dzień przegląda strony internetowe myszką przy biurku albo przesuwa ekran palcem na smartfonie. Tymczasem dla tysięcy ludzi jedynym pewnym sposobem poruszania się po sieci jest zwykła klawiatura komputerowa albo specjalne duże przyciski zastępujące klawiaturę. W zasadach dostępności WCAG 2.2 AA prosty sprawdzian „odłóż myszkę na bok i spróbuj wysłać wiadomość przez stronę samą klawiaturą” należy do najważniejszych prób uczciwego wykonania witryny.',
    sections: [
      {
        heading:
          '1. Kto na co dzień korzysta ze stron internetowych bez używania myszki?',
        body:
          'Z samej klawiatury korzystają przede wszystkim osoby niewidome oraz słabowidzące, którym trudno trafić małą strzałką kursora w drobny napis na ekranie, ale również seniorzy oraz osoby z trudnościami w precyzyjnym ruchu dłoni — na przykład przy drżeniu rąk, po przebytym udarze czy choćby ze złamaną ręką w gipsie. W ten sam sposób z sieci korzystają ludzie sterujący komputerem za pomocą pojedynczych dużych przycisków, a także osoby pracujące szybko na klawiaturze w biurze. Jeśli menu oferty albo formularz kontaktowy na Twojej stronie nie reaguje na klawisze Tab, Enter oraz Escape, taki odwiedzający zostaje przed zamkniętymi drzwiami i nie może zapytać o usługę.',
      },
      {
        heading:
          '2. Wyraźna ramka wokół aktywnego miejsca — czyli drogowskaz dla osoby bez myszki',
        body:
          'Kiedy naciskasz na klawiaturze klawisz Tab, przechodzisz po kolei przez wszystkie odnośniki, pola do wpisywania imienia czy numeru telefonu oraz przyciski na stronie. Aby człowiek korzystający z klawiatury wiedział, na którym dokładnie polu akurat stoi, aktywny element musi mieć wokół siebie wyraźną, dobrze widoczną obwódkę o mocnym kontraście (nazywaną fokusem). Wyobraź sobie chodzenie po dużym sklepie po zmroku bez włączonej latarki — niby wiesz, że gdzieś tam są regały, ale nie masz pojęcia, przed którym stoisz. W wielu pośpiesznie składanych szablonach ta obwódka bywa celowo wyłączana, ponieważ ktoś uznał ją za zbędną ozdobę — odbierając tym samym osobom bez myszki możliwość spokojnego poruszania się po ofercie.',
      },
      {
        heading:
          '3. Brak pułapek klawiaturowych oraz zasłaniania przycisków przez paski na ekranie',
        body:
          'Zdarza się na niedopracowanych witrynach, że osoba naciskająca klawisz Tab wpada w wyskakujące okienko zapisu na wiadomości albo w mapę dojazdu i żadnym klawiszem nie potrafi z niego wyjść — przypomina to zatrzaśnięte drzwi bez klamki od środka, przez co trzeba zamykać całą przeglądarkę. Zasady WCAG 2.2 AA pilnują również tego, aby przycisk, na którym akurat stoi odwiedzający, nie chował się całkowicie pod przyklejonym u góry paskiem menu ani pod komunikatem o ciasteczkach na dole ekranu, dzięki czemu człowiek zawsze widzi, w co zaraz kliknie.',
      },
      {
        heading:
          '4. Prawdziwe przyciski w budowie strony oraz wygoda również na ekranie telefonu',
        body:
          'Częstym błędem przy szybkim składaniu stron z gotowców jest udawanie przycisku za pomocą zwykłego kolorowego prostokąta z napisem. Dla myszki taki prostokąt wydaje się działać, ale klawiatura oraz program czytający ekran osobom niewidomym całkowicie go pomijają i traktują jak zwykły kawałek tła. Rzetelnie zaprogramowany przycisk od podstaw reaguje zarówno na dotknięcie palcem na małym ekranie smartfona, jak i na kliknięcie myszką oraz naciśnięcie klawisza Enter lub spacji, a dodatkowo ma odpowiednią wielkość i odstęp, żeby wygodnie trafić w niego kciukiem. Dopracowanie wszystkich tych szczegółów od zera wymaga cierpliwości, przetestowania całej strony bez myszki i nie jest tak proste, jak kliknięcie gotowego szablonu — ale sprawia, że Twoja firma w Rzeszowie czy w Twojej okolicy naprawdę wita każdego klienta.',
      },
    ],
  },
};
