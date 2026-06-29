'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { ChevronDown, Check } from 'lucide-react';
import { usePathname, useRouter, locales, localeNames, type Locale } from '@/i18n/routing';

// Flag emoji per locale (English uses the UK flag)
const flags: Record<Locale, string> = {
  en: '🇬🇧',
  lo: '🇱🇦',
  th: '🇹🇭',
  vi: '🇻🇳',
  zh: '🇨🇳',
};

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
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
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
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center gap-1 rounded-full border px-2.5 py-1.5 transition-colors ${
          light
            ? 'border-cream-100/30 text-cream-100 hover:bg-cream-100/10'
            : 'border-brand-700/25 text-brand-700 hover:bg-brand-700/5'
        }`}
      >
        <span className="text-lg leading-none">{flags[locale]}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language"
          className="absolute right-0 z-50 mt-2 w-14 overflow-hidden rounded-xl border border-brand-100 bg-cream-50 py-1 shadow-soft"
        >
          {locales.map((l) => (
            <button
              key={l}
              onClick={() => change(l)}
              role="option"
              aria-selected={l === locale}
              aria-label={localeNames[l]}
              title={localeNames[l]}
              className="relative flex w-full items-center justify-center py-2 transition-colors hover:bg-brand-50"
            >
              <span className="text-xl leading-none">{flags[l]}</span>
              {l === locale && (
                <Check className="absolute right-1.5 h-3 w-3 text-gold-dark" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
