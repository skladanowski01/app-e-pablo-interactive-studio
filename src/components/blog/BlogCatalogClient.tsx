// src/components/blog/BlogCatalogClient.tsx
'use client';

import { memo, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookmarkPlus,
  Gauge,
  Layers,
  PackageCheck,
  Search,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { notebookStore } from '@/lib/blog/notebookStore';
import {
  parseSharedNotebookFromSearch,
  type BlogPostPreview,
} from '@/lib/blog/shareUtils';
import { SavePostHeartButton } from '@/components/blog/SavePostHeartButton';
import { SavedPostsDrawer } from '@/components/blog/SavedPostsDrawer';

type TopicId = 'seo' | 'security' | 'green95' | 'performance';

const INITIAL_VISIBLE_COUNT = 12;

const TOPIC_FILTERS = [
  { id: 'seo' as const, label: 'SEO i widoczność w Google', icon: Search },
  {
    id: 'security' as const,
    label: 'Bezpieczeństwo i WCAG 2.2 AA',
    icon: ShieldCheck,
  },
  {
    id: 'green95' as const,
    label: 'Green 95+ Lighthouse & PageSpeed',
    icon: Gauge,
  },
  {
    id: 'performance' as const,
    label: 'Performance, szybkość i lekki kod',
    icon: Zap,
  },
] as const;

const PACK_URL_EVENT = 'epablo-pack-url-change';

function subscribeToSearch(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('popstate', callback);
  window.addEventListener(PACK_URL_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(PACK_URL_EVENT, callback);
  };
}

function getSearchSnapshot(): string {
  if (typeof window === 'undefined') return '';
  return window.location.search;
}

function shufflePosts(list: readonly BlogPostPreview[]): BlogPostPreview[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function matchesTopic(post: BlogPostPreview, topicId: TopicId): boolean {
  const haystack =
    `${post.category} ${post.title} ${post.excerpt} ${post.slug}`.toLowerCase();

  switch (topicId) {
    case 'seo':
      return (
        haystack.includes('seo') ||
        haystack.includes('google') ||
        haystack.includes('wizytów') ||
        haystack.includes('lokaln')
      );
    case 'security':
      return (
        haystack.includes('bezpiecz') ||
        haystack.includes('wcag') ||
        haystack.includes('dostęp') ||
        haystack.includes('ssl') ||
        haystack.includes('prywat')
      );
    case 'green95':
      return (
        haystack.includes('95') ||
        haystack.includes('lighthouse') ||
        haystack.includes('pagespeed') ||
        haystack.includes('eko') ||
        haystack.includes('green')
      );
    case 'performance':
      return (
        haystack.includes('szyb') ||
        haystack.includes('wydajn') ||
        haystack.includes('performance') ||
        haystack.includes('optymal') ||
        haystack.includes('czas')
      );
  }
}

const BlogCatalogCard = memo(function BlogCatalogCard({
  post,
}: {
  readonly post: BlogPostPreview;
}) {
  return (
    <article className="flex flex-col justify-between p-8 transition-colors border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)] hover:border-[var(--md-sys-color-outline,#5d6663)]">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 font-mono md-label-sm">
          <span className="px-3 py-1 border rounded-full border-[#2effb5]/35 bg-[var(--md-sys-color-primary-container,#0c2b21)] text-[var(--md-sys-color-on-primary-container,#c7ffeb)]">
            {post.category}
          </span>

          <SavePostHeartButton slug={post.slug} title={post.title} />
        </div>

        <span className="block mb-2 font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
          {post.readTime}
        </span>

        <h2 className="md-headline-sm">
          <Link
            href={`/blog/${post.slug}`}
            prefetch={false}
            className="transition-colors rounded text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mt-3 md-body-md">{post.excerpt}</p>
      </div>

      <div className="flex items-center justify-between gap-3 pt-6 mt-6 border-t border-[var(--md-sys-color-outline-variant,#232a28)]">
        <span className="font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
          {post.date}
        </span>

        <Link
          href={`/blog/${post.slug}`}
          prefetch={false}
          className="md-label-lg inline-flex items-center gap-1.5 min-h-[var(--md-sys-target-min,44px)] px-3.5 py-2 transition-colors border rounded-lg border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
        >
          <span>Czytaj poradnik</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
});

export interface BlogCatalogClientProps {
  readonly posts: readonly BlogPostPreview[];
}

export function BlogCatalogClient({ posts }: BlogCatalogClientProps) {
  const search = useSyncExternalStore(
    subscribeToSearch,
    getSearchSnapshot,
    () => ''
  );

  const [selectedTopic, setSelectedTopic] = useState<TopicId | null>(null);
  const [filteredPosts, setFilteredPosts] = useState<readonly BlogPostPreview[]>(
    posts
  );
  const [packImported, setPackImported] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(
    INITIAL_VISIBLE_COUNT
  );

  const sharedPack = useMemo(() => {
    if (!search) return null;
    const { slugs, note } = parseSharedNotebookFromSearch(search);
    if (slugs.length === 0) return null;

    const bySlug = new Map(posts.map((post) => [post.slug, post]));
    const matched = Array.from(new Set(slugs))
      .map((slug) => bySlug.get(slug))
      .filter((post): post is BlogPostPreview => Boolean(post));

    if (matched.length === 0) return null;
    return { posts: matched, slugs: matched.map((p) => p.slug), note };
  }, [posts, search]);

  const visiblePosts = sharedPack ? sharedPack.posts : filteredPosts;
  const displayedPosts = sharedPack
    ? visiblePosts
    : visiblePosts.slice(0, visibleCount);
  const hasMorePosts = !sharedPack && visiblePosts.length > visibleCount;

  const clearPackFromUrl = () => {
    setPackImported(false);
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState({}, '', '/blog');
      window.dispatchEvent(new Event(PACK_URL_EVENT));
    }
  };

  const handleSelectTopic = (topicId: TopicId | null) => {
    if (sharedPack) {
      clearPackFromUrl();
    }

    setSelectedTopic(topicId);
    setVisibleCount(INITIAL_VISIBLE_COUNT);

    if (topicId === null) {
      setFilteredPosts(shufflePosts(posts));
    } else {
      setFilteredPosts(
        shufflePosts(posts.filter((item) => matchesTopic(item, topicId)))
      );
    }
  };

  const handleSavePack = () => {
    if (!sharedPack) return;
    notebookStore.addMany(sharedPack.slugs);
    setPackImported(true);
  };

  const handleExitPack = () => {
    clearPackFromUrl();
    setSelectedTopic(null);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setFilteredPosts(posts);
  };

  return (
    <div>
      {/* Baner odebranej paczki z linku (/blog?paczka=...) */}
      {sharedPack && (
        <div className="p-6 mt-8 border rounded-2xl border-[#2e8bff]/45 bg-[#2e8bff]/[0.08]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 font-mono uppercase md-label-sm text-[#7ab8ff]">
                <PackageCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Udostępniona paczka poradników ({sharedPack.posts.length})
                </span>
              </span>
              <p className="md-body-md text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                Ktoś przesłał Ci wybrane artykuły ze swojego notatnika.
              </p>
              {sharedPack.note && (
                <p className="pt-1 italic md-body-md text-[#b8d7ff]">
                  „{sharedPack.note}”
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleSavePack}
                className="inline-flex items-center gap-2 min-h-[var(--md-sys-target-min,44px)] px-4 py-2 md-label-lg rounded-xl cursor-pointer bg-[#2e8bff] text-zinc-950 font-semibold hover:bg-[#5ca4ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e8bff]"
              >
                <BookmarkPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {packImported
                    ? 'Zapisano w Twoim notatniku'
                    : 'Zapisz paczkę do notatnika'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleExitPack}
                className="inline-flex items-center gap-1.5 min-h-[var(--md-sys-target-min,44px)] px-3.5 py-2 md-label-sm border rounded-xl cursor-pointer border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[#2e8bff] hover:text-[#7ab8ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e8bff]"
              >
                <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Wszystkie poradniki</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pasek filtrów tematycznych + Notatnik */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-8">
        <div
          role="group"
          aria-label="Segreguj poradniki według tematu"
          className="flex flex-wrap items-center gap-2.5"
        >
          <button
            type="button"
            onClick={() => handleSelectTopic(null)}
            aria-pressed={selectedTopic === null && !sharedPack}
            className={`inline-flex items-center gap-1.5 min-h-[var(--md-sys-target-min,44px)] px-4 py-2 rounded-full font-mono uppercase md-label-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] ${
              selectedTopic === null && !sharedPack
                ? 'border-[var(--md-sys-color-primary,#2effb5)] bg-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-on-primary,#041f16)] font-semibold'
                : 'border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Wszystkie (losowo)</span>
          </button>

          {TOPIC_FILTERS.map((topic) => {
            const Icon = topic.icon;
            const active = selectedTopic === topic.id && !sharedPack;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSelectTopic(topic.id)}
                aria-pressed={active}
                title={topic.label}
                className={`inline-flex items-center gap-1.5 min-h-[var(--md-sys-target-min,44px)] px-4 py-2 rounded-full font-mono uppercase md-label-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] ${
                  active
                    ? 'border-[var(--md-sys-color-primary,#2effb5)] bg-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-on-primary,#041f16)] font-semibold'
                    : 'border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{topic.id.toUpperCase()}</span>
              </button>
            );
          })}
        </div>

        <SavedPostsDrawer allPosts={posts} />
      </div>

      {/* Licznik */}
      <div className="flex flex-wrap items-center justify-between gap-2 mt-5 font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
        <span>
          {sharedPack ? (
            <>
              Otwarta paczka:{' '}
              <strong className="text-[#7ab8ff]">
                {visiblePosts.length}
              </strong>{' '}
              wybranych poradników
            </>
          ) : (
            <>
              Wybrane:{' '}
              <strong className="text-[var(--md-sys-color-primary,#2effb5)]">
                {visiblePosts.length}
              </strong>{' '}
              z{' '}
              <strong className="text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                {posts.length}
              </strong>{' '}
              postów
              {selectedTopic
                ? ` (${selectedTopic.toUpperCase()})`
                : ' (wszystkie)'}
            </>
          )}
        </span>
        <span>Wszystkie w bazie: {posts.length}</span>
      </div>

      {/* Siatka artykułów */}
      {visiblePosts.length === 0 ? (
        <div className="p-10 mt-10 text-center border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)]">
          <p className="mx-auto md-body-md">
            Brak poradników dopasowanych do tego filtra. Kliknij{' '}
            <button
              type="button"
              onClick={() => handleSelectTopic(null)}
              className="inline-flex items-center min-h-[var(--md-sys-target-min,44px)] px-1 font-semibold cursor-pointer text-[var(--md-sys-color-primary,#2effb5)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
            >
              Wszystkie (losowo)
            </button>
            , aby zobaczyć pełną listę.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-8 mt-8 md:grid-cols-2 lg:grid-cols-3">
            {displayedPosts.map((post) => (
              <BlogCatalogCard key={post.slug} post={post} />
            ))}
          </div>

          {hasMorePosts && (
            <div className="flex justify-center mt-10">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((prev) => prev + INITIAL_VISIBLE_COUNT)
                }
                className="inline-flex items-center justify-center min-h-[var(--md-sys-target-min,44px)] px-6 py-2.5 font-mono uppercase md-label-sm border rounded-full cursor-pointer border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
              >
                Pokaż więcej ({visiblePosts.length - visibleCount} pozostałych)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default BlogCatalogClient;
