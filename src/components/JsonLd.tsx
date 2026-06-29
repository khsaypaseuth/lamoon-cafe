import { site } from '@/data/site';
import { branches } from '@/data/branches';

/**
 * Organization + branch (Restaurant) structured data for SEO.
 * Pass a localized `description` so the markup matches the page language.
 */
export default function JsonLd({ description }: { description: string }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    alternateName: site.nameLao,
    description,
    servesCuisine: ['Cafe', 'Bistro', 'Coffee', 'Bakery'],
    url: site.url,
    logo: `${site.url}${site.logo}`,
    image: `${site.url}${site.ogImage}`,
    telephone: branches[0]?.phone,
    sameAs: [site.social.facebook, site.social.tiktok],
    department: branches.map((b) => ({
      '@type': 'Restaurant',
      name: b.name,
      telephone: b.phone,
      hasMap: b.mapUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address,
        addressCountry: 'LA',
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
