import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { UtensilsCrossed, MapPin } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { site } from '@/data/site';

export default function Hero() {
  const t = useTranslations();

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* Background */}
      <Image
        src="/images/Sythan/decor/night.jpg"
        alt="Lamoon 1950 cafe"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/70 via-brand-900/55 to-brand-900/80" />

      {/* Content */}
      <div className="container-lux relative z-10 flex flex-col items-center text-center text-cream-50">
        <Image
          src={site.logo}
          alt={site.name}
          width={120}
          height={120}
          priority
          className="h-24 w-24 rounded-full bg-cream-50/10 p-1 backdrop-blur-sm sm:h-28 sm:w-28"
        />
        <span className="mt-6 text-xs font-semibold uppercase tracking-[0.4em] text-gold">
          {site.tagline} · {t('common.since')}
        </span>
        <h1 className="mt-4 font-serif text-5xl leading-none sm:text-6xl lg:text-8xl">
          {t('hero.title')}
        </h1>
        <p className="mt-3 font-serif text-lg italic text-gold-light">
          {site.nameLao}
        </p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/90 sm:text-lg">
          {t('hero.subtitle')}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/menu" className="btn-gold">
            <UtensilsCrossed className="h-4 w-4" />
            {t('common.viewMenu')}
          </Link>
          <Link
            href="/branches"
            className="btn border border-cream-100/50 text-cream-50 hover:bg-cream-50 hover:text-brand-800"
          >
            <MapPin className="h-4 w-4" />
            {t('common.findBranches')}
          </Link>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="h-10 w-6 rounded-full border border-cream-100/40 p-1">
          <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-gold" />
        </div>
      </div>
    </section>
  );
}
