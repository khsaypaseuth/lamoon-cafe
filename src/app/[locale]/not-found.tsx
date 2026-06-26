import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function LocaleNotFound() {
  const t = useTranslations('nav');
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="font-serif text-7xl text-gold-dark">404</p>
      <h1 className="mt-4 font-serif text-3xl text-brand-700">Lamoon 1950</h1>
      <Link href="/" className="btn-primary mt-8">
        {t('home')}
      </Link>
    </section>
  );
}
