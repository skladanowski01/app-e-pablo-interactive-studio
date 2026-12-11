// src/components/blog/BlogPostAnimation.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';

export function AnimationSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-64 my-10 border animate-pulse rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)]"
    />
  );
}

const ANIMATION_REGISTRY: Record<string, React.ComponentType> = {
  'burza-mozgow-podczas-planowania-strony-internetowej': dynamic(
    () =>
      import(
        './animations/burza-mozgow-podczas-planowania-strony-internetowej'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'co-jest-filarem-wydajnosci-strony-internetowej': dynamic(
    () =>
      import('./animations/co-jest-filarem-wydajnosci-strony-internetowej'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'co-przedsiebiorca-zyskuje-majac-strone-internetowa': dynamic(
    () =>
      import(
        './animations/co-przedsiebiorca-zyskuje-majac-strone-internetowa'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'co-to-jest-google-lighthouse-audyt-strony': dynamic(
    () => import('./animations/co-to-jest-google-lighthouse-audyt-strony'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'co-to-jest-json-ld-i-dlaczego-wordpress-tego-nie-ma': dynamic(
    () =>
      import(
        './animations/co-to-jest-json-ld-i-dlaczego-wordpress-tego-nie-ma'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'co-to-jest-schema-org-i-dlaczego-sie-ja-buduje': dynamic(
    () =>
      import('./animations/co-to-jest-schema-org-i-dlaczego-sie-ja-buduje'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'co-to-jest-ui-projektowanie-interfejsu-strony': dynamic(
    () =>
      import('./animations/co-to-jest-ui-projektowanie-interfejsu-strony'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'co-to-jest-ux-wygoda-uzytkownika-na-stronie': dynamic(
    () =>
      import('./animations/co-to-jest-ux-wygoda-uzytkownika-na-stronie'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czeste-problemy-klient-projektant-w-procesie-projektowym': dynamic(
    () =>
      import(
        './animations/czeste-problemy-klient-projektant-w-procesie-projektowym'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czy-ai-zastapi-programiste-i-budowanie-strony-internetowej': dynamic(
    () =>
      import(
        './animations/czy-ai-zastapi-programiste-i-budowanie-strony-internetowej'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czy-strona-one-page-sie-pozycjonuje-seo': dynamic(
    () => import('./animations/czy-strona-one-page-sie-pozycjonuje-seo'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czy-strony-i-tresci-ai-sie-pozycjonuja-google': dynamic(
    () =>
      import('./animations/czy-strony-i-tresci-ai-sie-pozycjonuja-google'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czy-warto-korzystac-z-ai-budujac-strone-wady-i-zalety': dynamic(
    () =>
      import(
        './animations/czy-warto-korzystac-z-ai-budujac-strone-wady-i-zalety'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czy-warto-na-start-zakladac-strone-internetowa': dynamic(
    () =>
      import('./animations/czy-warto-na-start-zakladac-strone-internetowa'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czy-warto-prowadzic-blog-firmowy-rozwoj-i-dzielenie-sie-wiedza': dynamic(
    () =>
      import(
        './animations/czy-warto-prowadzic-blog-firmowy-rozwoj-i-dzielenie-sie-wiedza'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czy-wordpress-dba-o-standardy-wcag-i-seo': dynamic(
    () => import('./animations/czy-wordpress-dba-o-standardy-wcag-i-seo'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czym-jest-finalny-produkt-przy-tworzeniu-strony-www': dynamic(
    () =>
      import(
        './animations/czym-jest-finalny-produkt-przy-tworzeniu-strony-www'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czym-jest-pagespeed-insights-jak-czytac-wyniki': dynamic(
    () =>
      import('./animations/czym-jest-pagespeed-insights-jak-czytac-wyniki'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czym-jest-przerost-formy-nad-trescia-w-projektowaniu-stron': dynamic(
    () =>
      import(
        './animations/czym-jest-przerost-formy-nad-trescia-w-projektowaniu-stron'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czym-jest-react-proste-wyjasnienie-dla-klienta': dynamic(
    () =>
      import('./animations/czym-jest-react-proste-wyjasnienie-dla-klienta'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czym-jest-seo-prosty-przewodnik-dla-firm': dynamic(
    () => import('./animations/czym-jest-seo-prosty-przewodnik-dla-firm'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'czym-jest-wordpress-zalety-i-ograniczenia-dla-firmy': dynamic(
    () =>
      import(
        './animations/czym-jest-wordpress-zalety-i-ograniczenia-dla-firmy'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'dlaczego-bezpieczenstwo-w-sieci-jest-wazne-react-vs-wordpress': dynamic(
    () =>
      import(
        './animations/dlaczego-bezpieczenstwo-w-sieci-jest-wazne-react-vs-wordpress'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'dlaczego-kontrast-jest-wazny-pod-wcag-2-2-aa': dynamic(
    () => import('./animations/dlaczego-kontrast-jest-wazny-pod-wcag-2-2-aa'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'dlaczego-react-jest-lepszy-dla-seo-niz-wordpress': dynamic(
    () =>
      import('./animations/dlaczego-react-jest-lepszy-dla-seo-niz-wordpress'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'dlaczego-strona-internetowa-jest-wazna-dla-biznesu-dzisiaj': dynamic(
    () =>
      import(
        './animations/dlaczego-strona-internetowa-jest-wazna-dla-biznesu-dzisiaj'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'dlaczego-strona-multi-page-pozycjonuje-sie-lepiej': dynamic(
    () =>
      import(
        './animations/dlaczego-strona-multi-page-pozycjonuje-sie-lepiej'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'dlaczego-strona-na-telefonie-wyglada-inaczej-rwd-wcag': dynamic(
    () =>
      import(
        './animations/dlaczego-strona-na-telefonie-wyglada-inaczej-rwd-wcag'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'dlaczego-taki-sam-produkt-u-konkurenta-sprzedaje-sie-lepiej': dynamic(
    () =>
      import(
        './animations/dlaczego-taki-sam-produkt-u-konkurenta-sprzedaje-sie-lepiej'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'dostepnosc-cyfrowa-wcag-2-2-aa-dla-kazdego': dynamic(
    () => import('./animations/dostepnosc-cyfrowa-wcag-2-2-aa-dla-kazdego'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'duza-galeria-zdjec-a-green-95-pagespeed-i-dobre-seo': dynamic(
    () =>
      import(
        './animations/duza-galeria-zdjec-a-green-95-pagespeed-i-dobre-seo'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'filary-architektury-strony-internetowej-dlaczego-tak': dynamic(
    () =>
      import(
        './animations/filary-architektury-strony-internetowej-dlaczego-tak'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'ile-firm-korzysta-ze-stron-internetowych-statystyki-globalne': dynamic(
    () =>
      import(
        './animations/ile-firm-korzysta-ze-stron-internetowych-statystyki-globalne'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'ile-kosztuje-utrzymanie-strony-www-rocznie': dynamic(
    () => import('./animations/ile-kosztuje-utrzymanie-strony-www-rocznie'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'ile-pomyslow-mozna-odpuscic-zeby-powstal-jeden-wazny': dynamic(
    () =>
      import(
        './animations/ile-pomyslow-mozna-odpuscic-zeby-powstal-jeden-wazny'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'ile-trwa-proces-kreowania-marki-realistyczny-harmonogram': dynamic(
    () =>
      import(
        './animations/ile-trwa-proces-kreowania-marki-realistyczny-harmonogram'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'ilosc-zdjec-wideo-animacji-obciaza-gpu-i-cpu-telefonu': dynamic(
    () =>
      import(
        './animations/ilosc-zdjec-wideo-animacji-obciaza-gpu-i-cpu-telefonu'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'inspiracje-a-kopiowanie-prawa-autorskie-strona-www': dynamic(
    () =>
      import(
        './animations/inspiracje-a-kopiowanie-prawa-autorskie-strona-www'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'instytucje-rzadowe-i-prawa-wcag-jak-wyglada-audyt': dynamic(
    () =>
      import('./animations/instytucje-rzadowe-i-prawa-wcag-jak-wyglada-audyt'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'jak-google-rozpoznaje-czy-strona-jest-generowana-w-ai': dynamic(
    () =>
      import(
        './animations/jak-google-rozpoznaje-czy-strona-jest-generowana-w-ai'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'jak-planowanie-wplywa-na-proces-od-mysli-do-produktu': dynamic(
    () =>
      import(
        './animations/jak-planowanie-wplywa-na-proces-od-mysli-do-produktu'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'jak-przygotowac-teksty-i-zdjecia-na-pierwsza-strone': dynamic(
    () =>
      import(
        './animations/jak-przygotowac-teksty-i-zdjecia-na-pierwsza-strone'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'jak-uzytkownicy-czytaja-i-skanuja-strony-internetowe': dynamic(
    () =>
      import(
        './animations/jak-uzytkownicy-czytaja-i-skanuja-strony-internetowe'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'jaki-wplyw-ma-prowadzenie-bloga-na-seo-widocznosc-google': dynamic(
    () =>
      import(
        './animations/jaki-wplyw-ma-prowadzenie-bloga-na-seo-widocznosc-google'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'jakie-sa-trendy-stron-internetowych-co-naprawde-dziala': dynamic(
    () =>
      import(
        './animations/jakie-sa-trendy-stron-internetowych-co-naprawde-dziala'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'kazdy-moze-byc-twoim-klientem-dlaczego-wcag-sie-oplaca': dynamic(
    () =>
      import(
        './animations/kazdy-moze-byc-twoim-klientem-dlaczego-wcag-sie-oplaca'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'kiedy-najlepiej-zalozyc-firme-dzialalnosc-nierejestrowana-ulga-na-start': dynamic(
    () =>
      import(
        './animations/kiedy-najlepiej-zalozyc-firme-dzialalnosc-nierejestrowana-ulga-na-start'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'kolejnosc-projektowania-strony-internetowej-krok-po-kroku': dynamic(
    () =>
      import(
        './animations/kolejnosc-projektowania-strony-internetowej-krok-po-kroku'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'lekkie-strony-na-smartfonie-szybkosc-i-seo': dynamic(
    () => import('./animations/lekkie-strony-na-smartfonie-szybkosc-i-seo'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'na-co-zwrocic-uwage-pod-katem-seo-checklista': dynamic(
    () =>
      import('./animations/na-co-zwrocic-uwage-pod-katem-seo-checklista'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'nawigacja-klawiatura-i-przyciski-wcag-2-2-aa': dynamic(
    () => import('./animations/nawigacja-klawiatura-i-przyciski-wcag-2-2-aa'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'nie-roztrwaniaj-pieniedzy-na-reklame-tanie-sposoby-promocji': dynamic(
    () =>
      import(
        './animations/nie-roztrwaniaj-pieniedzy-na-reklame-tanie-sposoby-promocji'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'one-page-czy-multi-page-roznice-wady-i-zalety': dynamic(
    () =>
      import('./animations/one-page-czy-multi-page-roznice-wady-i-zalety'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'pagespeed-insights-95-punktow-szybkosc-strony': dynamic(
    () =>
      import('./animations/pagespeed-insights-95-punktow-szybkosc-strony'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'pieniadze-to-nie-wszystko-jak-tanio-zrobic-cos-dobrego-na-stronie': dynamic(
    () =>
      import(
        './animations/pieniadze-to-nie-wszystko-jak-tanio-zrobic-cos-dobrego-na-stronie'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'pierwsza-strona-www-i-google-firma-od-zera': dynamic(
    () =>
      import('./animations/pierwsza-strona-www-i-google-firma-od-zera'),
    { loading: () => <AnimationSkeleton /> }
  ),
  'pierwsze-kroki-budowania-marki-proces-kreowania-wizerunku': dynamic(
    () =>
      import(
        './animations/pierwsze-kroki-budowania-marki-proces-kreowania-wizerunku'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'poczatek-dzialalnosci-czy-wystarczy-sama-wizytowka-google': dynamic(
    () =>
      import(
        './animations/poczatek-dzialalnosci-czy-wystarczy-sama-wizytowka-google'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'polecanie-wlasnej-strony-internetowej-jak-fizyczna-wizytowka': dynamic(
    () =>
      import(
        './animations/polecanie-wlasnej-strony-internetowej-jak-fizyczna-wizytowka'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'polski-rynek-stron-www-kilka-stron-na-ten-sam-temat-google': dynamic(
    () =>
      import(
        './animations/polski-rynek-stron-www-kilka-stron-na-ten-sam-temat-google'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'proces-pisania-kodu-strony-www-od-projektu-do-publikacji': dynamic(
    () =>
      import(
        './animations/proces-pisania-kodu-strony-www-od-projektu-do-publikacji'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'proces-projektowy-strony-internetowej-jak-wyglada': dynamic(
    () =>
      import(
        './animations/proces-projektowy-strony-internetowej-jak-wyglada'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'projektowanie-i-programowanie-pod-odsluch-dla-osob-niewidomych-wcag': dynamic(
    () =>
      import(
        './animations/projektowanie-i-programowanie-pod-odsluch-dla-osob-niewidomych-wcag'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'przeladowane-strony-animacje-filmy-reklamy-blednik-wcag': dynamic(
    () =>
      import(
        './animations/przeladowane-strony-animacje-filmy-reklamy-blednik-wcag'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'statystyki-globalne-zalet-i-wad-stron-internetowych': dynamic(
    () =>
      import(
        './animations/statystyki-globalne-zalet-i-wad-stron-internetowych'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'subtelna-animacja-w-designie-przyciaga-uwage-wcag': dynamic(
    () =>
      import(
        './animations/subtelna-animacja-w-designie-przyciaga-uwage-wcag'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'umowy-sprzedazy-strony-internetowej-i-ich-mozliwosci': dynamic(
    () =>
      import(
        './animations/umowy-sprzedazy-strony-internetowej-i-ich-mozliwosci'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'ustawa-o-dostepnosci-cyfrowej-i-eaa-kto-musi-miec-wcag': dynamic(
    () =>
      import(
        './animations/ustawa-o-dostepnosci-cyfrowej-i-eaa-kto-musi-miec-wcag'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'w-jakim-okresie-dzialania-firmy-najlepiej-zalozyc-strone-www': dynamic(
    () =>
      import(
        './animations/w-jakim-okresie-dzialania-firmy-najlepiej-zalozyc-strone-www'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'wlasny-kod-i-ui-ux-kontra-gotowe-szablony-wordpress': dynamic(
    () =>
      import(
        './animations/wlasny-kod-i-ui-ux-kontra-gotowe-szablony-wordpress'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'wlasny-oryginalny-szablon-kontra-standardowe-layouty': dynamic(
    () =>
      import(
        './animations/wlasny-oryginalny-szablon-kontra-standardowe-layouty'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
  'z-czego-klient-czasem-musi-zrezygnowac-dla-dobra-projektu': dynamic(
    () =>
      import(
        './animations/z-czego-klient-czasem-musi-zrezygnowac-dla-dobra-projektu'
      ),
    { loading: () => <AnimationSkeleton /> }
  ),
};

interface BlogPostAnimationProps {
  slug: string;
}

export function BlogPostAnimation({ slug }: BlogPostAnimationProps) {
  const SelectedAnimation = ANIMATION_REGISTRY[slug];

  if (!SelectedAnimation) return null;

  return <SelectedAnimation />;
}