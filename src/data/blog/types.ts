// src/data/blog/types.ts

export interface BlogImage {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
}

export interface BlogSection {
  readonly heading: string;
  readonly body: string;
  readonly image?: BlogImage;
}

export interface BlogContent {
  readonly lead: string;
  readonly sections: readonly BlogSection[];
}

export interface BlogAuthor {
  readonly name: string;
  readonly role: string;
  readonly url: string;
}

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly category: string;
  readonly date: string;
  readonly readTime: string;
  readonly author: BlogAuthor;
  readonly content: BlogContent;
}

export const DEFAULT_BLOG_AUTHOR: BlogAuthor = {
  name: 'Paweł Składanowski',
  role: 'Twórca stron WWW & Audytor WCAG 2.2 AA',
  url: 'https://e-pablo.pl',
};
