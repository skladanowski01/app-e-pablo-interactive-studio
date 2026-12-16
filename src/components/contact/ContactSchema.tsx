// src/components/contact/ContactSchema.tsx
import { CONTACT_INFO } from '@/data/contact/contact';

export function ContactSchema() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://e-pablo.pl/#organization',
    name: CONTACT_INFO.companyName,
    url: 'https://e-pablo.pl',
    logo: 'https://e-pablo.pl/logo.jpeg',
    image: [
      'https://e-pablo.pl/1200x630.jpeg',
      'https://e-pablo.pl/logoOpis.jpeg',
    ],
    telephone: CONTACT_INFO.phoneDisplay,
    email: CONTACT_INFO.email,
    taxID: CONTACT_INFO.nip,
    priceRange: '$$',
    founder: {
      '@type': 'Person',
      name: CONTACT_INFO.owner,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: CONTACT_INFO.city,
      addressRegion: CONTACT_INFO.region,
      postalCode: CONTACT_INFO.postalCode,
      addressCountry: CONTACT_INFO.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CONTACT_INFO.coordinates.latitude,
      longitude: CONTACT_INFO.coordinates.longitude,
    },
    areaServed: [
      { '@type': 'City', name: 'Rzeszów' },
      { '@type': 'AdministrativeArea', name: 'Podkarpackie' },
      { '@type': 'Country', name: 'Polska' },
    ],
    sameAs: [
      CONTACT_INFO.googleBusinessUrl,
      CONTACT_INFO.githubUrl,
      CONTACT_INFO.linkedinUrl,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
