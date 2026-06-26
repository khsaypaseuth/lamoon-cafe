import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Coffee, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { buildMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, '/about', 'about.title', 'about.p1');
}

const values = [
  { icon: Coffee, titleKey: 'about.value1Title', textKey: 'about.value1Text' },
  { icon: Heart, titleKey: 'about.value2Title', textKey: 'about.value2Text' },
  { icon: Sparkles, titleKey: 'about.value3Title', textKey: 'about.value3Text' },
];

export default function AboutPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations();

  return (
    <>
      <PageHeader eyebrow={t('about.eyebrow')} title={t('about.title')} />

      <section className="container-lux py-24">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-soft">
              <Image
                src="/images/Sythan/decor/dinningarea01.jpg"
                alt="Lamoon 1950 interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">{t('common.since')}</span>
            <h2 className="mt-3 font-serif text-3xl text-brand-700 sm:text-4xl">
              {t('about.title')}
            </h2>
            <div className="mt-6 space-y-5 text-brand-600/85 leading-relaxed">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>
            <p className="mt-6 font-serif text-lg italic text-gold-dark">
              {t('about.branchCount')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-200/50 py-24">
        <div className="container-lux">
          <Reveal>
            <SectionHeading title={t('about.valuesTitle')} />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.titleKey} delay={i * 0.08}>
                <div className="card flex h-full flex-col items-center p-9 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-700 text-gold">
                    <v.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-brand-700">{t(v.titleKey)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-600/75">{t(v.textKey)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container-lux py-24">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="relative aspect-[21/9]">
            <Image
              src="/images/Sythan/team/team.jpg"
              alt="The Lamoon 1950 team"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 p-8 text-cream-50 sm:p-12">
            <h3 className="font-serif text-2xl sm:text-3xl">{t('home.ourStory')}</h3>
            <Link href="/reservation" className="btn-gold mt-5">
              {t('common.reserveTable')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
