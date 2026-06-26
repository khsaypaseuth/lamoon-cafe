import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { t as tl } from '@/data/types';
import type { MenuItem } from '@/data/menu';

export default function MenuCard({ item }: { item: MenuItem }) {
  const locale = useLocale();
  const t = useTranslations('menu');

  return (
    <article className="card card-hover group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={tl(item.name, locale)}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {item.signature && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-brand-800">
            {t('signature')}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-lg text-brand-700">{tl(item.name, locale)}</h3>
          <span className="whitespace-nowrap font-medium text-gold-dark">{item.price}</span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-600/75">
          {tl(item.desc, locale)}
        </p>
      </div>
    </article>
  );
}
