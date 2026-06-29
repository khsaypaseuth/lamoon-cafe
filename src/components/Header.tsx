'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/routing';
import { site } from '@/data/site';
import LanguageSwitcher from './LanguageSwitcher';

const navItems = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'menu', href: '/menu' },
  { key: 'branches', href: '/branches' },
  { key: 'gallery', href: '/gallery' },
  { key: 'promotions', href: '/promotions' },
  { key: 'reservation', href: '/reservation' },
  { key: 'contact', href: '/contact' },
] as const;

export default function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-100/95 shadow-card backdrop-blur supports-[backdrop-filter]:bg-cream-100/80'
          : 'bg-transparent'
      }`}
    >
      <div className="container-lux flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center" aria-label={site.name}>
          <Image
            src={scrolled ? site.logo : site.logoWhite}
            alt={site.name}
            width={300}
            height={60}
            className="h-10 w-auto object-contain sm:h-11"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? scrolled
                      ? 'text-gold-dark'
                      : 'text-gold'
                    : scrolled
                      ? 'text-brand-700 hover:text-gold-dark'
                      : 'text-cream-100 hover:text-gold'
                }`}
              >
                {t(item.key)}
                {active && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/reservation" className="btn-gold hidden sm:inline-flex">
            {t('reservation')}
          </Link>
          <LanguageSwitcher light={!scrolled} />
          <button
            className={`flex h-10 w-10 items-center justify-center rounded-full xl:hidden ${
              scrolled ? 'text-brand-700' : 'text-cream-100'
            }`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-brand-100 bg-cream-100 xl:hidden">
          <nav className="container-lux flex flex-col py-4">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`border-b border-brand-100/60 py-3 text-base ${
                    active ? 'text-gold-dark' : 'text-brand-700'
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
