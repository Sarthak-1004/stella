import { useStore } from '../context/StoreContext';
import { EDITORIAL_IMAGE } from '../data/catalog';

export function AboutUsPage() {
  const { navigate } = useStore();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-12">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="font-label text-xs font-semibold text-terracotta-deep uppercase tracking-wide">
            Our Studio
          </span>
          <h1 className="font-display text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] font-semibold text-charcoal-black text-balance">
            Seating Crafted for Quiet, Everyday Living
          </h1>
          <p className="font-body text-base leading-relaxed text-on-surface text-pretty max-w-prose">
            Sella began with a simple belief: the chair you sit in shapes how you work, dine, and unwind. We curate 60+ thoughtful designs across 14 categories, balancing ergonomic support with warm, tactile materials.
          </p>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-surface-container aspect-[4/3] border border-outline-variant">
          <img
            src={EDITORIAL_IMAGE}
            alt="Sella furniture studio and material library"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant">
          <p className="font-display text-[26px] leading-[32px] font-semibold text-terracotta-deep tabular-nums">
            60+
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            Curated chair silhouettes
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant">
          <p className="font-display text-[26px] leading-[32px] font-semibold text-terracotta-deep tabular-nums">
            14
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            Dedicated room categories
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant">
          <p className="font-display text-[26px] leading-[32px] font-semibold text-terracotta-deep">
            Natural
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            Oak, ash, boucle &amp; linen
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant">
          <p className="font-display text-[26px] leading-[32px] font-semibold text-terracotta-deep">
            Direct
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            Friendly WhatsApp guidance
          </p>
        </div>
      </section>

      <section className="p-6 sm:p-8 rounded-2xl bg-surface-container border border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-2xl font-medium text-charcoal-black">
            Ready to find your chair?
          </h2>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Browse the full collection or message our team for finish recommendations.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('products', { category: 'all' })}
          className="inline-flex items-center justify-center min-h-12 px-6 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors shrink-0 whitespace-nowrap"
        >
          Explore All Chairs
        </button>
      </section>
    </main>
  );
}
