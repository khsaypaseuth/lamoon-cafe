import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { t as tl } from '@/data/types';
import type { Promotion } from '@/data/promotions';

export default function PromotionCard({ promo }: { promo: Promotion }) {
  const locale = useLocale();
  const t = useTranslations('promotions');

  return (
    <article className="card card-hover group flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={promo.image}
          alt={tl(promo.title, locale)}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/40 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl text-brand-700">{tl(promo.title, locale)}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-600/75">
          {tl(promo.desc, locale)}
        </p>
        {promo.validUntil && (
          <p className="mt-4 flex items-center gap-2 text-xs uppercase tracking-wide text-gold-dark">
            <CalendarDays className="h-4 w-4" />
            {t('validUntil')}: {promo.validUntil}
          </p>
        )}
        <a
          href={promo.ctaUrl ?? '#'}
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-700 transition-colors hover:text-gold-dark"
        >
          {t('cta')}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
