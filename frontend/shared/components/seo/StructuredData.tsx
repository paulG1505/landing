import { SITE_URL } from '@/shared/constants/site';
import { CONTACT_INFO } from '@/shared/constants';
import { en } from '@/shared/lib/i18n/translations/en';

// Only declare what the visible page says. Plain scripts, so the data is in the static HTML.
export function StructuredData() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AIworks',
    url: SITE_URL,
    logo: `${SITE_URL}/og-image.png`,
    description:
      'Builds products with AI from Quito: a WhatsApp assistant for businesses and custom systems.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'EC',
      addressLocality: 'Quito',
    },
    email: CONTACT_INFO.email,
    telephone: CONTACT_INFO.phone,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Sales',
      email: CONTACT_INFO.email,
      telephone: CONTACT_INFO.phone,
      availableLanguage: ['Spanish', 'English'],
    },
  };

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'AI product development',
    provider: { '@type': 'Organization', name: 'AIworks', url: SITE_URL },
    areaServed: { '@type': 'Country', name: 'Ecuador' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'What we build',
      itemListElement: [
        ...[en.products.bank, en.products.invoices].map(({ name }) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name },
        })),
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: en.products.assistant.name },
          price: '169',
          priceCurrency: 'USD',
          description: 'Founder setup price, plus VAT',
        },
      ],
    },
  };

  return (
    <>
      {[organization, service].map((data) => (
        <script
          key={data['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
