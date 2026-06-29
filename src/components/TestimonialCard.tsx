import { useLocale } from 'next-intl';
import { Quote, Star } from 'lucide-react';
import { t as tl } from '@/data/types';
import type { Testimonial } from '@/data/testimonials';

export default function TestimonialCard({ item }: { item: Testimonial }) {
  const locale = useLocale();

  return (
    <article className="card flex h-full flex-col p-7">
      <div className="flex items-center justify-between">
        <Quote className="h-8 w-8 text-gold/60" />
        <div className="flex gap-0.5">
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-gold text-gold" />
          ))}
        </div>
      </div>

      <p className="mt-5 flex-1 text-sm leading-relaxed text-brand-600/85">
        “{tl(item.quote, locale)}”
      </p>

      <div className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 font-serif text-lg text-cream-50">
          {item.name.charAt(0)}
        </span>
        <div>
          <p className="font-medium text-brand-700">{item.name}</p>
          <p className="text-xs text-gold-dark">{tl(item.role, locale)}</p>
        </div>
      </div>
    </article>
  );
}
