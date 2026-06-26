type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
};

export default function PageHeader({ eyebrow, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden bg-brand-800 pt-32 pb-16 text-center text-cream-50">
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,#C9A86A_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="container-lux relative">
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
          {eyebrow}
        </span>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        <div className="gold-divider mt-6" />
        {intro && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream-200/85">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
