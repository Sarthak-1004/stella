import { useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ChairVisual } from '../components/ChairVisual';
import { useStore } from '../context/StoreContext';
import { CHAIR_PRODUCTS } from '../data/catalog';

export function ShoppingCartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    navigate,
    openWhatsAppModal,
    lastOrder,
    setLastOrder,
  } = useStore();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');

  const resolvedItems = cart
    .map((item) => {
      const product = CHAIR_PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        ...item,
        product,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;

    const orderNum = `SL-${Math.floor(1040 + Math.random() * 8900)}`;
    setLastOrder({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      items: resolvedItems.map((entry) => ({
        name: entry.product.name,
        colorName: entry.colorName,
        quantity: entry.quantity,
        unitPrice: entry.product.price,
      })),
      subtotal: cartSubtotal,
      deliveryFee,
      total: cartTotal,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });

    clearCart();
    setCheckoutOpen(false);
  };

  const handleWhatsAppOrder = () => {
    const summaryLines = resolvedItems
      .map(
        (entry) =>
          `• ${entry.quantity}× ${entry.product.name} (${entry.colorName}) — $${entry.product.price * entry.quantity}`
      )
      .join('\n');
    openWhatsAppModal({
      title: 'Order via WhatsApp',
      prefilledMessage: `Hi Sella team! I'd like to place an order for:\n${summaryLines}\nEstimated Total: $${cartTotal}`,
    });
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-display text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] font-semibold text-charcoal-black">
          Shopping Bag
        </h1>
        <span className="font-mono text-xs text-on-surface-variant tabular-nums">
          {cartCount} {cartCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {lastOrder && resolvedItems.length === 0 ? (
        <section className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-5 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-terracotta-soft text-terracotta-deep flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs text-terracotta-deep uppercase tracking-wide">
                Order Confirmed · {lastOrder.createdAt}
              </p>
              <h2 className="font-headline text-2xl font-medium text-charcoal-black">
                Order #{lastOrder.orderNumber} — Preparing Shipment
              </h2>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-2 font-body text-sm">
            <p className="text-charcoal-black">
              <span className="font-semibold">Recipient:</span> {lastOrder.customerName} ({lastOrder.phone})
            </p>
            <p className="text-on-surface-variant">
              <span className="font-semibold text-charcoal-black">Delivery Address:</span> {lastOrder.address}
            </p>
            <p className="text-on-surface-variant">
              <span className="font-semibold text-charcoal-black">Payment:</span>{' '}
              {lastOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment'}
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-outline-variant pt-4">
            {lastOrder.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="font-body text-charcoal-black">
                  {item.quantity}× {item.name} ({item.colorName})
                </span>
                <span className="font-mono text-charcoal-black tabular-nums">
                  ${(item.unitPrice * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2 border-t border-outline-variant font-semibold">
              <span className="font-title text-base text-charcoal-black">Total Paid</span>
              <span className="font-mono text-lg text-charcoal-black tabular-nums">
                ${lastOrder.total.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setLastOrder(null);
                navigate('products', { category: 'all' });
              }}
              className="min-h-11 px-6 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </section>
      ) : resolvedItems.length === 0 ? (
        <section className="py-16 px-6 rounded-2xl bg-surface-container-lowest border border-outline-variant text-center flex flex-col items-center gap-3">
          <ShoppingBag className="w-10 h-10 text-on-surface-variant" aria-hidden="true" />
          <h2 className="font-headline text-2xl font-medium text-charcoal-black">
            Your shopping bag is empty
          </h2>
          <p className="font-body text-sm text-on-surface-variant max-w-md">
            Explore our 60+ curated chair designs across dining, ergonomic office, and lounge seating.
          </p>
          <button
            type="button"
            onClick={() => navigate('products', { category: 'all' })}
            className="mt-2 min-h-12 px-6 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors"
          >
            Explore All Chairs
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Cart Items */}
          <section className="lg:col-span-7 flex flex-col gap-3">
            {resolvedItems.map(({ product, colorName, quantity }) => {
              const colorObj =
                product.colors.find((c) => c.name === colorName) ?? product.colors[0];
              return (
                <article
                  key={`${product.id}-${colorName}`}
                  className="flex gap-3.5 p-3.5 rounded-2xl bg-surface-container-lowest border border-outline-variant"
                >
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="w-24 h-28 rounded-xl overflow-hidden bg-surface-container shrink-0"
                    aria-label={`View ${product.name}`}
                  >
                    <ChairVisual
                      src={product.image}
                      alt={product.name}
                      silhouette={product.silhouette}
                      accentColor={colorObj?.hex}
                    />
                  </button>

                  <div className="flex-1 flex flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => navigate('product', { productId: product.id })}
                          className="text-left font-title text-[15px] font-semibold text-charcoal-black hover:text-terracotta-deep"
                        >
                          {product.name}
                        </button>
                        <p className="font-body text-xs text-on-surface-variant">
                          {colorName} · {product.material}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-medium text-charcoal-black tabular-nums shrink-0">
                        ${(product.price * quantity).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center rounded-full border border-outline-variant">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, colorName, -1)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="w-8 h-8 flex items-center justify-center hover:bg-surface-container rounded-l-full"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, colorName, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="w-8 h-8 flex items-center justify-center hover:bg-surface-container rounded-r-full"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id, colorName)}
                        aria-label={`Remove ${product.name}`}
                        className="p-2 rounded-full text-on-surface-variant hover:text-error hover:bg-surface-container transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Order Summary */}
          <aside className="lg:col-span-5 p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
            <h2 className="font-headline text-2xl font-medium text-charcoal-black">
              Order Summary
            </h2>

            <div className="flex flex-col gap-2.5 border-b border-outline-variant pb-4">
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="font-mono text-sm font-medium text-charcoal-black tabular-nums">
                  ${cartSubtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-on-surface-variant">Delivery</span>
                <span className="font-mono text-xs text-terracotta-deep tabular-nums">
                  {deliveryFee === 0 ? 'Free (Over $500)' : `$${deliveryFee}`}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-title text-lg font-semibold text-charcoal-black">
                Estimated Total
              </span>
              <span className="font-mono text-2xl font-medium text-charcoal-black tabular-nums">
                ${cartTotal.toLocaleString()}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="w-full min-h-12 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-grey transition-colors"
            >
              Proceed to Checkout
            </button>

            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="w-full min-h-11 inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-container text-charcoal-black border border-outline-variant font-label text-xs font-semibold hover:bg-surface-container-high transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-terracotta-deep" aria-hidden="true" />
              <span>Order via WhatsApp</span>
            </button>
          </aside>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-title"
        >
          <div
            onClick={() => setCheckoutOpen(false)}
            className="fixed inset-0 bg-charcoal-black/55"
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 id="checkout-title" className="font-headline text-2xl font-medium text-charcoal-black">
                Checkout
              </h2>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="co-name" className="font-label text-xs font-semibold text-charcoal-black">
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Elena Rossi"
                  className="min-h-11 px-3.5 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="co-phone" className="font-label text-xs font-semibold text-charcoal-black">
                  Phone Number
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-8910"
                  className="min-h-11 px-3.5 rounded-lg bg-surface border border-outline-variant font-mono text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="co-address" className="font-label text-xs font-semibold text-charcoal-black">
                  Delivery Address &amp; Postal Code
                </label>
                <textarea
                  id="co-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="214 Mercer St, Apt 4B, New York, NY 10012"
                  className="p-3.5 rounded-lg bg-surface border border-outline-variant font-body text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-charcoal-black">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`min-h-11 px-3 rounded-xl border font-label text-xs font-semibold transition-colors ${
                      paymentMethod === 'card'
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface border-outline-variant text-charcoal-black'
                    }`}
                  >
                    Card Payment
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`min-h-11 px-3 rounded-xl border font-label text-xs font-semibold transition-colors ${
                      paymentMethod === 'cod'
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface border-outline-variant text-charcoal-black'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant flex items-center justify-between">
                <span className="font-body text-xs text-on-surface-variant">
                  Total ({cartCount} {cartCount === 1 ? 'chair' : 'chairs'})
                </span>
                <span className="font-mono text-lg font-medium text-charcoal-black tabular-nums">
                  ${cartTotal.toLocaleString()}
                </span>
              </div>

              <button
                type="submit"
                className="w-full min-h-12 rounded-full bg-terracotta-deep text-on-terracotta-deep font-label text-sm font-semibold hover:bg-charcoal-black transition-colors tabular-nums"
              >
                Place Order — ${cartTotal.toLocaleString()}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
