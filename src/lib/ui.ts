// Shared UI helpers and class strings used across components.

/** Build a `tel:` href from a display phone number (strips spaces). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/\s/g, '')}`;
}

/** Shared form field styles so Contact & Reservation forms stay in sync. */
export const inputClass =
  'w-full rounded-xl border border-brand-200 bg-cream-100 px-4 py-3 text-brand-700 outline-none transition-colors placeholder:text-brand-400 focus:border-gold';

export const labelClass = 'mb-1.5 block text-sm font-medium text-brand-700';
