import { useTranslations } from 'next-intl';
import { site } from '@/data/site';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.04 4C9.95 4 5 8.95 5 15.04c0 2.13.6 4.12 1.65 5.82L5 28l7.32-1.62a11 11 0 0 0 3.72.65h.01c6.08 0 11.03-4.95 11.03-11.04C27.08 8.95 22.12 4 16.04 4zm0 20.2h-.01c-1.16 0-2.3-.31-3.3-.9l-.24-.14-3.9.86.83-3.8-.16-.25a8.95 8.95 0 0 1-1.37-4.78c0-4.96 4.04-9 9.01-9 2.4 0 4.66.94 6.36 2.64a8.93 8.93 0 0 1 2.64 6.37c0 4.96-4.04 9-9 9zm5.2-6.74c-.28-.14-1.68-.83-1.94-.92-.26-.1-.45-.14-.64.14-.19.28-.74.92-.9 1.11-.17.19-.33.21-.61.07-.28-.14-1.2-.44-2.28-1.41-.84-.75-1.41-1.68-1.58-1.96-.17-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.54-.88-2.11-.23-.55-.46-.48-.64-.48-.16-.01-.35-.01-.54-.01-.19 0-.49.07-.74.35-.26.28-.97.95-.97 2.32s1 2.69 1.14 2.88c.14.19 1.96 2.99 4.76 4.19.66.29 1.18.46 1.59.59.67.21 1.27.18 1.75.11.53-.08 1.68-.69 1.92-1.35.24-.66.24-1.23.17-1.35-.07-.12-.26-.19-.54-.33z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const t = useTranslations('common');
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t('whatsappMsg'))}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsapp')}
      title={t('whatsapp')}
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft transition-transform duration-300 hover:scale-110"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <WhatsAppIcon className="relative h-8 w-8" />
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-brand-800 px-4 py-2 text-sm text-cream-50 shadow-card group-hover:block">
        {t('whatsapp')}
      </span>
    </a>
  );
}
