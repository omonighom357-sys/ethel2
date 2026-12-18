import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import {
  BRAND_LOGO_URL,
  buildWhatsAppUrl,
  COLLECTIONS,
  PRODUCTS,
  SAMPLE_REVIEWS,
  STORE_CONFIG,
} from '../data/catalog';
import { CollectionSlug, Product } from '../types/shop';
import { BidirectionalAtelier } from './BidirectionalAtelier';
import { EthelCrownIcon, EthelLogoMark, ResilientImage } from './BrandMark';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface HomepageSectionsProps {
  onSelectCollection: (slug: CollectionSlug) => void;
  onGoToShop: () => void;
  onViewProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onAddToCart: (product: Product, length: number, colour: string, quantity: number) => void;
  onOpenCart: () => void;
}

export const HomepageSections: React.FC<HomepageSectionsProps> = ({
  onSelectCollection,
  onGoToShop,
  onViewProduct,
  onQuickAdd,
  onAddToCart,
  onOpenCart,
}) => {
  // Interactive Style Finder state
  const [finderTexture, setFinderTexture] = useState<string>('All');
  const [finderLength, setFinderLength] = useState<string>('All');
  const [finderStyle, setFinderStyle] = useState<string>('All');
  const [finderOccasion, setFinderOccasion] = useState<string>('All');

  // Review carousel index
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  const photographedCollections = COLLECTIONS.filter(
    (c) => Boolean(c.image) && c.slug !== 'other-curly-styles'
  );
  const specialtyCollections = COLLECTIONS.filter(
    (c) => (!c.image || c.slug === 'other-curly-styles') && c.slug !== 'uncategorised'
  );

  const finderResults = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (finderTexture !== 'All' && p.texture !== finderTexture) return false;
      if (finderStyle !== 'All' && p.styleCategory !== finderStyle) return false;
      if (
        finderOccasion !== 'All' &&
        !p.occasions.includes(finderOccasion as Product['occasions'][number])
      ) {
        return false;
      }
      if (finderLength !== 'All') {
        const hasMatch = p.availableLengths.some((len) => {
          if (finderLength === '6–12"') return len >= 6 && len <= 12;
          if (finderLength === '22–26"') return len >= 22 && len <= 26;
          if (finderLength === '28–32"') return len >= 28 && len <= 32;
          return true;
        });
        if (!hasMatch) return false;
      }
      return true;
    }).slice(0, 3);
  }, [finderTexture, finderLength, finderStyle, finderOccasion]);

  const scrollToCollections = () => {
    const el = document.getElementById('collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* ====================================================================
          SECTION 1: BEGINNER-FRIENDLY BIDIRECTIONAL ATELIER VAULT & CRAFT
      ==================================================================== */}
      <BidirectionalAtelier
        onAddToCart={onAddToCart}
        onOpenCart={onOpenCart}
        onViewProduct={onViewProduct}
        onGoToShop={onGoToShop}
      />

      {/* ====================================================================
          SECTION 2: SHOP BY TEXTURE COLLECTIONS
      ==================================================================== */}
      <section id="collections" className="py-20 sm:py-24 bg-[#FBF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
                Shop By Collection
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#26181A] text-balance">
                Signature Hair <span className="italic text-[#B89352]">Textures</span>
              </h2>
              <p className="mt-2.5 text-sm text-[#6B5356] max-w-xl leading-relaxed">
                Tap any texture to open matching luxury wigs or view our full ready-to-wear studio
                catalogue.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToShop}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#8F2D49] hover:text-[#26181A] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
            >
              <span>Browse Full Catalogue</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {photographedCollections.map((collection, idx) => (
              <Reveal key={collection.slug} delay={idx * 60} variant="scale-up">
                <article className="group h-full bg-white border border-[#B89352]/20 rounded-2xl overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(38,24,26,0.08)] hover:border-[#B89352]/50 flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectCollection(collection.slug)}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4ECE6] cursor-pointer block"
                    aria-label={`Explore ${collection.name} Collection`}
                  >
                    <ResilientImage
                      src={collection.image}
                      alt={`${collection.name} luxury human hair wig collection`}
                      fallbackTitle={collection.name}
                      className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                        collection.imagePosition || 'object-top'
                      }`}
                    />
                  </button>
                  <div className="p-6 text-center flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-center text-[#B89352] mb-1.5">
                        <EthelCrownIcon className="w-4 h-4" />
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#26181A]">
                        {collection.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#6B5356] leading-relaxed">
                        {collection.description}
                      </p>
                    </div>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => onSelectCollection(collection.slug)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8F2D49] hover:text-[#26181A] transition-colors cursor-pointer min-h-[40px]"
                      >
                        <span>Explore Style</span>
                        <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {specialtyCollections.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => onSelectCollection(col.slug)}
                className="group text-left bg-gradient-to-br from-[#F4ECE6]/80 via-[#FBF8F5] to-[#F7E8EC]/70 border border-[#B89352]/30 hover:border-[#B89352]/65 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(38,24,26,0.06)] cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D3F] font-semibold">
                    Bespoke Texture
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#26181A]">
                    {col.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#6B5356] leading-relaxed">
                    {col.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2D49]">
                  <span>View {col.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: FIND YOUR PERFECT HAIR + THE ETHEL PROMISE
      ==================================================================== */}
      <section id="about-ethel" className="py-20 sm:py-24 bg-[#F4ECE6]/60 border-y border-[#B89352]/18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
              Guided Wig Match
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#26181A]">
              Find Your Perfect Hair in Seconds
            </h2>
            <p className="mt-2.5 text-sm text-[#6B5356]">
              Pick your texture, length, lace style, or occasion below to see instant matching wigs.
            </p>
          </Reveal>

          <Reveal
            delay={100}
            className="mt-10 bg-white border border-[#B89352]/25 rounded-2xl p-6 sm:p-9 shadow-[0_12px_34px_rgba(38,24,26,0.05)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-2.5">
                  Texture
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'All',
                    'Bone Straight',
                    'Silky Straight',
                    'Deep Wave',
                    'Body Wave',
                    'Kinky Curly',
                    'Burmese Curls',
                    'Bouncing Curls',
                    'Pixie Curls',
                    'Short Cap Pixie',
                    'Short Cap Bob',
                  ].map((tex) => (
                    <button
                      key={tex}
                      type="button"
                      onClick={() => setFinderTexture(tex)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        finderTexture === tex
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49] font-medium'
                          : 'bg-[#FBF8F5] text-[#4A3538] border-[#B89352]/25 hover:border-[#B89352]'
                      }`}
                    >
                      {tex}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-2.5">
                  Length
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['All', '6–12"', '22–26"', '28–32"'].map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setFinderLength(len)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        finderLength === len
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49] font-medium'
                          : 'bg-[#FBF8F5] text-[#4A3538] border-[#B89352]/25 hover:border-[#B89352]'
                      }`}
                    >
                      {len}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-2.5">
                  Style &amp; Cap
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'All',
                    'Glueless Lace Front',
                    'HD 5x5 Closure',
                    '360 Full Lace',
                    'Ready-to-Wear Pixie',
                    'Short Cap Wig',
                  ].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setFinderStyle(st)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        finderStyle === st
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49] font-medium'
                          : 'bg-[#FBF8F5] text-[#4A3538] border-[#B89352]/25 hover:border-[#B89352]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-2.5">
                  Occasion
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'All',
                    'Everyday Elegance',
                    'Bridal & Gala',
                    'Editorial & Photoshoot',
                    'Effortless Travel',
                  ].map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setFinderOccasion(occ)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        finderOccasion === occ
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49] font-medium'
                          : 'bg-[#FBF8F5] text-[#4A3538] border-[#B89352]/25 hover:border-[#B89352]'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#B89352]/20">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <p className="text-sm font-medium text-[#26181A] tabular-nums">
                  Matching Wigs ({finderResults.length})
                </p>
                {(finderTexture !== 'All' ||
                  finderLength !== 'All' ||
                  finderStyle !== 'All' ||
                  finderOccasion !== 'All') && (
                  <button
                    type="button"
                    onClick={() => {
                      setFinderTexture('All');
                      setFinderLength('All');
                      setFinderStyle('All');
                      setFinderOccasion('All');
                    }}
                    className="text-xs font-semibold text-[#8F2D49] hover:underline cursor-pointer"
                  >
                    Reset Selections
                  </button>
                )}
              </div>

              {finderResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                  {finderResults.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onViewDetails={onViewProduct}
                      onQuickAdd={onQuickAdd}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-10 text-center bg-[#FBF8F5] rounded-xl border border-[#B89352]/20 px-4">
                  <p className="font-serif text-xl font-semibold text-[#26181A]">
                    Bespoke Match Available via Concierge
                  </p>
                  <p className="mt-1.5 text-xs text-[#6B5356] max-w-md mx-auto">
                    Message our styling team on WhatsApp for custom wig tailoring matching that
                    exact combination.
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Ethel Luxury Hair Studio, I am looking for a custom wig (${finderTexture}, ${finderLength}, ${finderStyle}, ${finderOccasion}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Request a Quote</span>
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          WHY CHOOSE ETHEL BAND
      ==================================================================== */}
      <section className="py-14 sm:py-16 bg-[#8F2D49] text-[#FBF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: '100% Virgin Hair',
                text: 'Handpicked unprocessed human hair with rich volume and natural sheen.',
              },
              {
                icon: ShieldCheck,
                title: 'Verified Quality',
                text: 'Inspected for full ends, invisible HD lace clarity, and zero tangling.',
              },
              {
                icon: Sparkles,
                title: 'Glueless & Ready',
                text: 'Adjustable comfort bands and natural hairlines ready to wear in seconds.',
              },
              {
                icon: Truck,
                title: 'Nationwide Delivery',
                text: 'Fast dispatch across Nigeria paired with personal WhatsApp concierge care.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 70} className="flex flex-col items-start">
                  <div className="w-10 h-10 rounded-full border border-[#D4B475]/50 bg-white/10 flex items-center justify-center text-[#F5E6C8] mb-3">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#F7E8EC]/85 leading-relaxed">
                    {item.text}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: CLIENT IMPRESSIONS + FINAL CTA + FOOTER
      ==================================================================== */}
      <section id="reviews" className="py-20 sm:py-24 bg-[#FBF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#8C6D3F] font-semibold">
                Client Impressions
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#26181A]">
                Loved By Confident Queens
              </h2>
              <p className="mt-2 text-xs text-[#6B5356]">
                Sample review placeholders shown below — ready to be replaced with verified client
                testimonials.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveReviewIdx(
                    (prev) => (prev - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length
                  )
                }
                className="p-2.5 rounded-full border border-[#B89352]/40 text-[#26181A] hover:bg-[#F4ECE6] transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Previous sample review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveReviewIdx((prev) => (prev + 1) % SAMPLE_REVIEWS.length)
                }
                className="p-2.5 rounded-full border border-[#B89352]/40 text-[#26181A] hover:bg-[#F4ECE6] transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Next sample review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {SAMPLE_REVIEWS.map((review, idx) => {
              const isHighlighted = idx === activeReviewIdx;
              return (
                <Reveal key={review.id} delay={idx * 70}>
                  <article
                    className={`h-full p-7 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                      isHighlighted
                        ? 'bg-white border-[#B89352]/60 shadow-[0_14px_34px_rgba(38,24,26,0.07)]'
                        : 'bg-white/80 border-[#B89352]/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div
                          className="flex items-center gap-0.5 text-[#B89352]"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: review.rating }).map((_, sIdx) => (
                            <Star key={sIdx} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#8C6D3F] font-semibold">
                          Sample Review
                        </span>
                      </div>

                      <p className="text-sm text-[#4A3538] leading-relaxed italic">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#26181A]/8 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#F4ECE6] border border-[#B89352]/35 flex items-center justify-center font-serif text-sm font-semibold text-[#8F2D49] shrink-0">
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#26181A] truncate">
                          {review.reviewerLabel}
                        </p>
                        <p className="text-[11px] text-[#6B5356] truncate">
                          {review.location} · {review.wigPurchased}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-20 sm:py-24 bg-[#1A1012] text-[#FBF8F5] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,180,117,0.16)_0%,rgba(143,45,73,0.15)_42%,transparent_75%)]"
        />
        <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="mx-auto w-20 h-20 rounded-full border border-[#D4B475]/55 bg-[#FBF8F5] p-1.5 shadow-[0_0_32px_rgba(212,180,117,0.2)] mb-5 overflow-hidden flex items-center justify-center">
            <img
              src={BRAND_LOGO_URL}
              alt="Ethel Luxury Hair Studio Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white text-balance">
            Discover Your Next Favourite <span className="italic text-[#D4B475]">Crown</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E6D5B8] max-w-xl mx-auto leading-relaxed">
            Browse our full luxury wig boutique or speak directly with our hair concierge for
            personalised length, lace, and pricing enquiries.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onGoToShop}
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#1A1012] bg-[#D4B475] hover:bg-[#E4C78D] rounded-lg transition-all active:scale-[0.98] cursor-pointer min-h-[46px]"
            >
              <span>Shop All Wigs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hello Ethel Luxury Hair Studio, I would like personal styling assistance and a quote for a wig.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white border border-[#D4B475]/50 hover:bg-white/10 rounded-lg transition-all active:scale-[0.98] min-h-[46px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* COMPLETE FOOTER */}
      <footer id="contact-footer" className="bg-[#140C0E] text-[#E6D5B8] border-t border-[#D4B475]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <EthelLogoMark dark />
              <p className="mt-4 text-xs text-[#C7B3B6] leading-relaxed">
                Ethel Luxury Hair Studio delivers curated 100% human hair wigs crafted for beauty,
                confidence, and effortless sophistication.
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4B475] font-semibold mb-4">
                Quick Navigation
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onGoToShop}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Shop All Wigs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={scrollToCollections}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Collections
                  </button>
                </li>
                <li>
                  <a href="#about-ethel" className="hover:text-white transition-colors">
                    Wig Finder
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Client Impressions
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4B475] font-semibold mb-4">
                Shop Categories
              </h3>
              <ul className="space-y-2 text-xs">
                {COLLECTIONS.filter((c) => c.slug !== 'uncategorised').map((col) => (
                  <li key={col.slug}>
                    <button
                      type="button"
                      onClick={() => onSelectCollection(col.slug)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {col.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4B475] font-semibold mb-4">
                Studio Contact &amp; Enquiries
              </h3>
              <ul className="space-y-3 text-xs">
                <li>
                  <a
                    href={STORE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 text-white hover:text-[#D4B475] transition-colors font-medium tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4B475]" />
                    <span>{STORE_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Ethel Luxury Hair Studio, I have an enquiry about your wigs.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#6EE7B7] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Order Concierge on WhatsApp</span>
                  </a>
                </li>
                <li className="text-[#C7B3B6] leading-relaxed pt-1">
                  Nationwide delivery across Nigeria. Orders submitted through checkout generate a
                  structured WhatsApp enquiry for personalised pricing, availability, and dispatch
                  arrangements.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#D4B475]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A89296]">
            <p>© {new Date().getFullYear()} Ethel Luxury Hair Studio. All rights reserved.</p>
            <p>Where Every Woman Wears Her Crown</p>
          </div>
        </div>
      </footer>
    </main>
  );
};
