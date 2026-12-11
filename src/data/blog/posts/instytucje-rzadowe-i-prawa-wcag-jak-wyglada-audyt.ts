// src/data/blog/posts/instytucje-rzadowe-i-prawa-wcag-jak-wyglada-audyt.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const instytucjeRzadoweAudytyWcagPost: BlogPost = {
  slug: 'instytucje-rzadowe-i-prawa-wcag-jak-wyglada-audyt',
  title:
    'Instytucje publiczne, zamówienia urzędowe i zasady dostępności (WCAG) — jak w praktyce wygląda sprawdzanie strony?',
  excerpt:
    'Startujesz w przetargu, współpracujesz z urzędem albo prowadzisz instytucję publiczną? Zobacz na prostych przykładach z codziennego życia, czego wymagają przepisy o dostępności stron, jak krok po kroku przebiega jej sprawdzanie i co dokładnie zawiera gotowy raport.',
  category: 'WCAG 2.2 AA',
  date: '2026-04-23',
  readTime: '9 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Dostępność cyfrowa w sektorze publicznym to w Polsce nie tylko dobra wola czy miły gest, lecz jasny obowiązek wynikający z ustawy. Niezależnie od tego, czy odpowiadasz za stronę urzędu gminy, szkoły, przychodni czy domu kultury, czy jako prywatna firma przygotowujesz serwis realizowany w ramach zamówienia publicznego — witryna powinna być tak samo otwarta i wygodna dla każdego obywatela, w tym dla seniorów, osób niewidomych, słabowidzących oraz osób korzystających z samej klawiatury.',
    sections: [
      {
        heading:
          '1. Czego wymagają przepisy od instytucji publicznych oraz firm realizujących zlecenia urzędowe?',
        body:
          'Polska ustawa o dostępności cyfrowej zobowiązuje wszystkie podmioty publiczne — między innymi urzędy gmin i miast, starostwa, szpitale, przychodnie, szkoły, uczelnie, instytucje kultury oraz organizacje realizujące zadania publiczne — do prowadzenia stron internetowych i aplikacji mobilnych zgodnych z międzynarodowymi zasadami dostępności WCAG na poziomie AA. Wymóg ten obejmuje również zewnętrzne firmy i wykonawców, którzy budują nowe serwisy lub portale w ramach zamówień publicznych w Rzeszowie, na Podkarpaciu czy w całym kraju. Działa to dokładnie tak samo jak przy odbiorze nowego budynku urzędowego: oprócz ładnych ścian musi być równy podjazd, wyraźne oznaczenia pięter i szerokie drzwi, żeby żaden mieszkaniec nie został zatrzymany na schodach.',
      },
      {
        heading:
          '2. Deklaracja dostępności i prawo każdego mieszkańca do zgłoszenia napotkanej bariery',
        body:
          'Każda strona internetowa podmiotu publicznego musi posiadać opublikowaną w widocznym miejscu oraz regularnie aktualizowaną Deklarację Dostępności. To prosty, uporządkowany dokument, w którym właściciel serwisu uczciwie informuje, w jakim stopniu witryna spełnia wymogi dostępności, wskazuje ewentualne elementy wymagające jeszcze poprawy oraz podaje dane kontaktowe osoby odpowiedzialnej za pomoc mieszkańcom. Każdy obywatel ma prawo zgłosić napotkaną przeszkodę na stronie — na przykład nieczytelny dokument albo formularz, którego nie da się obsłużyć bez myszki — a w przypadku uporczywego lekceważenia obowiązków instytucja naraża się na nadzór państwowy i kary finansowe.',
      },
      {
        heading:
          '3. Jak krok po kroku przebiega rzetelne sprawdzanie strony (audyt dostępności)?',
        body:
          'Pokusa sprawdzenia całej witryny w minutę za pomocą darmowego skanera w internecie jest zupełnie zrozumiała, ale takie narzędzia wyłapują zazwyczaj zaledwie około dwudziestu pięciu do trzydziestu procent błędów. Maszyna nie potrafi przecież ocenić, czy opis zdjęcia rzeczywiście oddaje to, co widać na fotografii, ani czy formularz da się spokojnie wypełnić i wysłać bez irytacji. Rzetelny audyt zgodny ze standardem WCAG 2.2 AA to przede wszystkim uważna praca człowieka: przejście całej strony od góry do dołu wyłącznie za pomocą klawiatury bez dotykania myszki, odsłuchanie witryny w programach czytających ekran na głos dla osób niewidomych (takich jak NVDA czy VoiceOver), pomiar kontrastu napisów i ramek pól, sprawdzenie zachowania układu po dwukrotnym powiększeniu liter oraz kontrola załączonych plików PDF.',
      },
      {
        heading:
          '4. Co otrzymujesz po zakończeniu sprawdzania? Konkretny przewodnik naprawczy zamiast suchej teorii',
        body:
          'Efektem rzetelnego sprawdzenia strony jest przejrzysty raport z audytu WCAG 2.2 AA — napisany spokojnym, zrozumiałym językiem dokument, który wskazuje dokładnie, na jakiej podstronie występuje bariera, komu utrudnia ona załatwienie sprawy oraz jak krok po kroku poprawić dany element w budowie strony. Na podstawie takiego uporządkowanego spisu programista może sprawnie wprowadzić potrzebne poprawki, a instytucja lub wykonawca zyskuje rzetelną podstawę do zaktualizowania Deklaracji Dostępności. Przeprowadzenie takiego badania i usunięcie barier od zera wymaga cierpliwości, dokładności i nie jest tak proste, jak uruchomienie szybkiego automatu — ale daje pewność, że serwis publiczny naprawdę służy każdemu obywatelowi.',
      },
    ],
  },
};
