// src/app/blog/page.tsx
import type { Metadata } from 'next';
import { ArrowRight, BookOpen } from 'lucide-react';
import { blogPostsData } from '@/data/blog/blog';
import { BlogCatalogClient } from '@/components/blog/BlogCatalogClient';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';
import type { BlogPostPreview } from '@/lib/blog/shareUtils';

export const metadata: Metadata = {
  title: 'Baza wiedzy dla początkujących firm | E-Pablo Rzeszów',
  description:
    'Proste poradniki o tworzeniu pierwszej strony WWW, wynikach 95+ pkt w Google Lighthouse, wizytówce Google Firma oraz dostępności WCAG 2.2 AA.',
    alternates: {
    canonical: '/blog',
  },
};

export default function BlogIndexPage() {
  const firstPost = blogPostsData[0];

  const catalogPosts: BlogPostPreview[] = blogPostsData.map(
    ({ slug, title, excerpt, category, readTime, date }) => ({
      slug,
      title,
      excerpt,
      category,
      readTime,
      date,
    })
  );

  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      <section className="w-full px-6 pb-24 mx-auto max-w-7xl pt-36 md:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <BackToHomeButton fallbackHash="blog" />

          {firstPost && (
            <ProgressBorderLink
              href={`/blog/${firstPost.slug}`}
              borderRadiusPx={8}
              className="md-label-lg inline-flex items-center gap-2 min-h-[var(--md-sys-target-min,44px)] px-4 py-2 transition-colors border rounded-lg border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--md-sys-color-surface,#09090b)]"
            >
              <span>Absolutne minimum.</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </ProgressBorderLink>
          )}
        </div>

        <header className="pb-10 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 font-mono uppercase border rounded-full md-label-sm border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-primary,#2effb5)]">
            <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Baza wiedzy // Bez żargonu</span>
          </div>

          <h1 className="md-headline-lg">
            Praktyczne poradniki na start w sieci.
          </h1>

          <p className="mt-4 md-body-lg">
            Dzielę się wiedzą krok po kroku: jak założyć wizytówkę Google
            Firma, co oznaczają wyniki 95+ pkt w PageSpeed Insights i jak
            tworzyć strony otwarte dla osób z niepełnosprawnościami (WCAG 2.2
            AA).
          </p>
        </header>

        <BlogCatalogClient posts={catalogPosts} />
      </section>
    </div>
  );
}
