import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { navigate, openWhatsAppModal } = useStore();

  return (
    <footer id="footer" className="bg-charcoal-black text-warm-off-white pt-12 pb-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left font-display text-2xl font-medium text-on-primary"
          >
            Sella
          </button>
          <p className="font-body text-xs leading-relaxed text-surface-container">
            Curated seating studio offering 60+ chair designs across dining, ergonomic office, lounge, and outdoor living.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-label text-sm font-semibold text-on-primary">Shop Categories</h3>
          <ul className="flex flex-col gap-1.5 font-body text-xs text-surface-container">
            <li>
              <button
                type="button"
                onClick={() => navigate('products', { category: 'office' })}
                className="hover:text-on-primary transition-colors text-left"
              >
                Office &amp; Ergonomic Chairs
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('products', { category: 'dining' })}
                className="hover:text-on-primary transition-colors text-left"
              >
                Dining &amp; Wooden Chairs
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('products', { category: 'lounge' })}
                className="hover:text-on-primary transition-colors text-left"
              >
                Lounge &amp; Recliner Chairs
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('products', { category: 'bar' })}
                className="hover:text-on-primary transition-colors text-left"
              >
                Bar, Visitor &amp; Outdoor
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-label text-sm font-semibold text-on-primary">Quick Links</h3>
          <ul className="flex flex-col gap-1.5 font-body text-xs text-surface-container">
            <li>
              <button
                type="button"
                onClick={() => navigate('products', { category: 'all' })}
                className="hover:text-on-primary transition-colors text-left"
              >
                All Products
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('categories')}
                className="hover:text-on-primary transition-colors text-left"
              >
                14 Chair Categories
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="hover:text-on-primary transition-colors text-left"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('wishlist')}
                className="hover:text-on-primary transition-colors text-left"
              >
                Saved Wishlist
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-label text-sm font-semibold text-on-primary">Contact &amp; WhatsApp</h3>
          <p className="font-body text-xs text-surface-container">
            Showroom: 214 Mercer St, Design District
          </p>
          <p className="font-mono text-xs text-surface-container tabular-nums">
            hello@sellaseating.com
          </p>
          <button
            type="button"
            onClick={() => openWhatsAppModal()}
            className="inline-flex self-start items-center gap-1.5 px-3.5 py-2 rounded-full bg-terracotta-deep text-on-terracotta-deep font-label text-xs font-semibold mt-1 hover:bg-accent transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp Support</span>
          </button>
          <div className="flex items-center gap-4 pt-1 font-label text-xs text-surface-container">
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="hover:text-on-primary transition-colors"
            >
              Showroom Visit
            </button>
            <button
              type="button"
              onClick={() => navigate('cart')}
              className="hover:text-on-primary transition-colors"
            >
              Shopping Bag
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
