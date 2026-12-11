// src/data/blog/posts/projektowanie-i-programowanie-pod-odsluch-dla-osob-niewidomych-wcag.ts
import { BlogPost, DEFAULT_BLOG_AUTHOR } from '../types';

export const odsluchDlaNiewidomychWcagPost: BlogPost = {
  slug: 'projektowanie-i-programowanie-pod-odsluch-dla-osob-niewidomych-wcag',
  title:
    'Jak przemyślane projektowanie i porządek w kodzie wpływają na odsłuch strony dla osób niewidomych (WCAG 2.2 AA)?',
  excerpt:
    'Osoby niewidome nie oglądają układu kolorów ani ramek na ekranie — słuchają porządku Twojej strony poprzez program czytający tekst na głos. Zobacz na prostych przykładach z codziennego życia, jak staranna budowa od podstaw i uczciwe opisy sprawiają, że witryna brzmi logicznie i gościnnie.',
  category: 'WCAG 2.2 AA',
  date: '2025-11-07',
  readTime: '8 min czytania',
  author: DEFAULT_BLOG_AUTHOR,
  content: {
    lead:
      'Osoba widząca otwiera stronę internetową i jednym rzutem oka zauważa duży tytuł oferty na górze, prawdziwe zdjęcie z pracy po prawej stronie oraz wyraźny przycisk kontaktu na dole ekranu. Osoba niewidoma lub mocno słabowidząca korzysta na co dzień ze specjalnego programu czytającego ekran na głos (takiego jak NVDA, JAWS czy wbudowany VoiceOver w telefonach iPhone), który odczytuje stronę linijka po linijce — dokładnie w takiej kolejności i z takimi opisami, jakie zostały zapisane w samym kodzie witryny.',
    sections: [
      {
        heading:
          '1. Logiczny układ nagłówków — jak przejrzysty spis treści w dobrze wydanej książce',
        body:
          'Człowiek korzystający z programu czytającego ekran rzadko słucha całej strony internetowej od samego początku do końca — zazwyczaj naciska jeden klawisz na klawiaturze albo wykonuje prosty gest na ekranie telefonu, aby przeskakiwać wyłącznie po kolejnych nagłówkach i szybko odnaleźć interesującą go usługę, widełki cenowe czy numer telefonu. Przypomina to przeglądanie spisu treści w książce: od razu widzisz rozdziały i wybierasz właściwy. Jeśli strona ma ułożone nagłówki w spokojnej, logicznej kolejności od głównego tytułu strony przez kolejne działy oferty, osoba niewidoma porusza się po niej błyskawicznie. Gdy jednak ktoś w gotowym szablonie udawał nagłówki wyłącznie poprzez powiększenie zwykłych liter, program czytający widzi płaską, niekończącą się ścianę tekstu bez żadnego punktu zaczepienia.',
      },
      {
        heading:
          '2. Jasne podpisy pól formularza i przycisków — koniec z komunikatem „Przycisk bez nazwy”',
        body:
          'Wyobraź sobie formularz kontaktowy na stronie lokalnego fachowca w Rzeszowie czy w Twojej okolicy, w którym podpowiedź „Wpisz swój numer telefonu” została wstawiona wyłącznie jako blady napis wewnątrz okienka, ale w budowie strony nie powiązano jej z tym polem na stałe. Kiedy osoba niewidoma przechodzi do niego klawiaturą, słyszy z głośnika jedynie suchy komunikat: „Pole edycji, puste” — i nie ma pojęcia, czy wpisać tam imię, adres e-mail czy numer telefonu. Rzetelne programowanie zgodne z zasadami dostępności WCAG 2.2 AA łączy każdy opis z właściwym polem, dba o bezpieczne szyfrowanie przesyłanej wiadomości niczym zaklejona koperta, a drobnym ikonom — takim jak słuchawka telefonu czy lupa wyszukiwania — nadaje wyraźne nazwy głosowe.',
      },
      {
        heading:
          '3. Rzeczowe opisy przy zdjęciach z pracy oraz spokojne pomijanie czystych ozdobników',
        body:
          'Każda fotografia niosąca ważną treść — na przykład zdjęcie wykonanych mebli, wyremontowanej łazienki czy uśmiechniętego właściciela przy warsztacie — powinna mieć wpisane jedno krótkie, zwyczajne zdanie opisujące, co widać na obrazku, aby program czytający mógł przekazać ten obraz głosem. Z kolei czysto ozdobne kreski, delikatne tła czy powtarzające się strzałki oznaczamy w kodzie strony tak, aby program głosowy je po cichu pominął i nie męczył odwiedzającego niepotrzebnymi komunikatami w stylu „grafika linia pozioma”.',
      },
      {
        heading:
          '4. Naturalna kolejność czytania od góry do dołu i natychmiastowe powiadomienia o błędach',
        body:
          'Czasami na pośpiesznie złożonych stronach elementy wyglądają na ekranie na ułożone w dobrej kolejności, ale w samym kodzie zostały poprzestawiane ustawieniami graficznymi — wtedy program czytający zaczyna od dolnej stopki, potem przeskakuje do formularza, a dopiero na końcu czyta główną ofertę. Równie ważne są spokojne komunikaty na żywo: gdy klient wyśle wiadomość albo przez pomyłkę ominie jedno pole w formularzu, program głosowy musi od razu poinformować go o tym jasno i uprzejmie, bez zmuszania do szukania czerwonego napisu po całym ekranie. Dopracowanie takiej lekkiej, dostępnej strony od podstaw (w nowoczesnych technologiach React i Next.js) wymaga cierpliwości, sprawdzenia całości bez patrzenia na ekran i nie jest tak proste, jak kliknięcie gotowego szablonu — ale sprawia, że Twoja firma wita każdego człowieka z prawdziwym szacunkiem.',
      },
    ],
  },
};
