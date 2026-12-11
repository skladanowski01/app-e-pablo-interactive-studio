// src/data/blog/carouselTopics.ts
import { Gauge, Search, ShieldCheck, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { blogTopicSections, type BlogPost } from '@/data/blog/blog';

export type CarouselTopicId = 'seo' | 'security' | 'green95' | 'performance';

export interface CarouselTopic {
  readonly id: CarouselTopicId;
  readonly label: string;
  readonly icon: LucideIcon;
}

export const CAROUSEL_TOPICS: readonly CarouselTopic[] = [
  {
    id: 'seo',
    label: 'SEO i widoczność w Google',
    icon: Search,
  },
  {
    id: 'security',
    label: 'Bezpieczeństwo i WCAG 2.2 AA',
    icon: ShieldCheck,
  },
  {
    id: 'green95',
    label: 'Green 95+ Google Lighthouse & PageSpeed',
    icon: Gauge,
  },
  {
    id: 'performance',
    label: 'Performance, szybkość i lekki kod',
    icon: Zap,
  },
] as const;

// Dedykowane slugi dla przycisku "Green 95+" (audyty Lighthouse i PageSpeed)
const GREEN_95_SLUGS = new Set<string>([
  'czym-jest-pagespeed-insights-jak-czytac-wyniki',
  'pagespeed-insights-95-punktow-szybkosc-strony',
  'co-to-jest-google-lighthouse-audyt-strony',
  'duza-galeria-zdjec-a-green-95-pagespeed-i-dobre-seo',
]);

// Dedykowane slugi dla przycisku "Performance" (architektura, GPU/CPU, lekkie strony, React)
const PERFORMANCE_SLUGS = new Set<string>([
  'co-jest-filarem-wydajnosci-strony-internetowej',
  'ilosc-zdjec-wideo-animacji-obciaza-gpu-i-cpu-telefonu',
  'lekkie-strony-na-smartfonie-szybkosc-i-seo',
  'filary-architektury-strony-internetowej-dlaczego-tak',
  'wlasny-kod-i-ui-ux-kontra-gotowe-szablony-wordpress',
  'czym-jest-react-proste-wyjasnienie-dla-klienta',
]);

/**
 * Funkcja pomocnicza (SRP): Zwraca tablicę wpisów z konkretnej sekcji z `blogTopicSections`.
 */
function getPostsBySectionId(sectionId: string): BlogPost[] {
  const section = blogTopicSections.find((item) => item.id === sectionId);
  return section ? section.posts : [];
}

/**
 * Funkcja pomocnicza (SRP): Miesza kopię tablicy algorytmem Fisher-Yates bez mutacji oryginału.
 */
function shufflePosts(posts: readonly BlogPost[]): BlogPost[] {
  const copy = [...posts];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
  }
  return copy;
}

/**
 * Odpowiedzialność: Zwraca dokładnie 3 losowe wpisy dopasowane do wybranej ikony tematu
 * na podstawie rzeczywistych sekcji `blogTopicSections` z bazy bloga.
 */
export function pickPostsForTopic(
  allPosts: readonly BlogPost[],
  topicId: CarouselTopicId
): BlogPost[] {
  let pool: BlogPost[] = [];

  switch (topicId) {
    case 'seo':
      pool = getPostsBySectionId('seo-i-rynek');
      break;
    case 'security':
      pool = getPostsBySectionId('wcag-i-bezpieczenstwo');
      break;
    case 'green95':
      pool = allPosts.filter((post) => GREEN_95_SLUGS.has(post.slug));
      break;
    case 'performance':
      pool = allPosts.filter((post) => PERFORMANCE_SLUGS.has(post.slug));
      break;
  }

  // Zabezpieczenie: gdyby pula miała mniej niż 3 wpisy, uzupełniamy z całej bazy
  const sourcePool = pool.length >= 3 ? pool : allPosts;
  return shufflePosts(sourcePool).slice(0, 3);
}