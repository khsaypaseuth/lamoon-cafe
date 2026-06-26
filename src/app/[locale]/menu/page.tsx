import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { useLocale, useTranslations } from 'next-intl';
import { menu } from '@/data/menu';
import { t as tl } from '@/data/types';
import { buildMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import MenuCard from '@/components/MenuCard';
import Reveal from '@/components/Reveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, '/menu', 'menu.title', 'menu.intro');
}

export default function MenuPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations('menu');
  const locale = useLocale();

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      {/* Category quick-nav */}
      <div className="sticky top-20 z-30 border-b border-brand-100 bg-cream-100/95 backdrop-blur">
        <div className="container-lux flex gap-2 overflow-x-auto py-4">
          {menu.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="whitespace-nowrap rounded-full border border-brand-700/20 px-4 py-2 text-sm text-brand-700 transition-colors hover:bg-brand-700 hover:text-cream-100"
            >
              {tl(cat.title, locale)}
            </a>
          ))}
        </div>
      </div>

      <div className="container-lux py-20">
        {menu.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-40 pb-20">
            <Reveal>
              <div className="mb-10 text-center">
                <h2 className="font-serif text-3xl text-brand-700 sm:text-4xl">
                  {tl(cat.title, locale)}
                </h2>
                <div className="gold-divider mt-4" />
              </div>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item, i) => (
                <Reveal key={item.id} delay={(i % 3) * 0.08}>
                  <MenuCard item={item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <p className="text-center text-sm text-brand-500">{t('priceNote')}</p>
      </div>
    </>
  );
}
