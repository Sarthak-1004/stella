import { useMemo, useState } from 'react';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, CHAIR_PRODUCTS } from '../data/catalog';
import type { FilterState, MaterialGroup, StyleGroup } from '../types/sella';

const MATERIALS: MaterialGroup[] = [
  'Solid Oak & Ash',
  'Boucle & Linen',
  'Full-Grain Leather',
  'Breathable Mesh',
  'Moulded & Steel',
];

const STYLES: StyleGroup[] = ['Scandinavian', 'Modern Minimalist', 'Mid-Century'];

export function AllProductsPage() {
  const { filters, setFilters, resetFilters } = useStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const matched = CHAIR_PRODUCTS.filter((item) => {
      if (filters.category !== 'all' && item.category !== filters.category) {
        return false;
      }

      if (query) {
        const hay = `${item.name} ${item.categoryLabel} ${item.material} ${item.style} ${item.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      if (filters.priceRange === 'under-250' && item.price >= 250) return false;
      if (filters.priceRange === '250-500' && (item.price < 250 || item.price > 500)) return false;
      if (filters.priceRange === '500-plus' && item.price <= 500) return false;

      if (filters.material !== 'all' && item.materialGroup !== filters.material) return false;
      if (filters.style !== 'all' && item.style !== filters.style) return false;

      if (
        filters.color !== 'all' &&
        !item.colors.some((c) => c.swatchGroup === filters.color)
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...matched];
    if (filters.sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (filters.sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (filters.sort === 'newest') sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    else sorted.sort((a, b) => b.popularityScore - a.popularityScore);

    return sorted;
  }, [filters]);

  const activeFilterCount = [
    filters.priceRange !== 'all',
    filters.material !== 'all',
    filters.color !== 'all',
    filters.style !== 'all',
  ].filter(Boolean).length;

  const quickCategories = [
    { slug: 'all' as const, label: `All (${CHAIR_PRODUCTS.length})` },
    ...CATEGORIES.map((c) => ({ slug: c.slug, label: c.name.replace(' Chairs', '') })),
  ];

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-5">
      {/* Page Title & Count */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] font-semibold text-charcoal-black">
            All Chairs
          </h1>
          <p className="font-body text-sm text-on-surface-variant mt-1 text-balance">
            Curated seating across 14 room categories—filter by silhouette, material, or finish.
          </p>
        </div>
        <span className="font-mono text-xs text-on-surface-variant tabular-nums shrink-0">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
        </span>
      </div>

      {/* Product Search */}
      <div className="relative">
        <label htmlFor="catalog-search" className="sr-only">
          Search chairs
        </label>
        <Search
          className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id="catalog-search"
          type="search"
          value={filters.search}
          onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
          placeholder="Search by chair name, material, or room..."
          className="w-full min-h-11 pl-10 pr-4 rounded-full bg-surface-container-lowest border border-outline-variant font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      {/* Quick Category Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {quickCategories.map((cat) => {
          const active = filters.category === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, category: cat.slug }))}
              className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-charcoal-black hover:bg-surface-container-high'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Filter, Sort & Grid/List Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 border-y border-outline-variant">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-xs font-semibold text-charcoal-black hover:bg-surface-container transition-colors whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
          </button>

          {(activeFilterCount > 0 || filters.category !== 'all' || filters.search) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-label text-xs font-semibold text-terracotta-deep hover:underline px-2 whitespace-nowrap shrink-0"
            >
              Reset
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="sr-only">
            Sort chairs
          </label>
          <select
            id="sort-select"
            value={filters.sort}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, sort: e.target.value as FilterState['sort'] }))
            }
            className="min-h-10 pl-3.5 pr-8 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-xs font-semibold text-charcoal-black focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <div
            className="inline-flex items-center rounded-full bg-surface-container p-1"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                viewMode === 'grid'
                  ? 'bg-surface-container-lowest text-charcoal-black shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                viewMode === 'list'
                  ? 'bg-surface-container-lowest text-charcoal-black shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              <List className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid or List */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 px-6 rounded-2xl bg-surface-container-lowest border border-outline-variant text-center flex flex-col items-center gap-3">
          <h2 className="font-headline text-2xl font-medium text-charcoal-black">
            No chairs match your current filters
          </h2>
          <p className="font-body text-sm text-on-surface-variant max-w-md">
            Try clearing one of your material, finish, or price filters to view the full seating studio catalog.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 min-h-11 px-6 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors"
          >
            Show All Chairs
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="flex flex-col gap-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} layout="list" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 items-stretch">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} layout="grid" />
          ))}
        </div>
      )}

      {/* Filter Bottom Sheet / Modal */}
      {filterSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="filter-sheet-title"
        >
          <div
            onClick={() => setFilterSheetOpen(false)}
            className="fixed inset-0 bg-charcoal-black/55"
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-surface-container-lowest p-6 flex flex-col gap-5 max-h-[85vh] overflow-y-auto border border-outline-variant">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 id="filter-sheet-title" className="font-headline text-2xl font-medium text-charcoal-black">
                Filter Chairs
              </h2>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                aria-label="Close filters"
                className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-charcoal-black"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {/* Price Range */}
              <div>
                <h3 className="font-title text-[15px] font-semibold text-charcoal-black mb-2">
                  Price Range
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all' as const, label: 'All Prices' },
                    { id: 'under-250' as const, label: 'Under $250' },
                    { id: '250-500' as const, label: '$250 – $500' },
                    { id: '500-plus' as const, label: '$500+' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, priceRange: opt.id }))}
                      className={`px-3.5 py-1.5 rounded-full font-label text-xs font-semibold tabular-nums transition-colors ${
                        filters.priceRange === opt.id
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-charcoal-black hover:bg-surface-container-high'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div>
                <h3 className="font-title text-[15px] font-semibold text-charcoal-black mb-2">
                  Material
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setFilters((prev) => ({ ...prev, material: 'all' }))}
                    className={`px-3.5 py-1.5 rounded-full font-label text-xs font-semibold transition-colors ${
                      filters.material === 'all'
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-charcoal-black hover:bg-surface-container-high'
                    }`}
                  >
                    Any Material
                  </button>
                  {MATERIALS.map((mat) => (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, material: mat }))}
                      className={`px-3.5 py-1.5 rounded-full font-label text-xs font-semibold transition-colors ${
                        filters.material === mat
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-charcoal-black hover:bg-surface-container-high'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colour */}
              <div>
                <h3 className="font-title text-[15px] font-semibold text-charcoal-black mb-2">
                  Colour
                </h3>
                <div className="flex items-center gap-3">
                  {[
                    { id: 'all' as const, label: 'All Colours', hex: 'transparent' },
                    { id: 'terracotta' as const, label: 'Warm Terracotta', hex: '#B66A45' },
                    { id: 'charcoal' as const, label: 'Charcoal Black', hex: '#242424' },
                    { id: 'beige' as const, label: 'Light Beige', hex: '#EAE4DA' },
                    { id: 'offwhite' as const, label: 'Warm Off-White', hex: '#F8F7F4' },
                  ].map((sw) => {
                    const active = filters.color === sw.id;
                    if (sw.id === 'all') {
                      return (
                        <button
                          key={sw.id}
                          type="button"
                          onClick={() => setFilters((prev) => ({ ...prev, color: 'all' }))}
                          className={`px-3 py-1.5 rounded-full font-label text-xs font-semibold ${
                            active
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container text-charcoal-black'
                          }`}
                        >
                          All
                        </button>
                      );
                    }
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => setFilters((prev) => ({ ...prev, color: sw.id }))}
                        aria-label={sw.label}
                        title={sw.label}
                        className={`w-8 h-8 rounded-full border border-outline-variant ${
                          active ? 'ring-2 ring-offset-2 ring-charcoal-black' : ''
                        }`}
                        style={{ backgroundColor: sw.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Style */}
              <div>
                <h3 className="font-title text-[15px] font-semibold text-charcoal-black mb-2">
                  Style
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setFilters((prev) => ({ ...prev, style: 'all' }))}
                    className={`px-3.5 py-1.5 rounded-full font-label text-xs font-semibold transition-colors ${
                      filters.style === 'all'
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-charcoal-black hover:bg-surface-container-high'
                    }`}
                  >
                    All Styles
                  </button>
                  {STYLES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, style: st }))}
                      className={`px-3.5 py-1.5 rounded-full font-label text-xs font-semibold transition-colors ${
                        filters.style === st
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-charcoal-black hover:bg-surface-container-high'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-12 px-5 rounded-full bg-surface-container text-charcoal-black font-label text-sm font-semibold hover:bg-surface-container-high transition-colors"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="flex-1 min-h-12 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors tabular-nums"
              >
                Show {filteredProducts.length} {filteredProducts.length === 1 ? 'Chair' : 'Chairs'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
