import { ReactNode } from 'react';

type Props = {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  center?: boolean;
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  text,
  center = true,
  light = false,
}: Props) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2
        className={`mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight ${
          light ? 'text-cream-50' : 'text-brand-700'
        }`}
      >
        {title}
      </h2>
      {center && <div className="gold-divider mt-5" />}
      {text && (
        <p
          className={`mt-5 text-base leading-relaxed ${
            light ? 'text-cream-200/90' : 'text-brand-600/80'
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
