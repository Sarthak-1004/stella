import { Heart, Trash2 } from 'lucide-react';
import { ChairVisual } from '../components/ChairVisual';
import { useStore } from '../context/StoreContext';
import { CHAIR_PRODUCTS } from '../data/catalog';

export function WishlistPage() {
  const { wishlist, toggleWishlist, moveWishlistToCart, navigate } = useStore();

  const savedChairs = CHAIR_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] font-semibold text-charcoal-black">
            Saved Chairs
          </h1>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Keep favourites handy while comparing finishes and dimensions.
          </p>
        </div>
        <span className="font-mono text-xs text-on-surface-variant tabular-nums shrink-0">
          {savedChairs.length} saved
        </span>
      </div>

      {savedChairs.length === 0 ? (
        <section className="py-16 px-6 rounded-2xl bg-surface-container-lowest border border-outline-variant text-center flex flex-col items-center gap-3">
          <Heart className="w-10 h-10 text-on-surface-variant" aria-hidden="true" />
          <h2 className="font-headline text-2xl font-medium text-charcoal-black">
            No saved chairs yet
          </h2>
          <p className="font-body text-sm text-on-surface-variant max-w-md">
            Tap the heart icon on any chair to save silhouettes and compare finishes later.
          </p>
          <button
            type="button"
            onClick={() => navigate('products', { category: 'all' })}
            className="mt-2 min-h-12 px-6 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors"
          >
            Browse All Chairs
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          {savedChairs.map((product) => (
            <article
              key={product.id}
              className="flex flex-col h-full rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden"
            >
              <div className="relative aspect-[3/4] bg-surface-container overflow-hidden">
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: product.id })}
                  className="w-full h-full block text-left"
                  aria-label={`View ${product.name}`}
                >
                  <ChairVisual
                    src={product.image}
                    alt={product.name}
                    silhouette={product.silhouette}
                    accentColor={product.colors[0]?.hex}
                    subtitle={product.material}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-surface-container-lowest/95 text-charcoal-black flex items-center justify-center border border-outline-variant hover:text-error transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-3.5 flex flex-col gap-1 flex-1">
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: product.id })}
                  className="text-left font-title text-[15px] font-semibold text-charcoal-black hover:text-terracotta-deep"
                >
                  {product.name}
                </button>
                <p className="font-body text-xs text-on-surface-variant">{product.material}</p>
                <p className="font-mono text-sm font-medium text-charcoal-black tabular-nums mt-auto pt-1.5">
                  ${product.price}
                </p>
              </div>

              <footer className="px-3.5 pb-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => moveWishlistToCart(product.id)}
                  className="flex-1 min-h-10 inline-flex items-center justify-center rounded-full bg-primary text-on-primary font-label text-xs font-semibold hover:bg-dark-grey transition-colors"
                >
                  Move to Bag
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
