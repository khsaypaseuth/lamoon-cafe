import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Megaphone } from 'lucide-react';
import { promotions } from '@/data/promotions';
import { buildMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import PromotionCard from '@/components/PromotionCard';
import Reveal from '@/components/Reveal';
import SocialLinks from '@/components/SocialLinks';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, '/promotions', 'promotions.title', 'promotions.intro');
}

export default function PromotionsPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations('promotions');

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <section className="container-lux py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {promotions.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08}>
              <PromotionCard promo={p} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl bg-brand-700 p-10 text-center text-cream-50">
            <Megaphone className="h-8 w-8 text-gold" />
            <p className="max-w-xl text-cream-200/90">{t('socialNote')}</p>
            <div className="text-cream-100">
              <SocialLinks />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
