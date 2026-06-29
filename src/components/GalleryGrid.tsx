'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { t as tl } from '@/data/types';
import {
  galleryCategories,
  galleryPhotos,
  type GalleryCategoryId,
} from '@/data/gallery';

type Filter = GalleryCategoryId | 'all';

export default function GalleryGrid({ limit }: { limit?: number }) {
  const locale = useLocale();
  const t = useTranslations('gallery');
  const [filter, setFilter] = useState<Filter>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = galleryPhotos.filter(
    (p) => filter === 'all' || p.category === filter
  );
  const photos = limit ? filtered.slice(0, limit) : filtered;

  const close = useCallback(() => setLightbox(null), []);
  const go = useCallback(
    (dir: number) => {
      setLightbox((cur) =>
        cur === null ? cur : (cur + dir + photos.length) % photos.length
      );
    },
    [photos.length]
  );

  // Keyboard navigation while the lightbox is open
  useEffect(() => {
    if (lightbox === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightbox, go, close]);

  return (
    <div>
      {!limit && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          <FilterBtn active={filter === 'all'} onClick={() => setFilter('all')}>
            {t('all')}
          </FilterBtn>
          {galleryCategories.map((c) => (
            <FilterBtn
              key={c.id}
              active={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {tl(c.label, locale)}
            </FilterBtn>
          ))}
        </div>
      )}

      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
        {photos.map((photo, i) => (
          <button
            key={photo.src + i}
            onClick={() => setLightbox(i)}
            className="group relative block w-full overflow-hidden rounded-xl shadow-card"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={500}
              height={500}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-brand-900/0 transition-colors duration-300 group-hover:bg-brand-900/15" />
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-900/90 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={photos[lightbox].alt}
        >
          <button
            className="absolute right-5 top-5 text-cream-100 hover:text-gold"
            onClick={close}
            aria-label="Close"
            autoFocus
          >
            <X className="h-8 w-8" />
          </button>
          <button
            className="absolute left-4 text-cream-100 hover:text-gold"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[lightbox].src}
              alt={photos[lightbox].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            className="absolute right-4 text-cream-100 hover:text-gold"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
        </div>
      )}
    </div>
  );
}

function FilterBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
        active
          ? 'bg-brand-700 text-cream-100'
          : 'border border-brand-700/25 text-brand-700 hover:bg-brand-700/5'
      }`}
    >
      {children}
    </button>
  );
}
