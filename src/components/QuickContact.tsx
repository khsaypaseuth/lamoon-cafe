import { useTranslations } from 'next-intl';
import { Phone, Facebook } from 'lucide-react';
import { branches } from '@/data/branches';
import { site } from '@/data/site';
import { telHref } from '@/lib/ui';

export default function QuickContact() {
  const t = useTranslations('reservation');

  return (
    <div className="rounded-2xl border border-brand-100 bg-cream-50 p-7 shadow-card">
      <h3 className="font-serif text-xl text-brand-700">{t('quickContact')}</h3>
      <div className="gold-divider ml-0 mt-3 w-12" />
      <div className="mt-5 flex flex-col gap-3">
        {branches.map((b) => (
          <a
            key={b.id}
            href={telHref(b.phone)}
            className="flex items-center gap-3 rounded-xl border border-brand-100 px-4 py-3 text-sm text-brand-700 transition-colors hover:border-gold hover:bg-gold/5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-cream-100">
              <Phone className="h-4 w-4" />
            </span>
            <span>
              <span className="block font-medium">{b.name}</span>
              <span className="text-brand-500">{b.phone}</span>
            </span>
          </a>
        ))}
        <a
          href={site.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-brand-100 px-4 py-3 text-sm text-brand-700 transition-colors hover:border-gold hover:bg-gold/5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-cream-100">
            <Facebook className="h-4 w-4" />
          </span>
          Facebook
        </a>
        <a
          href={site.social.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-brand-100 px-4 py-3 text-sm text-brand-700 transition-colors hover:border-gold hover:bg-gold/5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-cream-100 text-xs font-bold">
            TT
          </span>
          TikTok {site.social.tiktokHandle}
        </a>
      </div>
    </div>
  );
}
