import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Phone, MapPin } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { site } from '@/data/site';
import { branches } from '@/data/branches';
import SocialLinks from './SocialLinks';

const exploreLinks = [
  { key: 'about', href: '/about' },
  { key: 'menu', href: '/menu' },
  { key: 'gallery', href: '/gallery' },
  { key: 'promotions', href: '/promotions' },
] as const;

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-brand-800 text-cream-200">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={site.logo}
              alt={site.name}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full bg-cream-100/5 object-contain"
            />
            <div className="leading-tight">
              <p className="font-serif text-xl text-cream-50">{site.name}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-gold">
                {site.nameLao}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-200/70">
            {t('footer.tagline')}
          </p>
          <SocialLinks className="mt-6 text-cream-100" />
        </div>

        {/* Explore */}
        <div>
          <h3 className="font-serif text-lg text-cream-50">{t('footer.explore')}</h3>
          <div className="gold-divider mt-3 ml-0 w-12" />
          <ul className="mt-5 space-y-3 text-sm">
            {exploreLinks.map((l) => (
              <li key={l.key}>
                <Link
                  href={l.href}
                  className="text-cream-200/70 transition-colors hover:text-gold"
                >
                  {t(`nav.${l.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit / Branches */}
        <div>
          <h3 className="font-serif text-lg text-cream-50">{t('footer.visit')}</h3>
          <div className="gold-divider mt-3 ml-0 w-12" />
          <ul className="mt-5 space-y-5 text-sm">
            {branches.map((b) => (
              <li key={b.id}>
                <p className="font-medium text-cream-100">{b.name}</p>
                <a
                  href={`tel:${b.phone.replace(/\s/g, '')}`}
                  className="mt-1 flex items-center gap-2 text-cream-200/70 transition-colors hover:text-gold"
                >
                  <Phone className="h-3.5 w-3.5" /> {b.phone}
                </a>
                <a
                  href={b.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center gap-2 text-cream-200/70 transition-colors hover:text-gold"
                >
                  <MapPin className="h-3.5 w-3.5" /> {t('common.openMap')}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="font-serif text-lg text-cream-50">{t('footer.connect')}</h3>
          <div className="gold-divider mt-3 ml-0 w-12" />
          <p className="mt-5 text-sm text-cream-200/70">
            {t('home.socialText')}
          </p>
          <p className="mt-4 text-sm text-cream-100">{site.social.tiktokHandle}</p>
          <Link href="/contact" className="btn-gold mt-5">
            {t('nav.contact')}
          </Link>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="container-lux flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream-200/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. {t('footer.rights')}
          </p>
          <p className="uppercase tracking-[0.2em] text-gold/80">{t('common.since')}</p>
        </div>
      </div>
    </footer>
  );
}
