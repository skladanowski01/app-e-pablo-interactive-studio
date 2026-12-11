// src/data/blog/posts/subtelna-animacja-w-designie-przyciaga-uwage-wcag.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const subtelnaAnimacjaWDesigniePost: BlogPost = {
  slug: 'subtelna-animacja-w-designie-przyciaga-uwage-wcag',
  title:
    'Subtelny ruch w wyglądzie strony internetowej — dlaczego gdy jest spokojny, przyciąga uwagę i pomaga klientowi?',
  excerpt:
    'Dobrze wyważona animacja na stronie nie krzyczy i nie męczy wzroku — działa jak dyskretny, uprzejmy gest dłonią wskazujący najważniejszy przycisk kontaktu. Zobacz na prostych przykładach z codziennego życia, jak zaplanować ruch na witrynie, aby budował zaufanie i nie psuł szybkości ani wygody WCAG 2.2 AA.',
  category: 'Projektowanie UI/UX',
  date: '2025-10-17',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Ludzkie oko jest od natury bardzo wyczulone na ruch — nawet delikatne poruszenie liścia za oknem albo łagodne rozjaśnienie punktu na ekranie natychmiast przyciąga nasze spojrzenie. W tworzeniu stron internetowych dla małych firm ta naturalna cecha może być albo Twoim cichym sprzymierzeńcem, albo źródłem rozdrażnienia odwiedzającego. Wszystko zależy od tego, czy ruch na ekranie jest spokojny, krótki i celowy, czy też hałaśliwy, nachalny i przesadzony.',
    sections: [
      {
        heading:
          '1. Jak spokojny, subtelny ruch prowadzi wzrok klienta po najważniejszych miejscach oferty?',
        body:
          'Kiedy odwiedzający przesuwa kursor nad kartą opisującą konkretną usługę, otwiera odpowiedź na często zadawane pytanie albo sprawdza przybliżone koszty w prostym liczniku, delikatne rozjaśnienie obramowania czy płynne odsłonięcie tekstu potwierdza cicho, że strona reaguje na jego dotyk. Przypomina to eleganckie podświetlenie półki w zadbanym salonie albo dyskretny gest doradcy wskazującego palcem właściwą pozycję w cenniku. Taki niewielki ruch daje poczucie starannego, rzemieślniczego wykonania i naturalnie kieruje wzrok ku przyciskowi rozmowy telefonicznej lub formularza — bez odrywania uwagi od spokojnego czytania treści.',
      },
      {
        heading:
          '2. Wyraźna różnica między ruchem, który pomaga, a ozdobnikami, które męczą i irytują',
        body:
          'Dobrze zaprojektowana animacja trwa zazwyczaj zaledwie ułamek sekundy (około dwustu do czterystu milisekund), porusza się płynnie bez gwałtownych szarpnięć i całkowicie zatrzymuje się w chwili, gdy człowiek zaczyna czytać tekst. Z kolei nachalne sztuczki — takie jak podskakujące bez przerwy przyciski „Zadzwoń teraz!”, obracające się w kółko zdjęcia, migające napisy promocyjne czy akapity wjeżdżające z opóźnieniem przy każdym przesunięciu palca na telefonie — wywołują szybkie zmęczenie oczu, przypominają krzykliwy jarmark i podkopują zaufanie do firmy w Rzeszowie czy w Twojej okolicy.',
      },
      {
        heading:
          '3. Szacunek dla wrażliwości wzroku, błędnika i ustawień dostępności WCAG 2.2 AA',
        body:
          'Projektując subtelne przejścia na stronie, zawsze kierujemy się zasadami dostępności WCAG 2.2 AA, które chronią komfort i zdrowie każdego odwiedzającego. Unikamy gwałtownego migotania oraz wielkich, wirujących teł mogących wywoływać zawroty głowy u osób z wrażliwym błędnikiem, a jednocześnie szanujemy wbudowane w każdy nowoczesny smartfon i komputer ustawienie „Ogranicz ruch” (prefers-reduced-motion). Gdy odwiedzający włączy w swoim telefonie tryb spokoju, strona automatycznie wyłącza wszelkie pływające efekty i pokazuje czysty, nieruchomy układ z mocnym kontrastem liter wygodnym również dla seniorów i osób słabowidzących.',
      },
      {
        heading:
          '4. Lekki kod animacji oznacza brak spadku szybkości na smartfonie (95+ punktów Google)',
        body:
          'Ciężkie skrypty ruchomych dodatków z gotowych szablonów potrafią mocno rozgrzać procesor telefonu, szybko rozładować baterię klienta i wyraźnie obniżyć wynik strony w darmowych testach szybkości Google. Gdy jednak budujemy witrynę od podstaw w nowoczesnych, lekkich technologiach (React i Next.js) i korzystamy ze starannie zoptymalizowanych grafik wektorowych oraz płynnych przejść, strona pozostaje lekka jak piórko, otwiera się w ułamku sekundy w zielonej strefie powyżej dziewięćdziesięciu pięciu punktów i chroni formularz kontaktowy szyfrowaniem niczym zaklejona koperta. Dopracowanie tak wyważonego ruchu od zera wymaga cierpliwości i nie jest tak proste, jak kliknięcie gotowego szablonu — ale sprawia, że Twoja strona robi spokojne, nowoczesne wrażenie na każdym urządzeniu.',
      },
    ],
  },
};
