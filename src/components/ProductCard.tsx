import { useState } from 'react';
import { Eye, Heart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { ChairProduct } from '../types/sella';
import { ChairVisual } from './ChairVisual';

interface ProductCardProps {
  product: ChairProduct;
  layout?: 'grid' | 'list';
  showMaterialLine?: boolean;
}

export function ProductCard({
  product,
  layout = 'grid',
  showMaterialLine = true,
}: ProductCardProps) {
  const { navigate, addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const saved = isWishlisted(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id, product.colors[0]?.name);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  if (layout === 'list') {
    return (
      <article className="flex flex-col sm:flex-row rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden transition-transform duration-150 hover:-translate-y-0.5">
        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="relative sm:w-56 aspect-[3/4] sm:aspect-auto sm:min-h-52 bg-surface-container overflow-hidden shrink-0 text-left"
        >
          <ChairVisual
            src={product.image}
            alt={product.name}
            silhouette={product.silhouette}
            accentColor={product.colors[0]?.hex}
            subtitle={product.material}
          />
          {product.discountLabel && (
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-sm bg-terracotta-deep text-on-terracotta-deep font-label text-xs font-semibold tabular-nums">
              {product.discountLabel}
            </span>
          )}
        </button>

        <div className="flex-1 p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-xs text-on-surface-variant">
                {product.categoryLabel} · {product.material}
              </span>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                className="w-9 h-9 rounded-full bg-surface-container-low text-charcoal-black flex items-center justify-center hover:bg-surface-container transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${saved ? 'text-terracotta-deep' : ''}`}
                  fill={saved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('product', { productId: product.id })}
              className="text-left font-title text-lg font-semibold text-charcoal-black hover:text-terracotta-deep transition-colors"
            >
              {product.name}
            </button>

            <p className="font-body text-sm text-on-surface-variant line-clamp-2 max-w-prose">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/60">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-base font-medium text-charcoal-black tabular-nums">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-xs text-on-surface-variant line-through tabular-nums">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openQuickView(product)}
                aria-label={`Quick view ${product.name}`}
                className="w-10 h-10 rounded-full bg-surface-container text-charcoal-black flex items-center justify-center hover:bg-surface-container-high transition-colors"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className="min-h-10 px-5 rounded-full bg-primary text-on-primary font-label text-xs font-semibold hover:bg-dark-grey transition-colors whitespace-nowrap shrink-0"
              >
                {justAdded ? 'Added' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col h-full rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden transition-transform duration-150 hover:-translate-y-0.5">
      <div className="relative aspect-[3/4] bg-surface-container overflow-hidden">
        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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

        {product.discountLabel && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center px-2 py-0.5 rounded-sm bg-terracotta-deep text-on-terracotta-deep font-label text-xs font-semibold tabular-nums pointer-events-none">
            {product.discountLabel}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-surface-container-lowest/95 text-charcoal-black flex items-center justify-center border border-outline-variant transition-colors hover:bg-surface-container"
        >
          <Heart
            className={`w-4 h-4 ${saved ? 'text-terracotta-deep' : ''}`}
            fill={saved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-3.5 flex flex-col gap-1.5 flex-1">
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-accent fill-accent" aria-hidden="true" />
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="text-left font-title text-[15px] font-semibold leading-snug text-charcoal-black hover:text-terracotta-deep transition-colors"
        >
          {product.name}
        </button>

        {showMaterialLine && (
          <p className="font-body text-xs text-on-surface-variant truncate">
            {product.categoryLabel.replace(' Chairs', '')} · {product.material}
          </p>
        )}

        <div className="flex items-baseline gap-2 mt-auto pt-1.5">
          <span className="font-mono text-sm font-medium text-charcoal-black tabular-nums">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="font-mono text-xs text-on-surface-variant line-through tabular-nums">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>

      <footer className="px-3.5 pb-3.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 min-h-[40px] px-3 rounded-full bg-primary text-on-primary font-label text-xs font-semibold transition-colors hover:bg-dark-grey whitespace-nowrap"
        >
          {justAdded ? 'Added' : 'Add to Cart'}
        </button>
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="w-10 h-10 shrink-0 rounded-full bg-surface-container text-charcoal-black flex items-center justify-center hover:bg-surface-container-high transition-colors"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}
