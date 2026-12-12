import { useEffect, useState } from 'react';
import { ArrowLeft, Heart, MessageCircle, Minus, Plus, Star } from 'lucide-react';
import { ChairVisual } from '../components/ChairVisual';
import { useStore } from '../context/StoreContext';
import { CHAIR_PRODUCTS, EDITORIAL_IMAGE, HERO_IMAGE } from '../data/catalog';

export function ProductDetailsPage() {
  const {
    selectedProductId,
    navigate,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openWhatsAppModal,
  } = useStore();

  const product =
    CHAIR_PRODUCTS.find((p) => p.id === selectedProductId) ?? CHAIR_PRODUCTS[0];

  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? '');
  const [quantity, setQuantity] = useState(1);
  const [activeThumb, setActiveThumb] = useState<0 | 1 | 2>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedColor(product.colors[0]?.name ?? '');
    setQuantity(1);
    setActiveThumb(0);
  }, [product.id, product.colors]);

  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) ?? product.colors[0];

  const saved = isWishlisted(product.id);
  const related = CHAIR_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product.id, selectedColor, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1000);
  };

  const secondaryRoomImg =
    product.category === 'dining' || product.category === 'wooden'
      ? HERO_IMAGE
      : EDITORIAL_IMAGE;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 pb-28 lg:pb-12 flex flex-col gap-10">
      {/* Contextual Sub-Navigation */}
      <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-3">
        <button
          type="button"
          onClick={() => navigate('products')}
          className="inline-flex items-center gap-1.5 text-charcoal-black hover:text-terracotta-deep font-label text-xs font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Chairs</span>
        </button>

        <span className="font-mono text-xs text-on-surface-variant">
          {product.categoryLabel}
        </span>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-surface-container text-charcoal-black font-label text-xs font-semibold transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${saved ? 'text-terracotta-deep' : ''}`}
            fill={saved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          <span>{saved ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      {/* Main Split: Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Product Image Gallery */}
        <section className="lg:col-span-7 flex flex-col gap-3" aria-label="Product gallery">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-surface-container border border-outline-variant">
            {activeThumb === 0 && (
              <ChairVisual
                src={product.image}
                alt={`${product.name} studio view`}
                silhouette={product.silhouette}
                accentColor={activeColorObj?.hex}
                subtitle={product.material}
              />
            )}
            {activeThumb === 1 && (
              <ChairVisual
                src={secondaryRoomImg}
                alt={`${product.name} architectural room context`}
                silhouette={product.silhouette}
                accentColor={activeColorObj?.hex}
                subtitle="Studio & Material Context"
              />
            )}
            {activeThumb === 2 && (
              <ChairVisual
                mode="blueprint"
                alt={`${product.name} dimensional specification`}
                silhouette={product.silhouette}
                accentColor={activeColorObj?.hex}
                dimensions={product.dimensions}
              />
            )}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => setActiveThumb(0)}
              aria-label="Studio front view"
              className={`aspect-[3/4] rounded-xl overflow-hidden bg-surface-container ${
                activeThumb === 0
                  ? 'border-2 border-charcoal-black'
                  : 'border border-outline-variant opacity-80 hover:opacity-100'
              }`}
            >
              <ChairVisual
                src={product.image}
                alt="Front studio thumbnail"
                silhouette={product.silhouette}
                accentColor={activeColorObj?.hex}
              />
            </button>

            <button
              type="button"
              onClick={() => setActiveThumb(1)}
              aria-label="Room styling view"
              className={`aspect-[3/4] rounded-xl overflow-hidden bg-surface-container ${
                activeThumb === 1
                  ? 'border-2 border-charcoal-black'
                  : 'border border-outline-variant opacity-80 hover:opacity-100'
              }`}
            >
              <ChairVisual
                src={secondaryRoomImg}
                alt="Room context thumbnail"
                silhouette={product.silhouette}
                accentColor={activeColorObj?.hex}
              />
            </button>

            <button
              type="button"
              onClick={() => setActiveThumb(2)}
              aria-label="Dimensions & profile view"
              className={`aspect-[3/4] rounded-xl overflow-hidden bg-surface-container ${
                activeThumb === 2
                  ? 'border-2 border-charcoal-black'
                  : 'border border-outline-variant opacity-80 hover:opacity-100'
              }`}
            >
              <ChairVisual
                mode="blueprint"
                alt="Dimensions elevation thumbnail"
                silhouette={product.silhouette}
                accentColor={activeColorObj?.hex}
                dimensions={product.dimensions}
              />
            </button>
          </div>
        </section>

        {/* Contiguous Sticky Purchase Module */}
        <section className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigate('products', { category: product.category })}
                className="font-label text-xs font-semibold text-terracotta-deep uppercase tracking-wide hover:underline"
              >
                {product.categoryLabel}
              </button>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-accent fill-accent" aria-hidden="true" />
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <h1 className="font-display text-[32px] leading-[38px] sm:text-[42px] sm:leading-[48px] font-semibold text-charcoal-black text-balance">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="font-mono text-2xl font-medium text-charcoal-black tabular-nums">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-sm text-on-surface-variant line-through tabular-nums">
                  ${product.originalPrice}
                </span>
              )}
              {product.discountLabel && (
                <span className="px-2 py-0.5 rounded-sm bg-terracotta-deep text-on-terracotta-deep font-label text-xs font-semibold tabular-nums">
                  Save {product.discountLabel.replace('-', '')}
                </span>
              )}
            </div>
          </div>

          <p className="font-body text-sm leading-relaxed text-on-surface text-pretty">
            {product.description}
          </p>

          {/* Available Colours */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-semibold text-charcoal-black">
              Colour: <span className="text-on-surface-variant font-medium">{selectedColor}</span>
            </span>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => {
                const active = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={color.name}
                    title={color.name}
                    className={`w-9 h-9 rounded-full border border-outline-variant transition-transform ${
                      active ? 'ring-2 ring-offset-2 ring-charcoal-black scale-105' : ''
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Specifications */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant">
            <div>
              <span className="font-label text-xs font-semibold text-on-surface-variant">Material</span>
              <p className="font-body text-sm text-charcoal-black mt-0.5">{product.material}</p>
            </div>
            <div>
              <span className="font-label text-xs font-semibold text-on-surface-variant">Dimensions</span>
              <p className="font-mono text-xs text-charcoal-black mt-1 tabular-nums">
                {product.dimensions}
              </p>
            </div>
            <div>
              <span className="font-label text-xs font-semibold text-on-surface-variant">Style</span>
              <p className="font-body text-sm text-charcoal-black mt-0.5">{product.style}</p>
            </div>
            <div>
              <span className="font-label text-xs font-semibold text-on-surface-variant">Load Rating</span>
              <p className="font-mono text-xs text-charcoal-black mt-1 tabular-nums">
                {product.weightCapacity}
              </p>
            </div>
          </div>

          {/* Quantity Selector & Desktop CTAs */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="font-label text-xs font-semibold text-charcoal-black">Quantity</span>
              <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-charcoal-black hover:bg-surface-container rounded-l-full"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-8 text-center font-mono text-sm text-charcoal-black tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-charcoal-black hover:bg-surface-container rounded-r-full"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 min-h-12 px-6 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors tabular-nums"
              >
                {addedFeedback
                  ? 'Added to Bag'
                  : `Add to Cart — $${(product.price * quantity).toLocaleString()}`}
              </button>
              <button
                type="button"
                onClick={() =>
                  openWhatsAppModal({
                    title: `Enquire: ${product.name}`,
                    prefilledMessage: `Hi Sella team! I'm interested in the ${product.name} in ${selectedColor} (Qty: ${quantity}). Could you share delivery timing and swatch details?`,
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 min-h-12 px-5 rounded-full bg-terracotta-deep text-on-terracotta-deep font-label text-sm font-semibold hover:bg-charcoal-black transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Related Products */}
      <section className="flex flex-col gap-4 pt-6 border-t border-outline-variant">
        <h2 className="font-headline text-2xl font-medium text-charcoal-black">Related Chairs</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate('product', { productId: item.id })}
              className="rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden text-left hover:-translate-y-0.5 transition-transform"
            >
              <div className="aspect-[3/4] bg-surface-container">
                <ChairVisual
                  src={item.image}
                  alt={item.name}
                  silhouette={item.silhouette}
                  accentColor={item.colors[0]?.hex}
                  subtitle={item.material}
                />
              </div>
              <div className="p-3.5">
                <h3 className="font-title text-[15px] font-semibold text-charcoal-black">
                  {item.name}
                </h3>
                <p className="font-mono text-sm text-charcoal-black tabular-nums mt-1">
                  ${item.price}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Sticky Mobile Bottom Purchase Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest border-t border-outline-variant px-4 py-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() =>
            openWhatsAppModal({
              title: `Enquire: ${product.name}`,
              prefilledMessage: `Hi Sella team! I'm interested in the ${product.name} in ${selectedColor}.`,
            })
          }
          aria-label="WhatsApp Enquiry"
          className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-full bg-surface-container text-charcoal-black border border-outline-variant font-label text-xs font-semibold shrink-0"
        >
          <MessageCircle className="w-4 h-4 text-terracotta-deep" aria-hidden="true" />
          <span>Enquire</span>
        </button>
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex-1 min-h-11 px-4 rounded-full bg-primary text-on-primary font-label text-sm font-semibold tabular-nums"
        >
          {addedFeedback
            ? 'Added to Bag'
            : `Add to Cart — $${(product.price * quantity).toLocaleString()}`}
        </button>
      </div>
    </main>
  );
}
