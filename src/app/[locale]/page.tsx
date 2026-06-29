import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { menu } from '@/data/menu';
import { branches } from '@/data/branches';
import { promotions } from '@/data/promotions';
import { testimonials } from '@/data/testimonials';
import Hero from '@/components/Hero';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import MenuCard from '@/components/MenuCard';
import BranchCard from '@/components/BranchCard';
import PromotionCard from '@/components/PromotionCard';
import TestimonialCard from '@/components/TestimonialCard';
import GalleryGrid from '@/components/GalleryGrid';
import SocialLinks from '@/components/SocialLinks';
import JsonLd from '@/components/JsonLd';

// A few signature picks for the homepage "Featured" section.
// Looks up the first item of each category by id; silently skips any missing
// category so renaming/reordering menu.ts can never crash the homepage.
type FeaturedItem = (typeof menu)[number]['items'][number];
const featured: FeaturedItem[] = ['coffee', 'main-dishes', 'bakery', 'matcha']
  .map((id) => menu.find((c) => c.id === id)?.items[0])
  .filter((item): item is FeaturedItem => Boolean(item));

export default function HomePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return <HomeContent />;
}

function HomeContent() {
  const t = useTranslations();

  return (
    <>
      <JsonLd description={t('home.welcomeText')} />
      <Hero />

      {/* Welcome */}
      <section className="container-lux py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-soft">
              <Image
                src="/images/Sythan/decor/readingroom.jpg"
                alt="Lamoon interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden h-40 w-40 overflow-hidden rounded-2xl border-4 border-cream-100 shadow-soft sm:block">
              <Image
                src="/images/Sythan/drinks/coffee1.jpg"
                alt="Coffee"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow={t('home.welcomeEyebrow')}
              title={t('home.welcomeTitle')}
              text={t('home.welcomeText')}
              center={false}
            />
            <Link href="/about" className="btn-outline mt-8">
              {t('home.ourStory')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-cream-200/50 py-24">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow={t('home.featuredEyebrow')}
              title={t('home.featuredTitle')}
              text={t('home.featuredText')}
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.08}>
                <MenuCard item={item} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/menu" className="btn-primary">
              {t('common.viewMenu')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Branch preview */}
      <section className="container-lux py-24">
        <Reveal>
          <SectionHeading
            eyebrow={t('home.branchesEyebrow')}
            title={t('home.branchesTitle')}
            text={t('home.branchesText')}
          />
        </Reveal>
        <div className="mt-14 grid gap-8">
          {branches.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08}>
              <BranchCard branch={b} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery preview */}
      <section className="bg-cream-200/50 py-24">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow={t('home.galleryEyebrow')}
              title={t('home.galleryTitle')}
            />
          </Reveal>
          <div className="mt-14">
            <GalleryGrid limit={8} />
          </div>
          <div className="mt-12 text-center">
            <Link href="/gallery" className="btn-outline">
              {t('common.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Promotions preview */}
      <section className="container-lux py-24">
        <Reveal>
          <SectionHeading
            eyebrow={t('home.promoEyebrow')}
            title={t('home.promoTitle')}
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {promotions.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <PromotionCard promo={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream-200/50 py-24">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow={t('home.testimonialsEyebrow')}
              title={t('home.testimonialsTitle')}
              text={t('home.testimonialsText')}
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.08}>
                <TestimonialCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social */}
      <section className="relative overflow-hidden bg-brand-800 py-24 text-center text-cream-50">
        <div className="dotted-gold absolute inset-0 opacity-10" />
        <div className="container-lux relative">
          <Reveal>
            <SectionHeading
              eyebrow={t('home.socialEyebrow')}
              title={t('home.socialTitle')}
              text={t('home.socialText')}
              light
            />
            <div className="mt-8 flex justify-center text-cream-100">
              <SocialLinks iconClassName="h-5 w-5" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container-lux py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-brand-700 px-8 py-16 text-center text-cream-50 shadow-soft sm:px-16">
            <Image
              src="/images/Sythan/decor/night.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-20"
            />
            <div className="relative">
              <h2 className="font-serif text-3xl sm:text-4xl">{t('home.contactCtaTitle')}</h2>
              <p className="mx-auto mt-4 max-w-xl text-cream-200/90">
                {t('home.contactCtaText')}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link href="/reservation" className="btn-gold">
                  {t('common.reserveTable')}
                </Link>
                <Link
                  href="/branches"
                  className="btn border border-cream-100/50 text-cream-50 hover:bg-cream-50 hover:text-brand-800"
                >
                  {t('common.findBranches')}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
