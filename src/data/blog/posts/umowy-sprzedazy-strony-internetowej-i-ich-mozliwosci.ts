// src/data/blog/posts/umowy-sprzedazy-strony-internetowej-i-ich-mozliwosci.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const umowySprzedazyStronyWwwPost: BlogPost = {
  slug: 'umowy-sprzedazy-strony-internetowej-i-ich-mozliwosci',
  title:
    'Umowy na stworzenie i przekazanie strony internetowej — jakie masz możliwości i na co spokojnie zwrócić uwagę?',
  excerpt:
    'Umowa między firmami, umowa o dzieło, pełne przeniesienie praw autorskich czy zwykła licencja? Zobacz na prostych przykładach z codziennego życia, jak bezpiecznie rozliczyć wykonanie strony internetowej i upewnić się, że witryna po zapłacie należy w pełni do Ciebie.',
  category: 'Prawo i bezpieczeństwo',
  date: '2025-10-10',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Zamawiając stronę internetową dla swojej firmy, warto zadbać o prostą, przejrzystą umowę na piśmie lub w formie elektronicznej — nie po to, by zakładać złą wolę drugiej strony, lecz po to, aby od pierwszego dnia każdy wiedział, za co płaci, kiedy witryna będzie gotowa i komu przysługują do niej pełne prawa po uregulowaniu rachunku. Przypomina to spisanie jasnych ustaleń przed remontem mieszkania albo zamówieniem mebli na wymiar: daje spokój głowy obu stronom i chroni przed nieporozumieniami na finiszu.',
    sections: [
      {
        heading:
          '1. Najczęstsze formy rozliczenia: współpraca między firmami, umowa o dzieło oraz pośrednictwo',
        body:
          'Jeśli zarówno Ty, jak i wykonawca prowadzicie własną działalność gospodarczą, naturalnym i najprostszym wyborem jest umowa o wykonanie strony internetowej rozliczana zwykłą fakturą między firmami (B2B). Gdy zlecenie przygotowuje twórca działający bez zarejestrowanej firmy lub rozliczający pojedynczy autorski projekt, stosuje się najczęściej umowę o dzieło z zapisem o przekazaniu praw autorskich albo bezpieczne rozliczenie przez sprawdzone serwisy dla wolnych strzelców (takie jak Useme), które wystawiają zamawiającemu pełną fakturę VAT do wrzucenia w koszty firmy.',
      },
      {
        heading:
          '2. Pełne przeniesienie praw autorskich a zwykła licencja — różnica, o której warto pamiętać',
        body:
          'To zdecydowanie najważniejszy punkt każdej umowy dotyczącej strony internetowej. Przeniesienie majątkowych praw autorskich (które następuje zazwyczaj z chwilą opłacenia końcowej kwoty) oznacza, że po odbiorze stajesz się pełnoprawnym właścicielem zarówno wyglądu strony, jak i napisanego od podstaw kodu — możesz swobodnie przenosić witrynę na dowolny serwer, dopisywać kolejne zakładki i powierzyć jej dalszą opiekę komu zechcesz. Z kolei zwykła licencja przypomina długoterminowy najem mieszkania: daje prawo do korzystania ze strony wyłącznie na określonych warunkach i często wiąże Cię z jednym dostawcą na lata, dlatego przy stronie firmowej na własność zawsze warto zadbać o pełne przekazanie praw.',
      },
      {
        heading:
          '3. Jasny zakres prac, płatność podzielona na spokojne etapy i czas na uwagi',
        body:
          'Uczciwie spisana umowa jasno określa prostym językiem, ile podstron obejmuje zamówienie, czy w cenie znajduje się odchudzenie strony pod zieloną strefę szybkości Google (95+ punktów), dostosowanie wygody i kontrastu dla seniorów oraz osób słabowidzących (zgodnie z zasadami dostępności WCAG 2.2 AA), podstawowe ustawienia pod wyszukiwarkę oraz zabezpieczenie formularza szyfrowaniem niczym zaklejona koperta. Bezpiecznym rozwiązaniem dla obu stron jest podział płatności na dwa lub trzy spokojne etapy — na przykład niewielka zaliczka na rozpoczęcie prac, kolejna część po zaakceptowaniu układu i wyglądu oraz rozliczenie końcowe dopiero po uruchomieniu gotowej strony.',
      },
      {
        heading:
          '4. Własny adres w sieci i miejsce na serwerze zarejestrowane na Twoje dane od pierwszego dnia',
        body:
          'Niezależnie od tego, jaką formę umowy wybierzesz na start w Rzeszowie, na Podkarpaciu czy w dowolnym innym miejscu w Polsce, pilnuj jednej prostej zasady: nazwa strony w internecie (domena) oraz miejsce na serwerze (hosting) powinny być od samego początku zarejestrowane na Twoje imię i nazwisko lub dane Twojej firmy, a nie na konto wykonawcy. Dzięki temu zachowujesz pełną niezależność i bezpośredni dostęp do swojego adresu w sieci w każdej sytuacji. Dopracowanie takiej własnej strony od zera (w nowoczesnych technologiach React i Next.js) oraz uporządkowanie wszystkich formalności krok po kroku wymaga cierpliwości i nie jest tak szybkie, jak kliknięcie gotowego szablonu — ale daje Ci pełny spokój i pewną własność na lata.',
      },
    ],
  },
};
