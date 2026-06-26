import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { buildMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import GalleryGrid from '@/components/GalleryGrid';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, '/gallery', 'gallery.title', 'gallery.intro');
}

export default function GalleryPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations('gallery');

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <section className="container-lux py-20">
        <GalleryGrid />
      </section>
    </>
  );
}
