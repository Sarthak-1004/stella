import { Armchair, ArrowRight, BadgeCheck, Headset, Sofa, Star } from 'lucide-react';
import { ChairVisual } from '../components/ChairVisual';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import {
  AURELIA_IMAGE,
  CATEGORIES,
  CHAIR_PRODUCTS,
  EDITORIAL_IMAGE,
  HERO_IMAGE,
  SOLIS_IMAGE,
} from '../data/catalog';
import { TESTIMONIALS } from '../data/catalog';

export function HomePage() {
  const { navigate } = useStore();

  const heroCategories = CATEGORIES.slice(0, 5);
  const stripCategories = CATEGORIES.slice(5);
  const bestsellers = CHAIR_PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <main id="top" className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-surface-container">
        <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-end">
          <img
            src={HERO_IMAGE}
            alt="Sunlit modern dining room featuring solid oak and warm terracotta boucle chairs"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-black/95 via-charcoal-black/65 to-charcoal-black/15" />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pb-10 sm:pb-12 pt-16 flex flex-col gap-3.5">
            <p className="font-mono text-xs tracking-wide text-terracotta-soft tabular-nums">
              60+ Architectural Chair Designs · 14 Curated Categories
            </p>

            <h1 className="font-display text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] font-semibold tracking-tight text-on-primary text-balance max-w-xl">
              Find the Perfect Chair for Every Space
            </h1>

            <p className="font-body text-base leading-relaxed text-warm-off-white text-pretty max-w-md">
              Discover 60+ styles designed for comfort, quality and everyday living.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('products', { category: 'all' })}
                className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-full bg-terracotta-deep text-on-terracotta-deep font-label text-sm font-semibold transition-colors hover:bg-charcoal-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-off-white whitespace-nowrap shrink-0"
              >
                Explore Collection
              </button>

              <button
                type="button"
                onClick={() => navigate('categories')}
                className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-full bg-surface-container-lowest text-charcoal-black font-label text-sm font-semibold transition-colors hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
              >
                Browse Categories
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section id="categories" className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[34px] sm:leading-[40px] font-semibold text-charcoal-black">
                Shop by Category
              </h2>
              <p className="font-body text-sm text-on-surface-variant mt-1 text-balance">
                Swipe to explore seating tailored to every room.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('categories')}
              className="inline-flex items-center gap-1 font-label text-xs font-semibold text-terracotta-deep hover:underline shrink-0 whitespace-nowrap"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* 5 Visual Category Cards */}
          <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 lg:grid lg:grid-cols-5">
            {heroCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate('products', { category: cat.slug })}
                className="snap-start shrink-0 w-40 sm:w-48 lg:w-auto group rounded-2xl bg-surface-container overflow-hidden border border-outline-variant transition-transform duration-150 hover:-translate-y-0.5 text-left"
              >
                <div className="aspect-[3/4] overflow-hidden bg-surface-container-high">
                  <ChairVisual
                    src={cat.image}
                    alt={cat.name}
                    silhouette={cat.silhouette}
                    subtitle={cat.name}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-title text-[15px] font-semibold text-charcoal-black">
                    {cat.name}
                  </h3>
                  <p className="font-body text-xs text-on-surface-variant tabular-nums">
                    {cat.styleCount} styles
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Remaining Categories Quick Browse Strip */}
          <div className="flex flex-wrap items-center gap-2 pt-1" aria-label="Additional chair categories">
            {stripCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate('products', { category: cat.slug })}
                className="px-3 py-1.5 rounded-full bg-surface-container text-charcoal-black font-label text-xs font-semibold hover:bg-charcoal-black hover:text-on-primary transition-colors whitespace-nowrap shrink-0"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bestselling Chairs */}
      <section id="bestsellers" className="py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[34px] sm:leading-[40px] font-semibold text-charcoal-black">
                Bestselling Chairs
              </h2>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                Most-loved silhouettes ready to ship.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('products', { category: 'all' })}
              className="font-mono text-xs text-terracotta-deep hover:underline tabular-nums shrink-0 whitespace-nowrap"
            >
              View All 60+ Styles →
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} showMaterialLine={false} />
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric Editorial Showcase */}
      <section id="collection" className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-[26px] leading-[32px] sm:text-[34px] sm:leading-[40px] font-semibold text-charcoal-black text-balance">
              Designed for Every Comfort
            </h2>
            <p className="font-body text-base leading-relaxed text-on-surface text-pretty max-w-prose">
              From everyday essentials to premium statement pieces, explore chairs for every need and every space.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate('products', { category: 'all' })}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors whitespace-nowrap"
              >
                <span>Explore All 60+ Styles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-3 items-end">
            <div className="col-span-7 rounded-2xl overflow-hidden bg-surface-container aspect-[3/4] border border-outline-variant">
              <img
                src={AURELIA_IMAGE}
                alt="Sculptural curved accent chair in warm sunlit interior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-3">
              <div className="rounded-2xl overflow-hidden bg-surface-container aspect-[4/3] border border-outline-variant">
                <img
                  src={EDITORIAL_IMAGE}
                  alt="Curated timber, leather, and boucle chairs in the Sella studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 rounded-xl bg-surface-container border border-outline-variant">
                <p className="font-mono text-xs font-medium text-terracotta-deep uppercase tracking-wide">
                  14 Categories
                </p>
                <p className="font-body text-xs leading-relaxed text-charcoal-black mt-1">
                  Dining, studio, lounge, and outdoor seating curated in one place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-5">
          <h2 className="font-headline text-[26px] leading-[32px] sm:text-[34px] sm:leading-[40px] font-semibold text-charcoal-black">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
            <article className="flex flex-col gap-2 p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant h-full">
              <Armchair className="w-6 h-6 text-accent" aria-hidden="true" />
              <h3 className="font-title text-[15px] font-semibold text-charcoal-black">Wide Variety</h3>
              <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                60+ chair designs across 14 distinct home and workspace categories.
              </p>
            </article>

            <article className="flex flex-col gap-2 p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant h-full">
              <BadgeCheck className="w-6 h-6 text-accent" aria-hidden="true" />
              <h3 className="font-title text-[15px] font-semibold text-charcoal-black">Quality Products</h3>
              <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                Carefully selected chairs crafted from durable timber, steel, and textiles.
              </p>
            </article>

            <article className="flex flex-col gap-2 p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant h-full">
              <Sofa className="w-6 h-6 text-accent" aria-hidden="true" />
              <h3 className="font-title text-[15px] font-semibold text-charcoal-black">Comfort First</h3>
              <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                Designed for everyday comfort, whether dining, reading, or working.
              </p>
            </article>

            <article className="flex flex-col gap-2 p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant h-full">
              <Headset className="w-6 h-6 text-accent" aria-hidden="true" />
              <h3 className="font-title text-[15px] font-semibold text-charcoal-black">Customer Support</h3>
              <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                Friendly shopping assistance via WhatsApp and showroom consultations.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Special Collection Banner */}
      <section className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden bg-surface-container min-h-[280px] sm:min-h-[340px] flex items-center border border-outline-variant">
            <img
              src={SOLIS_IMAGE}
              alt="Serene reading corner with oatmeal linen swivel recliner"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal-black/85 via-charcoal-black/55 to-transparent" />
            <div className="relative z-10 p-6 sm:p-12 max-w-lg flex flex-col gap-4">
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[34px] sm:leading-[40px] font-semibold text-on-primary text-balance">
                Upgrade Your Space. Upgrade Your Comfort.
              </h2>
              <div>
                <button
                  type="button"
                  onClick={() => navigate('products', { category: 'all' })}
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-full bg-surface-container-lowest text-charcoal-black font-label text-sm font-semibold hover:bg-surface-container transition-colors whitespace-nowrap"
                >
                  Explore All Chairs
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Stories */}
      <section id="testimonials" className="py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[26px] leading-[32px] sm:text-[34px] sm:leading-[40px] font-semibold text-charcoal-black">
              Customer Stories
            </h2>
            <p className="font-body text-xs text-on-surface-variant">
              Notes from architects, studios, and homes living with Sella seating.
            </p>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 lg:grid lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="snap-start shrink-0 w-72 sm:w-80 lg:w-auto p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center font-title text-sm font-semibold text-charcoal-black shrink-0">
                      {item.initials}
                    </span>
                    <div>
                      <p className="font-title text-[15px] font-semibold text-charcoal-black">
                        {item.author}
                      </p>
                      <p className="font-body text-xs text-on-surface-variant">{item.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-accent shrink-0" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-accent" aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <p className="font-body text-sm leading-relaxed text-on-surface text-pretty">
                  “{item.quote}”
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
