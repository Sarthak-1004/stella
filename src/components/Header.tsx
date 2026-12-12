import { useState } from 'react';
import { Heart, Menu, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Header() {
  const {
    route,
    navigate,
    cartCount,
    wishlistCount,
    filters,
    openWhatsAppModal,
  } = useStore();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(filters.search);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('products', { search: searchInput.trim() });
    setSearchOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    `font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
      active
        ? 'text-terracotta-deep underline underline-offset-4 decoration-2'
        : 'text-on-surface hover:text-terracotta-deep'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-charcoal-black hover:bg-surface-container transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-2xl font-medium text-charcoal-black tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              Sella
            </button>
          </div>

          {/* Zone 2: Navigation Links */}
          <nav aria-label="Primary categories" className="hidden lg:flex items-center gap-7">
            <button
              type="button"
              onClick={() => navigate('categories')}
              className={navLinkClass(route === 'categories')}
            >
              Categories
            </button>
            <button
              type="button"
              onClick={() => navigate('products', { category: 'all' })}
              className={navLinkClass(route === 'products' || route === 'product')}
            >
              All Chairs
            </button>
            <button
              type="button"
              onClick={() => navigate('about')}
              className={navLinkClass(route === 'about')}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className={navLinkClass(route === 'contact')}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Utility Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search chairs"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-charcoal-black hover:bg-surface-container transition-colors"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('wishlist')}
              aria-label={`Wishlist, ${wishlistCount} saved chairs`}
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                route === 'wishlist'
                  ? 'bg-surface-container text-terracotta-deep'
                  : 'text-charcoal-black hover:bg-surface-container'
              }`}
            >
              <Heart
                className="w-5 h-5"
                fill={route === 'wishlist' ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              {wishlistCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 right-1 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-terracotta-deep text-on-terracotta-deep font-mono text-[11px] tabular-nums"
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('cart')}
              aria-label={`Shopping bag, ${cartCount} items`}
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                route === 'cart'
                  ? 'bg-surface-container text-charcoal-black'
                  : 'text-charcoal-black hover:bg-surface-container'
              }`}
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 right-1 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-primary text-on-primary font-mono text-[11px] tabular-nums"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-outline-variant bg-surface-container-low px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="max-w-7xl mx-auto flex items-center gap-2">
              <label htmlFor="header-search-input" className="sr-only">
                Search 60+ chairs
              </label>
              <input
                id="header-search-input"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search dining, ergonomic, lounge chairs..."
                autoFocus
                className="flex-1 min-h-10 px-4 rounded-full bg-surface-container-lowest border border-outline-variant font-body text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="min-h-10 px-5 rounded-full bg-primary text-on-primary font-label text-xs font-semibold hover:bg-dark-grey transition-colors whitespace-nowrap shrink-0"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-charcoal-black/50"
            aria-hidden="true"
          />
          <aside className="relative w-80 max-w-[85vw] min-h-screen bg-surface p-6 flex flex-col justify-between z-10 border-r border-outline-variant overflow-y-auto">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-medium text-charcoal-black">Sella</span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-container text-charcoal-black"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile menu" className="flex flex-col">
                <button
                  type="button"
                  onClick={() => {
                    navigate('categories');
                    setDrawerOpen(false);
                  }}
                  className="text-left py-3 border-b border-outline-variant font-title text-base font-semibold text-charcoal-black"
                >
                  All 14 Chair Categories
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('products', { category: 'all' });
                    setDrawerOpen(false);
                  }}
                  className="text-left py-3 border-b border-outline-variant font-title text-base font-semibold text-charcoal-black"
                >
                  All Chairs Catalog
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('wishlist');
                    setDrawerOpen(false);
                  }}
                  className="text-left py-3 border-b border-outline-variant font-title text-base font-semibold text-charcoal-black"
                >
                  Saved Chairs ({wishlistCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('cart');
                    setDrawerOpen(false);
                  }}
                  className="text-left py-3 border-b border-outline-variant font-title text-base font-semibold text-charcoal-black"
                >
                  Shopping Bag ({cartCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('about');
                    setDrawerOpen(false);
                  }}
                  className="text-left py-3 border-b border-outline-variant font-title text-base font-semibold text-charcoal-black"
                >
                  About Sella
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('contact');
                    setDrawerOpen(false);
                  }}
                  className="text-left py-3 font-title text-base font-semibold text-charcoal-black"
                >
                  Contact & Showroom
                </button>
              </nav>
            </div>

            <div className="pt-6 border-t border-outline-variant flex flex-col gap-3">
              <p className="font-body text-xs text-on-surface-variant">Need help choosing a chair?</p>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openWhatsAppModal();
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full bg-terracotta-deep text-on-terracotta-deep font-label text-xs font-semibold"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
