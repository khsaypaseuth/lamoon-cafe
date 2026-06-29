import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { site } from '@/data/site';
import { locales } from '@/i18n/routing';

// Open Graph expects language_TERRITORY (e.g. zh_CN), not a bare locale code.
const ogLocales: Record<string, string> = {
  en: 'en_GB',
  lo: 'lo_LA',
  th: 'th_TH',
  vi: 'vi_VN',
  zh: 'zh_CN',
};

/**
 * Build per-page metadata with hreflang alternates and Open Graph tags.
 * `path` is the page path without locale, e.g. '/menu' (use '' for home).
 */
export async function buildMetadata(
  locale: string,
  path: string,
  titleKey?: string,
  descriptionKey?: string
): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const pageTitle = titleKey ? t(titleKey) : '';
  const title = pageTitle ? `${pageTitle} · ${site.name}` : `${site.name} — ${site.tagline}`;
  const description = descriptionKey ? t(descriptionKey) : t('hero.subtitle');

  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = `/${l}${path}`;
  }

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages,
    },
    openGraph: {
      title,
      description,
      url: `${site.url}/${locale}${path}`,
      siteName: site.name,
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
      locale: ogLocales[locale] ?? 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [site.ogImage],
    },
  };
}
