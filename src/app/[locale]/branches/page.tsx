import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { MapPin } from 'lucide-react';
import { branches } from '@/data/branches';
import { buildMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import BranchCard from '@/components/BranchCard';
import Reveal from '@/components/Reveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, '/branches', 'branches.title', 'branches.intro');
}

export default function BranchesPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations('branches');

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <section className="container-lux py-20">
        <div className="grid gap-8">
          {branches.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08}>
              <BranchCard branch={b} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gold/50 bg-gold/5 p-10 text-center">
            <MapPin className="h-8 w-8 text-gold-dark" />
            <p className="font-serif text-xl text-brand-700">{t('comingSoon')}</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
