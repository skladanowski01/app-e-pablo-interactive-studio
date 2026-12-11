// src/data/blog/blog.ts
import { BlogPost } from './types';

// ============================================================================
// 1. START W SIECI, KOSZTY I ZAKŁADANIE FIRMY
// ============================================================================
import { pierwszaStronaGoogleFirmaPost } from './posts/pierwsza-strona-www-i-google-firma-od-zera';
import { kiedyNajlepiejZalozycFirmePost } from './posts/kiedy-najlepiej-zalozyc-firme-dzialalnosc-nierejestrowana-ulga-na-start';
import { wJakimOkresieZalozycStronePost } from './posts/w-jakim-okresie-dzialania-firmy-najlepiej-zalozyc-strone-www';
import { czyWartoNaStartStronePost } from './posts/czy-warto-na-start-zakladac-strone-internetowa';
import { poczatekDzialalnosciWizytowkaGooglePost } from './posts/poczatek-dzialalnosci-czy-wystarczy-sama-wizytowka-google';
import { kosztUtrzymaniaStronyPost } from './posts/ile-kosztuje-utrzymanie-strony-www-rocznie';
import { pieniadzeToNieWszystkoTanioDobrzeStronaPost } from './posts/pieniadze-to-nie-wszystko-jak-tanio-zrobic-cos-dobrego-na-stronie';
import { nieRoztrwaniajPieniedzyNaReklamePost } from './posts/nie-roztrwaniaj-pieniedzy-na-reklame-tanie-sposoby-promocji';
import { przygotowanieTekstowIZdjecPost } from './posts/jak-przygotowac-teksty-i-zdjecia-na-pierwsza-strone';

// ============================================================================
// 2. STRATEGIA, MARKA I PROCES PROJEKTOWY (OD MYŚLI DO PRODUKTU)
// ============================================================================
import { pierwszeKrokiBudowaniaMarkiPost } from './posts/pierwsze-kroki-budowania-marki-proces-kreowania-wizerunku';
import { ileTrwaKreowanieMarkiPost } from './posts/ile-trwa-proces-kreowania-marki-realistyczny-harmonogram';
import { coPrzedsiebiorcaZyskujeStronaPost } from './posts/co-przedsiebiorca-zyskuje-majac-strone-internetowa';
import { dlaczegoStronaWaznaDzisiajPost } from './posts/dlaczego-strona-internetowa-jest-wazna-dla-biznesu-dzisiaj';
import { polecanieStronyJakWizytowkaPost } from './posts/polecanie-wlasnej-strony-internetowej-jak-fizyczna-wizytowka';
import { burzaMozgowPlanowanieStronyPost } from './posts/burza-mozgow-podczas-planowania-strony-internetowej';
import { jakPlanowanieWplywaNaProcesPost } from './posts/jak-planowanie-wplywa-na-proces-od-mysli-do-produktu';
import { kolejnoscProjektowaniaStronyPost } from './posts/kolejnosc-projektowania-strony-internetowej-krok-po-kroku';
import { procesProjektowyStronyPost } from './posts/proces-projektowy-strony-internetowej-jak-wyglada';
import { problemyKlientProjektantPost } from './posts/czeste-problemy-klient-projektant-w-procesie-projektowym';
import { zCzegoKlientMusiZrezygnowacPost } from './posts/z-czego-klient-czasem-musi-zrezygnowac-dla-dobra-projektu';
import { procesPisaniaKoduStronyPost } from './posts/proces-pisania-kodu-strony-www-od-projektu-do-publikacji';
import { czymJestFinalnyProduktStronyPost } from './posts/czym-jest-finalny-produkt-przy-tworzeniu-strony-www';
import { umowySprzedazyStronyWwwPost } from './posts/umowy-sprzedazy-strony-internetowej-i-ich-mozliwosci';

// ============================================================================
// 3. PROJEKTOWANIE UI/UX, ARCHITEKTURA I PSYCHOLOGIA UŻYTKOWNIKA
// ============================================================================
import { coToJestUiPost } from './posts/co-to-jest-ui-projektowanie-interfejsu-strony';
import { coToJestUxPost } from './posts/co-to-jest-ux-wygoda-uzytkownika-na-stronie';
import { jakUzytkownicySkanujaStronyPost } from './posts/jak-uzytkownicy-czytaja-i-skanuja-strony-internetowe';
import { przerostFormyNadTresciaPost } from './posts/czym-jest-przerost-formy-nad-trescia-w-projektowaniu-stron';
import { ilePomyslowMoznaOdpuscicPost } from './posts/ile-pomyslow-mozna-odpuscic-zeby-powstal-jeden-wazny';
import { subtelnaAnimacjaWDesigniePost } from './posts/subtelna-animacja-w-designie-przyciaga-uwage-wcag';
import { trendyStronInternetowychPost } from './posts/jakie-sa-trendy-stron-internetowych-co-naprawde-dziala';
import { filaryArchitekturyStronyPost } from './posts/filary-architektury-strony-internetowej-dlaczego-tak';
import { onePageCzyMultiPagePorownaniePost } from './posts/one-page-czy-multi-page-roznice-wady-i-zalety';
import { wlasnyOryginalnySzablonPost } from './posts/wlasny-oryginalny-szablon-kontra-standardowe-layouty';
import { wlasnyKodKontraWordpressPost } from './posts/wlasny-kod-i-ui-ux-kontra-gotowe-szablony-wordpress';

// ============================================================================
// 4. DOSTĘPNOŚĆ CYFROWA WCAG 2.2 AA, PRAWO I BEZPIECZEŃSTWO
// ============================================================================
import { dostepnoscWcagPost } from './posts/dostepnosc-cyfrowa-wcag-2-2-aa-dla-kazdego';
import { kazdyMozeBycKlientemWcagPost } from './posts/kazdy-moze-byc-twoim-klientem-dlaczego-wcag-sie-oplaca';
import { stronaNaTelefonieRwdWcagPost } from './posts/dlaczego-strona-na-telefonie-wyglada-inaczej-rwd-wcag';
import { dlaczegoKontrastWaznyWcagPost } from './posts/dlaczego-kontrast-jest-wazny-pod-wcag-2-2-aa';
import { nawigacjaKlawiaturaWcagPost } from './posts/nawigacja-klawiatura-i-przyciski-wcag-2-2-aa';
import { odsluchDlaNiewidomychWcagPost } from './posts/projektowanie-i-programowanie-pod-odsluch-dla-osob-niewidomych-wcag';
import { przeladowaneStronyBlednikWcagPost } from './posts/przeladowane-strony-animacje-filmy-reklamy-blednik-wcag';
import { instytucjeRzadoweAudytyWcagPost } from './posts/instytucje-rzadowe-i-prawa-wcag-jak-wyglada-audyt';
import { ustawaIEaaKtoMusiMiecWcagPost } from './posts/ustawa-o-dostepnosci-cyfrowej-i-eaa-kto-musi-miec-wcag';
import { inspiracjeAKopiowaniePrawaAutorskiePost } from './posts/inspiracje-a-kopiowanie-prawa-autorskie-strona-www';
import { bezpieczenstwoReactVsWordpressPost } from './posts/dlaczego-bezpieczenstwo-w-sieci-jest-wazne-react-vs-wordpress';

// ============================================================================
// 5. WYDAJNOŚĆ, SZYBKOŚĆ I LEKKI KOD (GREEN 95+ PAGESPEED & LIGHTHOUSE)
// ============================================================================
import { czymJestPageSpeedInsightsPost } from './posts/czym-jest-pagespeed-insights-jak-czytac-wyniki';
import { pagespeed95Post } from './posts/pagespeed-insights-95-punktow-szybkosc-strony';
import { coToJestGoogleLighthousePost } from './posts/co-to-jest-google-lighthouse-audyt-strony';
import { coJestFilaremWydajnosciStronyPost } from './posts/co-jest-filarem-wydajnosci-strony-internetowej';
import { zdjeciaWideoAnimacjeObciazenieGpuCpuPost } from './posts/ilosc-zdjec-wideo-animacji-obciaza-gpu-i-cpu-telefonu';
import { duzaGaleriaZdjecGreen95SeoPost } from './posts/duza-galeria-zdjec-a-green-95-pagespeed-i-dobre-seo';
import { lekkieStronyNaSmartfonieSeoPost } from './posts/lekkie-strony-na-smartfonie-szybkosc-i-seo';

// ============================================================================
// 6. SEO, WIDOCZNOŚĆ W GOOGLE, TECHNOLOGIA I RYNEK
// ============================================================================
import { czymJestSeoPost } from './posts/czym-jest-seo-prosty-przewodnik-dla-firm';
import { naCoZwrocicUwageSeoPost } from './posts/na-co-zwrocic-uwage-pod-katem-seo-checklista';
import { stronaOnePagePozycjonowaniePost } from './posts/czy-strona-one-page-sie-pozycjonuje-seo';
import { dlaczegoMultiPagePozycjonujeSieLepiejPost } from './posts/dlaczego-strona-multi-page-pozycjonuje-sie-lepiej';
import { polskiRynekKilkaStronGooglePost } from './posts/polski-rynek-stron-www-kilka-stron-na-ten-sam-temat-google';
import { dlaczegoProduktKonkurentaSprzedajeSieLepiejPost } from './posts/dlaczego-taki-sam-produkt-u-konkurenta-sprzedaje-sie-lepiej';
import { czymJestReactPost } from './posts/czym-jest-react-proste-wyjasnienie-dla-klienta';
import { czymJestWordpressPost } from './posts/czym-jest-wordpress-zalety-i-ograniczenia-dla-firmy';
import { reactKontraWordpressSeoPost } from './posts/dlaczego-react-jest-lepszy-dla-seo-niz-wordpress';
import { czyWordpressDbaOWcagISeoPost } from './posts/czy-wordpress-dba-o-standardy-wcag-i-seo';
import { coToJestJsonLdWordpressPost } from './posts/co-to-jest-json-ld-i-dlaczego-wordpress-tego-nie-ma';
import { coToJestSchemaOrgPost } from './posts/co-to-jest-schema-org-i-dlaczego-sie-ja-buduje';
import { czyWartoProwadzicBlogDzielenieWiedzaPost } from './posts/czy-warto-prowadzic-blog-firmowy-rozwoj-i-dzielenie-sie-wiedza';
import { wplywProwadzeniaBlogaNaSeoPost } from './posts/jaki-wplyw-ma-prowadzenie-bloga-na-seo-widocznosc-google';
import { statystykiZaletIWadStronPost } from './posts/statystyki-globalne-zalet-i-wad-stron-internetowych';
import { ileFirmKorzystaZeStronPost } from './posts/ile-firm-korzysta-ze-stron-internetowych-statystyki-globalne';

// ============================================================================
// 7. SZTUCZNA INTELIGENCJA (AI) W TWORZENIU STRON I SEO
// ============================================================================
import { czyWartoKorzystacZAiStronaPost } from './posts/czy-warto-korzystac-z-ai-budujac-strone-wady-i-zalety';
import { czyStronyAiSiePozycjonujaPost } from './posts/czy-strony-i-tresci-ai-sie-pozycjonuja-google';
import { jakGoogleRozpoznajeAiPost } from './posts/jak-google-rozpoznaje-czy-strona-jest-generowana-w-ai';
import { czyAiZastapiProgramistePost } from './posts/czy-ai-zastapi-programiste-i-budowanie-strony-internetowej';

export type {
  BlogPost,
  BlogSection,
  BlogContent,
  BlogAuthor,
} from './types';

// Uporządkowana chronologia edukacyjna (bez losowego sortowania po dacie)
export const blogPostsData: BlogPost[] = [
  // 1. Start w sieci, koszty i zakładanie firmy (9 wpisów)
  pierwszaStronaGoogleFirmaPost,
  kiedyNajlepiejZalozycFirmePost,
  wJakimOkresieZalozycStronePost,
  czyWartoNaStartStronePost,
  poczatekDzialalnosciWizytowkaGooglePost,
  kosztUtrzymaniaStronyPost,
  pieniadzeToNieWszystkoTanioDobrzeStronaPost,
  nieRoztrwaniajPieniedzyNaReklamePost,
  przygotowanieTekstowIZdjecPost,

  // 2. Strategia, marka i proces projektowy (14 wpisów)
  pierwszeKrokiBudowaniaMarkiPost,
  ileTrwaKreowanieMarkiPost,
  coPrzedsiebiorcaZyskujeStronaPost,
  dlaczegoStronaWaznaDzisiajPost,
  polecanieStronyJakWizytowkaPost,
  burzaMozgowPlanowanieStronyPost,
  jakPlanowanieWplywaNaProcesPost,
  kolejnoscProjektowaniaStronyPost,
  procesProjektowyStronyPost,
  problemyKlientProjektantPost,
  zCzegoKlientMusiZrezygnowacPost,
  procesPisaniaKoduStronyPost,
  czymJestFinalnyProduktStronyPost,
  umowySprzedazyStronyWwwPost,

  // 3. Projektowanie UI/UX, architektura i psychologia użytkownika (11 wpisów)
  coToJestUiPost,
  coToJestUxPost,
  jakUzytkownicySkanujaStronyPost,
  przerostFormyNadTresciaPost,
  ilePomyslowMoznaOdpuscicPost,
  subtelnaAnimacjaWDesigniePost,
  trendyStronInternetowychPost,
  filaryArchitekturyStronyPost,
  onePageCzyMultiPagePorownaniePost,
  wlasnyOryginalnySzablonPost,
  wlasnyKodKontraWordpressPost,

  // 4. Dostępność cyfrowa WCAG 2.2 AA, prawo i bezpieczeństwo (11 wpisów)
  dostepnoscWcagPost,
  kazdyMozeBycKlientemWcagPost,
  stronaNaTelefonieRwdWcagPost,
  dlaczegoKontrastWaznyWcagPost,
  nawigacjaKlawiaturaWcagPost,
  odsluchDlaNiewidomychWcagPost,
  przeladowaneStronyBlednikWcagPost,
  instytucjeRzadoweAudytyWcagPost,
  ustawaIEaaKtoMusiMiecWcagPost,
  inspiracjeAKopiowaniePrawaAutorskiePost,
  bezpieczenstwoReactVsWordpressPost,

  // 5. Wydajność, szybkość i lekki kod (7 wpisów)
  czymJestPageSpeedInsightsPost,
  pagespeed95Post,
  coToJestGoogleLighthousePost,
  coJestFilaremWydajnosciStronyPost,
  zdjeciaWideoAnimacjeObciazenieGpuCpuPost,
  duzaGaleriaZdjecGreen95SeoPost,
  lekkieStronyNaSmartfonieSeoPost,

  // 6. SEO, widoczność w Google, technologia i rynek (16 wpisów)
  czymJestSeoPost,
  naCoZwrocicUwageSeoPost,
  stronaOnePagePozycjonowaniePost,
  dlaczegoMultiPagePozycjonujeSieLepiejPost,
  polskiRynekKilkaStronGooglePost,
  dlaczegoProduktKonkurentaSprzedajeSieLepiejPost,
  czymJestReactPost,
  czymJestWordpressPost,
  reactKontraWordpressSeoPost,
  czyWordpressDbaOWcagISeoPost,
  coToJestJsonLdWordpressPost,
  coToJestSchemaOrgPost,
  czyWartoProwadzicBlogDzielenieWiedzaPost,
  wplywProwadzeniaBlogaNaSeoPost,
  statystykiZaletIWadStronPost,
  ileFirmKorzystaZeStronPost,

  // 7. Sztuczna inteligencja (AI) w tworzeniu stron i SEO (4 wpisy)
  czyWartoKorzystacZAiStronaPost,
  czyStronyAiSiePozycjonujaPost,
  jakGoogleRozpoznajeAiPost,
  czyAiZastapiProgramistePost,
];

export interface BlogTopicSection {
  id: string;
  title: string;
  posts: BlogPost[];
}

export const blogTopicSections: BlogTopicSection[] = [
  { id: 'start-i-firma', title: 'Start w sieci i zakładanie firmy', posts: blogPostsData.slice(0, 9) },
  { id: 'proces-i-marka', title: 'Strategia, marka i proces projektowy', posts: blogPostsData.slice(9, 23) },
  { id: 'ui-ux-architektura', title: 'Projektowanie UI/UX i architektura', posts: blogPostsData.slice(23, 34) },
  { id: 'wcag-i-bezpieczenstwo', title: 'Dostępność WCAG 2.2 AA i prawo', posts: blogPostsData.slice(34, 45) },
  { id: 'wydajnosc', title: 'Wydajność i szybkość (Green 95+)', posts: blogPostsData.slice(45, 52) },
  { id: 'seo-i-rynek', title: 'SEO, widoczność w Google i technologia', posts: blogPostsData.slice(52, 68) },
  { id: 'ai-w-webdev', title: 'Sztuczna inteligencja (AI) i przyszłość', posts: blogPostsData.slice(68, 72) },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPostsData.find((post) => post.slug === slug);
}

export function getAdjacentPosts(slug: string): {
  prev: BlogPost | undefined;
  next: BlogPost | undefined;
} {
  const index = blogPostsData.findIndex((post) => post.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: index > 0 ? blogPostsData[index - 1] : undefined,
    next: index < blogPostsData.length - 1 ? blogPostsData[index + 1] : undefined,
  };
}

export function getFeaturedPosts(limit = 6): BlogPost[] {
  return blogPostsData.slice(0, limit);
}