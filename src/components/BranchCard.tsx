import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Phone, MapPin, Clock } from 'lucide-react';
import type { Branch } from '@/data/branches';
import { telHref } from '@/lib/ui';

export default function BranchCard({ branch }: { branch: Branch }) {
  const t = useTranslations();

  return (
    <article className="card card-hover group flex flex-col overflow-hidden lg:flex-row">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:w-1/2">
        <Image
          src={branch.photo}
          alt={branch.name}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-serif text-2xl text-brand-700">{branch.name}</h3>
        <p className="mt-1 text-sm text-gold-dark">{branch.nameLao}</p>

        <div className="mt-5 space-y-3 text-sm text-brand-600/85">
          {branch.address && (
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              {branch.address}
            </p>
          )}
          <p className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-gold-dark" />
            <span>
              <span className="text-brand-500">{t('branches.hours')}:</span> {branch.hours}
            </span>
          </p>
          <a
            href={telHref(branch.phone)}
            className="flex items-center gap-3 transition-colors hover:text-gold-dark"
          >
            <Phone className="h-4 w-4 shrink-0 text-gold-dark" />
            {branch.phone}
          </a>
        </div>

        {branch.mapEmbed && (
          <div className="mt-5 overflow-hidden rounded-xl border border-brand-100">
            <iframe
              src={branch.mapEmbed}
              title={`Map of ${branch.name}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-popups"
              className="h-44 w-full"
            />
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPin className="h-4 w-4" />
            {t('common.getDirections')}
          </a>
          <a href={telHref(branch.phone)} className="btn-outline">
            <Phone className="h-4 w-4" />
            {t('common.callNow')}
          </a>
        </div>
      </div>
    </article>
  );
}
