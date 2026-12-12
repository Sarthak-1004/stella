import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ChairVisual } from './ChairVisual';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, navigate } = useStore();
  const [selectedColor, setSelectedColor] = useState<string>('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColor(quickViewProduct.colors[0]?.name ?? '');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
    >
      <div
        onClick={closeQuickView}
        className="fixed inset-0 bg-charcoal-black/55"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden shadow-xl">
        <div className="relative aspect-[4/3] bg-surface-container">
          <ChairVisual
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            silhouette={quickViewProduct.silhouette}
            accentColor={
              quickViewProduct.colors.find((c) => c.name === selectedColor)?.hex ??
              quickViewProduct.colors[0]?.hex
            }
            subtitle={quickViewProduct.material}
          />
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close quick view"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-surface-container-lowest text-charcoal-black flex items-center justify-center border border-outline-variant hover:bg-surface-container transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="qv-title" className="font-headline text-2xl font-medium text-charcoal-black">
              {quickViewProduct.name}
            </h3>
            <span className="font-mono text-base font-medium text-charcoal-black tabular-nums">
              ${quickViewProduct.price}
            </span>
          </div>

          <p className="font-body text-sm text-on-surface-variant">
            {quickViewProduct.material} · {quickViewProduct.dimensions}
          </p>

          <div className="flex items-center gap-2.5 pt-1">
            <span className="font-label text-xs font-semibold text-charcoal-black">Finish:</span>
            <div className="flex items-center gap-2">
              {quickViewProduct.colors.map((color) => {
                const active = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={color.name}
                    title={color.name}
                    className={`w-6 h-6 rounded-full border border-outline-variant transition-transform ${
                      active ? 'ring-2 ring-offset-2 ring-charcoal-black scale-105' : ''
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
            <span className="font-body text-xs text-on-surface-variant">{selectedColor}</span>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct.id, selectedColor);
                closeQuickView();
              }}
              className="flex-1 min-h-[44px] px-4 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => {
                const id = quickViewProduct.id;
                closeQuickView();
                navigate('product', { productId: id });
              }}
              className="min-h-[44px] px-4 rounded-full bg-surface-container text-charcoal-black font-label text-xs font-semibold hover:bg-surface-container-high transition-colors whitespace-nowrap"
            >
              Full Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
