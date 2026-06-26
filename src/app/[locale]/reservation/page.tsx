import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { buildMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import ReservationForm from '@/components/ReservationForm';
import QuickContact from '@/components/QuickContact';
import Reveal from '@/components/Reveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, '/reservation', 'reservation.title', 'reservation.intro');
}

export default function ReservationPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations('reservation');

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <section className="container-lux py-20">
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <ReservationForm />
          </Reveal>
          <Reveal delay={0.1}>
            <QuickContact />
          </Reveal>
        </div>
      </section>
    </>
  );
}
