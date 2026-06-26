import { Facebook } from 'lucide-react';
import { site } from '@/data/site';

// Simple TikTok glyph (lucide has no official TikTok icon)
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.4c-1.3.1-2.5-.2-3.6-.8v5.8c0 3.2-2.4 5.7-5.6 5.7A5.5 5.5 0 0 1 5.3 14c0-3.1 2.6-5.5 5.8-5.2v2.6c-.4-.1-.8-.2-1.2-.2-1.5 0-2.7 1.3-2.6 2.9.1 1.4 1.3 2.5 2.7 2.5 1.5 0 2.7-1.2 2.7-2.7V3h2.8z" />
    </svg>
  );
}

type Props = {
  className?: string;
  iconClassName?: string;
};

export default function SocialLinks({ className = '', iconClassName = 'h-5 w-5' }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        href={site.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-current/20 transition-colors hover:bg-gold hover:text-brand-800 hover:border-gold"
      >
        <Facebook className={iconClassName} />
      </a>
      <a
        href={site.social.tiktok}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-current/20 transition-colors hover:bg-gold hover:text-brand-800 hover:border-gold"
      >
        <TikTokIcon className={iconClassName} />
      </a>
    </div>
  );
}
