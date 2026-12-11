// src/components/blog/PostActionsBar.tsx
'use client';

import { useMemo } from 'react';
import { blogPostsData } from '@/data/blog/blog';
import { SavePostHeartButton } from '@/components/blog/SavePostHeartButton';
import { SavedPostsDrawer } from '@/components/blog/SavedPostsDrawer';
import { ShareActionsMenu } from '@/components/blog/ShareActionsMenu';
import {
  buildPostSharePayload,
  type BlogPostPreview,
} from '@/lib/blog/shareUtils';

interface PostActionsBarProps {
  readonly slug: string;
  readonly title: string;
}

const POST_PREVIEWS: readonly BlogPostPreview[] = blogPostsData.map(
  ({ slug, title, excerpt, category, readTime, date }) => ({
    slug,
    title,
    excerpt,
    category,
    readTime,
    date,
  })
);

export function PostActionsBar({ slug, title }: PostActionsBarProps) {
  const sharePayload = useMemo(
    () => buildPostSharePayload(slug, title),
    [slug, title]
  );

  return (
    <div className="flex flex-wrap items-center gap-2.5 mt-6">
      <SavePostHeartButton slug={slug} title={title} showLabel />
      <SavedPostsDrawer allPosts={POST_PREVIEWS} />
      <ShareActionsMenu
        payload={sharePayload}
        buttonLabel="Udostępnij"
        sheetTitle="Udostępnij poradnik"
      />
    </div>
  );
}
