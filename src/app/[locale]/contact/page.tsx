import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Phone, MapPin } from 'lucide-react';
import { branches } from '@/data/branches';
import { site } from '@/data/site';
import { buildMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';
import SocialLinks from '@/components/SocialLinks';
import Reveal from '@/components/Reveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, '/contact', 'contact.title', 'contact.intro');
}

export default function ContactPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations('contact');

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <section className="container-lux py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Info */}
          <Reveal>
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-2xl text-brand-700">{t('branchPhones')}</h3>
                <div className="gold-divider ml-0 mt-3 w-12" />
                <div className="mt-6 space-y-5">
                  {branches.map((b) => (
                    <div key={b.id} className="rounded-2xl border border-brand-100 bg-cream-50 p-5">
                      <p className="font-medium text-brand-700">{b.name}</p>
                      <p className="text-sm text-gold-dark">{b.nameLao}</p>
                      <div className="mt-3 flex flex-wrap gap-4 text-sm">
                        <a
                          href={`tel:${b.phone.replace(/\s/g, '')}`}
                          className="flex items-center gap-2 text-brand-600 transition-colors hover:text-gold-dark"
                        >
                          <Phone className="h-4 w-4" /> {b.phone}
                        </a>
                        <a
                          href={b.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-brand-600 transition-colors hover:text-gold-dark"
                        >
                          <MapPin className="h-4 w-4" /> {t('findUs')}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-brand-700">{t('eyebrow')}</h3>
                <div className="gold-divider ml-0 mt-3 w-12" />
                <p className="mt-4 text-sm text-brand-600/80">
                  {site.social.tiktokHandle} · Facebook
                </p>
                <div className="mt-4 text-brand-700">
                  <SocialLinks />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
