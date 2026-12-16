// src/app/blog/[slug]/page.tsx
import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  ListOrdered,
} from 'lucide-react';
import { blogPostsData } from '@/data/blog/blog';
import { BlogPostAnimation } from '@/components/blog/BlogPostAnimation';
import { PostActionsBar } from '@/components/blog/PostActionsBar';
import { PostTextReveal } from '@/components/blog/PostTextReveal';
import { BackToHomeButton } from '@/components/ui-home/BackToHomeButton';
import { ProgressBorderLink } from '@/components/ui-home/ProgressBorderLink';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function stripLeadingNumber(heading: string): string {
  return heading.replace(/^\d+[\.\)\-:]\s*/, '').trim();
}

export async function generateStaticParams() {
  return blogPostsData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsData.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: 'Nie znaleziono poradnika | E-Pablo Rzeszów',
    };
  }

    return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author.name],
      images: [
        {
          url: '/1200x630.jpeg',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}


function BlogPostFallback() {
  return (
    <div className="min-h-dvh px-6 pt-36 pb-24 bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="h-10 mb-10 rounded-lg w-44 bg-[var(--md-sys-color-surface-container,#121716)] animate-pulse" />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="h-64 border rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)] animate-pulse" />
          </aside>
          <div className="space-y-6 lg:col-span-8">
            <div className="w-3/4 h-12 rounded-xl bg-[var(--md-sys-color-surface-container,#121716)] animate-pulse" />
            <div className="w-full h-24 rounded-xl bg-[var(--md-sys-color-surface-container,#121716)] animate-pulse" />
            <div className="w-full h-48 rounded-xl bg-[var(--md-sys-color-surface-container,#121716)] animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}

async function BlogPostContent({ params }: Readonly<BlogPostPageProps>) {
  const { slug } = await params;
  const currentIndex = blogPostsData.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const post = blogPostsData[currentIndex];
  const totalPosts = blogPostsData.length;
  const prevPost =
    currentIndex > 0
      ? blogPostsData[currentIndex - 1]
      : blogPostsData[totalPosts - 1];
  const nextPost =
    currentIndex < totalPosts - 1
      ? blogPostsData[currentIndex + 1]
      : blogPostsData[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: post.author.url,
    },
    publisher: {
      '@type': 'ProfessionalService',
      '@id': 'https://e-pablo.pl/#organization',
      name: 'E-Pablo Studio Interaktywne',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://e-pablo.pl/blog/${post.slug}`,
    },
  };

  return (
    <div className="min-h-dvh px-6 pt-36 pb-24 bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] md:px-16">
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Nawigacja artykułu"
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[var(--md-sys-color-outline-variant,#232a28)]"
        >
          <div className="flex flex-wrap items-center gap-3">
            <BackToHomeButton fallbackHash="blog" />

            <ProgressBorderLink
              href="/blog"
              borderRadiusPx={8}
              className="md-label-lg inline-flex items-center gap-2 min-h-[var(--md-sys-target-min,44px)] px-4 py-2 transition-colors border rounded-lg border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface-container,#121716)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
            >
              <ArrowLeft aria-hidden="true" className="w-4 h-4 shrink-0" />
              <span>Spis wszystkich postów</span>
            </ProgressBorderLink>
          </div>

          <div className="flex items-center gap-3 font-mono md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
            <span className="px-3.5 py-1.5 border rounded-lg border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)]">
              Poradnik {currentIndex + 1} z {totalPosts}
            </span>
          </div>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEWA KOLUMNA: Przyklejony spis treści i przełącznik poradników */}
          <aside
            aria-label="Spis treści i nawigacja między artykułami"
            className="lg:col-span-4"
          >
            <div className="p-6 space-y-6 border lg:sticky lg:top-28 rounded-2xl border-[var(--md-sys-color-outline-variant,#232a28)] bg-[var(--md-sys-color-surface-container,#121716)]/70 backdrop-blur-md">
              <div className="flex items-center justify-between pb-4 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
                <span className="inline-flex items-center gap-2 font-mono uppercase md-label-sm text-[var(--md-sys-color-primary,#2effb5)]">
                  <ListOrdered
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0"
                  />
                  <span>Spis treści</span>
                </span>
                <span className="font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                  {currentIndex + 1} / {totalPosts}
                </span>
              </div>

              <ol className="space-y-2">
                {post.content.sections.map((section, idx) => {
                  const formattedNumber = String(idx + 1).padStart(2, '0');
                  const cleanHeading = stripLeadingNumber(section.heading);

                  return (
                    <li key={idx}>
                      <a
                        href={`#sekcja-${idx + 1}`}
                        className="flex items-start gap-2.5 min-h-[var(--md-sys-target-min,44px)] py-1.5 md-body-md leading-snug rounded text-[var(--md-sys-color-on-surface-variant,#c4cbc8)] md-inline-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                      >
                        <span className="font-mono md-label-sm text-[var(--md-sys-color-primary,#2effb5)] mt-0.5 shrink-0">
                          {formattedNumber}.
                        </span>
                        <span>{cleanHeading}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>

              <div className="pt-5 border-t border-[var(--md-sys-color-outline-variant,#232a28)]">
                <span className="block mb-3 font-mono uppercase md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                  Przełącz poradnik ({totalPosts} w bazie)
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <ProgressBorderLink
                    href={`/blog/${prevPost.slug}`}
                    borderRadiusPx={12}
                    className="min-h-[var(--md-sys-target-comfortable,48px)] px-3 py-2.5 md-label-lg transition-colors border rounded-xl border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                    />
                    <span>Poprzedni</span>
                  </ProgressBorderLink>

                  <ProgressBorderLink
                    href={`/blog/${nextPost.slug}`}
                    borderRadiusPx={12}
                    className="min-h-[var(--md-sys-target-comfortable,48px)] px-3 py-2.5 md-label-lg transition-colors border rounded-xl border-[var(--md-sys-color-outline,#5d6663)] bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)] hover:border-[var(--md-sys-color-primary,#2effb5)] hover:text-[var(--md-sys-color-primary,#2effb5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                  >
                    <span>Następny</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                    />
                  </ProgressBorderLink>
                </div>
              </div>
            </div>
          </aside>

          {/* PRAWA KOLUMNA: Treść artykułu w modelu redakcyjnym */}
          <article className="lg:col-span-8">
            <header className="pb-10 mb-12 border-b border-[var(--md-sys-color-outline-variant,#232a28)]">
              <div className="flex flex-wrap items-center gap-3 mb-4 font-mono md-label-sm text-[var(--md-sys-color-on-surface-muted,#9ca3af)]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 border rounded-full border-[#2effb5]/35 bg-[var(--md-sys-color-primary-container,#0c2b21)] text-[var(--md-sys-color-on-primary-container,#c7ffeb)]">
                  <BookOpen
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                  />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                  />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                  />
                  {post.readTime}
                </span>
              </div>

              <PostTextReveal>
                <h1 className="md-headline-lg">{post.title}</h1>
              </PostTextReveal>

              <PostActionsBar slug={post.slug} title={post.title} />

              <PostTextReveal>
                <p className="mt-6 max-w-[65ch] text-base leading-[1.8] sm:text-lg text-[var(--md-sys-color-on-surface,#f1f3f2)]">
                  {post.content.lead}
                </p>
              </PostTextReveal>
            </header>

            <div className="space-y-14">
              {post.content.sections.map((section, idx) => (
                <React.Fragment key={idx}>
                  <PostTextReveal>
                    <section id={`sekcja-${idx + 1}`} className="scroll-mt-28">
                      <h2 className="md-headline-sm sm:text-2xl">
                        {section.heading}
                      </h2>
                      <p className="mt-4 max-w-[65ch] text-base leading-[1.8] sm:text-[1.0625rem] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                        {section.body}
                      </p>
                    </section>
                  </PostTextReveal>

                  {idx === 1 && <BlogPostAnimation slug={post.slug} />}
                </React.Fragment>
              ))}
            </div>

            <PostTextReveal>
              <div className="p-8 border mt-16 rounded-2xl border-[#2effb5]/35 bg-[var(--md-sys-color-surface-container,#121716)]/70">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    aria-hidden="true"
                    className="w-6 h-6 mt-0.5 text-[var(--md-sys-color-primary,#2effb5)] shrink-0"
                  />
                  <div>
                    <h3 className="md-headline-sm">
                      Chcesz zastosować te zasady u siebie?
                    </h3>
                    <p className="mt-2.5 max-w-[65ch] text-[0.9375rem] leading-[1.75] text-[var(--md-sys-color-on-surface-variant,#c4cbc8)]">
                      Jeśli dopiero zakładasz firmę albo chcesz poprawić obecną
                      stronę pod kątem szybkości (95+ pkt) i dostępności WCAG
                      2.2 AA dla osób z niepełnosprawnościami — napisz do mnie.
                      Pomogę Ci krok po kroku bez trudnego słownictwa.
                    </p>
                    <div className="mt-6">
                      <ProgressBorderLink
                        href="/kontakt"
                        borderRadiusPx={12}
                        className="min-h-[var(--md-sys-target-comfortable,48px)] px-5 py-3 md-label-lg tracking-wider uppercase transition-colors rounded-xl bg-[var(--md-sys-color-primary,#2effb5)] text-[var(--md-sys-color-on-primary,#041f16)] hover:bg-[var(--md-sys-color-primary-hover,#5cffc4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-focus-ring,#2effb5)]"
                      >
                        <span>Porozmawiajmy o Twojej stronie</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="w-4 h-4 shrink-0"
                        />
                      </ProgressBorderLink>
                    </div>
                  </div>
                </div>
              </div>
            </PostTextReveal>
          </article>
        </div>
      </div>
    </div>
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-surface,#09090b)] text-[var(--md-sys-color-on-surface,#f1f3f2)]">
      
        <Suspense fallback={<BlogPostFallback />}>
          <BlogPostContent params={params} />
        </Suspense>
      
    </div>
  );
}