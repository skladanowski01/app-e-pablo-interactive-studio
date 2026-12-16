// src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import Header from '@/components/home/Header';
import FadePageShell from '@/components/ui-home/FadePageShell';
import { Footer } from '@/components/home/Footer';
import { GlobalScrollProgress } from '@/components/ui-home/GlobalScrollProgress';
import { ContactSchema } from '@/components/contact/ContactSchema';
import { GoogleAnalytics } from '@next/third-parties/google';
import { CookieConsentBanner } from '@/components/analytics/CookieConsentBanner';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#09090b',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://e-pablo.pl'),
  title: {
    default: 'E-Pablo Studio | Strony WWW, WCAG 2.2 AA i start w Google — Rzeszów',
    template: '%s | E-Pablo Studio',
  },
  description:
    'Pomagam początkującym firmom, JDG i osobom prywatnym stworzyć szybką stronę WWW (95+ PageSpeed), zgodną z WCAG 2.2 AA, oraz zadbać o wizytówkę Google Firma.',
  keywords: [
    'E-Pablo Studio',
    'Paweł Składanowski',
    'tworzenie stron WWW Rzeszów',
    'WCAG 2.2 AA',
    'Next.js',
    'React',
    'TypeScript',
    'PageSpeed 95+',
    'Google Firma',
  ],
  verification: {
    google: '9f3f4d30355d8790',
  },
  authors: [{ name: 'Paweł Składanowski', url: 'https://e-pablo.pl' }],
  creator: 'Paweł Składanowski',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'E-Pablo Studio | Strony WWW, WCAG 2.2 AA i start w Google',
    description:
      'Nowoczesne strony internetowe, dostępność cyfrowa WCAG 2.2 AA oraz wsparcie na start dla małych firm w Rzeszowie i zdalnie w całej Polsce.',
    url: 'https://e-pablo.pl/',
    siteName: 'E-Pablo Studio',
    locale: 'pl_PL',
    type: 'website',
    images: [
      {
        url: '/1200x630.jpeg',
        width: 1200,
        height: 630,
        alt: 'E-Pablo Studio Interaktywne — Strony WWW i WCAG 2.2 AA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Pablo Studio | Strony WWW, WCAG 2.2 AA i start w Google',
    description:
      'Nowoczesne strony internetowe, dostępność cyfrowa WCAG 2.2 AA oraz wsparcie na start dla małych firm w Rzeszowie i zdalnie w całej Polsce.',
    images: ['/1200x630.jpeg'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/logo.jpeg', type: 'image/jpeg' }],
  },
  other: {
    'service-doc': '/.well-known/ai-catalog.json',
  },
};


function SkipToContentLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-white focus:text-zinc-950 focus:font-semibold focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#2effb5]"
    >
      Przejdź do treści głównej
    </a>
  );
}

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="pl" suppressHydrationWarning>
      
      <body className="antialiased text-zinc-100 selection:bg-zinc-800 selection:text-white">
        <ContactSchema />
        <SkipToContentLink />

        <SmoothScrollProvider>
          <GlobalScrollProgress />
          <Header />
          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            <FadePageShell durationMs={1200}>
              {children}
            </FadePageShell>
          </main>
          <Footer />
        </SmoothScrollProvider>

        {process.env.NODE_ENV === 'production' && gaId && (
          <GoogleAnalytics gaId={gaId} />
        )}
        
        <CookieConsentBanner gaId={gaId} />
      </body>
    </html>
  );
}

