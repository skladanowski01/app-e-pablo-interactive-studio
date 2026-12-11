// src/lib/blog/shareUtils.ts
import type { BlogPost } from '@/data/blog/blog';

export type BlogPostPreview = Pick<
  BlogPost,
  'slug' | 'title' | 'excerpt' | 'category' | 'readTime' | 'date'
>;

export const SITE_ORIGIN = 'https://e-pablo.pl';

export interface SharePayload {
  readonly title: string;
  readonly text: string;
  readonly url: string;
  readonly htmlEmbed: string;
}

export function getOrigin(): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return SITE_ORIGIN;
}

export function buildPostSharePayload(
  slug: string,
  title: string
): SharePayload {
  const url = `${getOrigin()}/blog/${slug}`;
  const text = `Polecam ten prosty poradnik: „${title}”`;
  const htmlEmbed = `<a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(title)} — poradnik E-Pablo.pl</a>`;

  return { title, text, url, htmlEmbed };
}

export function buildSharedNotebookUrl(
  posts: readonly BlogPostPreview[],
  customNote = ''
): string {
  const params = new URLSearchParams();

  if (posts.length > 0) {
    params.set('paczka', posts.map((post) => post.slug).join(','));
  }

  const trimmedNote = customNote.trim();
  if (trimmedNote) {
    params.set('notatka', trimmedNote.slice(0, 240));
  }

  const query = params.toString();
  return `${getOrigin()}/blog${query ? `?${query}` : ''}`;
}

export function buildNotebookSharePayload(
  posts: readonly BlogPostPreview[],
  customNote = ''
): SharePayload {
  const url = buildSharedNotebookUrl(posts, customNote);
  const count = posts.length;
  const title = `Paczka poradników E-Pablo (${count})`;
  const notePart = customNote.trim()
    ? `\nNotatka: ${customNote.trim()}\n`
    : '\n';
  const text = `Przesyłam zestaw ${count} poleconych poradników o stronach WWW, SEO i WCAG:${notePart}`;

  const listItems = posts
    .map(
      (post) =>
        `  <li><a href="${SITE_ORIGIN}/blog/${post.slug}" target="_blank" rel="noopener noreferrer">${escapeHtml(post.title)}</a></li>`
    )
    .join('\n');

  const htmlEmbed = `<section>\n  <h3>Polecane poradniki o stronach WWW (E-Pablo.pl)</h3>\n  <ul>\n${listItems}\n  </ul>\n</section>`;

  return { title, text, url, htmlEmbed };
}

export function buildNotebookEmailPayload(
  posts: readonly BlogPostPreview[],
  recipientEmail: string,
  customNote: string,
  packUrl: string
): { subject: string; body: string; mailtoHref: string } {
  const origin = getOrigin();
  const lines: string[] = [
    'Cześć! Przesyłam wybrane poradniki z bazy wiedzy E-Pablo:',
    '',
  ];

  posts.forEach((post, index) => {
    lines.push(
      `${index + 1}. ${post.title} (${post.category}, ${post.readTime})`
    );
    lines.push(`   Link: ${origin}/blog/${post.slug}`);
    lines.push('');
  });

  if (customNote.trim().length > 0) {
    lines.push('Notatka:');
    lines.push(customNote.trim());
    lines.push('');
  }

  lines.push('Link do otwarcia całej paczki w notatniku:');
  lines.push(packUrl);

  const subject = `Paczka poradników (${posts.length}) — E-Pablo`;
  const body = lines.join('\n');
  const safeRecipient = encodeURIComponent(recipientEmail.trim());
  const mailtoHref = `mailto:${safeRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { subject, body, mailtoHref };
}

export function parseSharedNotebookFromSearch(search: string): {
  slugs: string[];
  note: string;
} {
  const params = new URLSearchParams(search);
  const rawPack = params.get('paczka') ?? '';
  const slugs = rawPack
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const note = (params.get('notatka') ?? '').trim();

  return { slugs, note };
}

export function buildWhatsAppHref(payload: SharePayload): string {
  return `https://wa.me/?text=${encodeURIComponent(`${payload.text}${payload.url}`.trim())}`;
}

export function buildSmsHref(payload: SharePayload): string {
  return `sms:?body=${encodeURIComponent(`${payload.text}${payload.url}`.trim())}`;
}

export async function copyToClipboard(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
