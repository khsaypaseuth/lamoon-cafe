'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { usePathname, useRouter, locales, localeNames, type Locale } from '@/i18n/routing';

export default function LanguageSwitcher({ light = false }: { light?: boolean }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function change(next: Locale) {
    setOpen(false);
    router.replace(pathname, { locale: next });
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change language"
        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${
          light
            ? 'border-cream-100/30 text-cream-100 hover:bg-cream-100/10'
            : 'border-brand-700/25 text-brand-700 hover:bg-brand-700/5'
        }`}
      >
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{localeNames[locale]}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-xl border border-brand-100 bg-cream-50 py-1 shadow-soft">
          {locales.map((l) => (
            <button
              key={l}
              onClick={() => change(l)}
              className="flex w-full items-center justify-between px-4 py-2 text-sm text-brand-700 transition-colors hover:bg-brand-50"
            >
              {localeNames[l]}
              {l === locale && <Check className="h-4 w-4 text-gold-dark" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
