import { ArrowRight } from 'lucide-react';
import { ChairVisual } from '../components/ChairVisual';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/catalog';

export function CategoryListingPage() {
  const { navigate } = useStore();

  const featuredCategories = CATEGORIES.filter((c) => c.featured);
  const directoryCategories = CATEGORIES.filter((c) => !c.featured);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
      <div>
        <h1 className="font-display text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] font-semibold text-charcoal-black text-balance">
          Shop by Category
        </h1>
        <p className="font-body text-sm text-on-surface-variant mt-1.5 text-pretty max-w-prose">
          Explore all 14 curated chair collections—from ergonomic workspaces to outdoor terraces.
        </p>
      </div>

      {/* Featured Large Visual Category Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {featuredCategories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => navigate('products', { category: cat.slug })}
            className="group rounded-2xl bg-surface-container overflow-hidden border border-outline-variant text-left transition-transform duration-150 hover:-translate-y-0.5"
          >
            <div className="aspect-[3/4] overflow-hidden bg-surface-container-high">
              <ChairVisual
                src={cat.image}
                alt={cat.name}
                silhouette={cat.silhouette}
                subtitle={cat.tagline}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="font-title text-[15px] font-semibold text-charcoal-black">
                  {cat.name}
                </h2>
                <p className="font-mono text-xs text-on-surface-variant tabular-nums mt-0.5">
                  {cat.styleCount} designs
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 text-on-surface-variant group-hover:text-terracotta-deep transition-colors shrink-0"
                aria-hidden="true"
              />
            </div>
          </button>
        ))}
      </section>

      {/* Complete 14-Category Directory */}
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-2xl font-medium text-charcoal-black">
          All 14 Chair Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {directoryCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => navigate('products', { category: cat.slug })}
              className="flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest border border-outline-variant hover:bg-surface-container transition-colors text-left"
            >
              <div>
                <span className="font-title text-[15px] font-semibold text-charcoal-black block">
                  {cat.name}
                </span>
                <span className="font-body text-xs text-on-surface-variant">
                  {cat.tagline}
                </span>
              </div>
              <span className="font-mono text-xs text-on-surface-variant tabular-nums shrink-0 ml-3">
                {cat.styleCount} styles
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
