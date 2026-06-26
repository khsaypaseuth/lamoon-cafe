import { site } from '@/data/site';
import { branches } from '@/data/branches';

/** Organization + branch (CafeOrBistro) structured data for SEO. */
export default function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    alternateName: site.nameLao,
    description: 'Classic luxury cafe and bistro — Lamoon 1950.',
    servesCuisine: ['Cafe', 'Bistro', 'Coffee', 'Bakery'],
    url: site.url,
    logo: `${site.url}${site.logo}`,
    image: `${site.url}${site.ogImage}`,
    sameAs: [site.social.facebook, site.social.tiktok],
    department: branches.map((b) => ({
      '@type': 'Restaurant',
      name: b.name,
      telephone: b.phone,
      address: b.address,
      hasMap: b.mapUrl,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
