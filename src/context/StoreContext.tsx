import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CHAIR_PRODUCTS } from '../data/catalog';
import type {
  CartItem,
  CategorySlug,
  ChairProduct,
  FilterState,
  OrderConfirmation,
  PageRoute,
} from '../types/sella';

interface WhatsAppContextPayload {
  title: string;
  prefilledMessage: string;
}

interface StoreContextValue {
  route: PageRoute;
  selectedProductId: string;
  navigate: (route: PageRoute, options?: { productId?: string; category?: CategorySlug | 'all'; search?: string }) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  deliveryFee: number;
  cartTotal: number;
  addToCart: (productId: string, colorName?: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, colorName: string, delta: number) => void;
  removeFromCart: (productId: string, colorName: string) => void;
  clearCart: () => void;
  wishlist: string[];
  wishlistCount: number;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  moveWishlistToCart: (productId: string) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  quickViewProduct: ChairProduct | null;
  openQuickView: (product: ChairProduct) => void;
  closeQuickView: () => void;
  whatsAppModal: WhatsAppContextPayload | null;
  openWhatsAppModal: (payload?: Partial<WhatsAppContextPayload>) => void;
  closeWhatsAppModal: () => void;
  toastMessage: string | null;
  dismissToast: () => void;
  lastOrder: OrderConfirmation | null;
  setLastOrder: React.Dispatch<React.SetStateAction<OrderConfirmation | null>>;
}

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  search: '',
  priceRange: 'all',
  material: 'all',
  color: 'all',
  style: 'all',
  sort: 'popular',
};

const CART_STORAGE_KEY = 'sella_cart_v1';
const WISHLIST_STORAGE_KEY = 'sella_wishlist_v1';

const INITIAL_CART: CartItem[] = [
  { productId: 'aurelia-boucle-lounge', colorName: 'Warm Terracotta', quantity: 1 },
  { productId: 'kanso-ash-dining', colorName: 'Charcoal Ash', quantity: 1 },
];

const INITIAL_WISHLIST: string[] = ['aurelia-boucle-lounge', 'kanso-ash-dining'];

const StoreContext = createContext<StoreContextValue | null>(null);

function parseHash(): { route: PageRoute; productId: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash) return { route: 'home', productId: 'aurelia-boucle-lounge' };
  const [segment, param] = hash.split('/');
  if (segment === 'categories') return { route: 'categories', productId: 'aurelia-boucle-lounge' };
  if (segment === 'products') return { route: 'products', productId: 'aurelia-boucle-lounge' };
  if (segment === 'product' && param) return { route: 'product', productId: param };
  if (segment === 'cart') return { route: 'cart', productId: 'aurelia-boucle-lounge' };
  if (segment === 'wishlist') return { route: 'wishlist', productId: 'aurelia-boucle-lounge' };
  if (segment === 'about') return { route: 'about', productId: 'aurelia-boucle-lounge' };
  if (segment === 'contact') return { route: 'contact', productId: 'aurelia-boucle-lounge' };
  return { route: 'home', productId: 'aurelia-boucle-lounge' };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initialHash = parseHash();
  const [route, setRoute] = useState<PageRoute>(initialHash.route);
  const [selectedProductId, setSelectedProductId] = useState<string>(initialHash.productId);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [quickViewProduct, setQuickViewProduct] = useState<ChairProduct | null>(null);
  const [whatsAppModal, setWhatsAppModal] = useState<WhatsAppContextPayload | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to default seed
    }
    return INITIAL_CART;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to default seed
    }
    return INITIAL_WISHLIST;
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setRoute(parsed.route);
      setSelectedProductId(parsed.productId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate: StoreContextValue['navigate'] = (nextRoute, options) => {
    if (options?.category !== undefined) {
      setFilters((prev) => ({
        ...prev,
        category: options.category ?? 'all',
        search: options.search !== undefined ? options.search : prev.search,
      }));
    } else if (options?.search !== undefined) {
      setFilters((prev) => ({ ...prev, search: options.search ?? '' }));
    }

    if (options?.productId) {
      setSelectedProductId(options.productId);
    }

    setRoute(nextRoute);
    const hashTarget =
      nextRoute === 'home'
        ? '#/'
        : nextRoute === 'product'
          ? `#/product/${options?.productId ?? selectedProductId}`
          : `#/${nextRoute}`;
    if (window.location.hash !== hashTarget) {
      window.history.pushState(null, '', hashTarget);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (productId: string, colorName?: string, quantity = 1) => {
    const product = CHAIR_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const resolvedColor = colorName ?? product.colors[0]?.name ?? 'Standard Finish';

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.colorName === resolvedColor
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, colorName: resolvedColor, quantity }];
    });
    setToastMessage(`Added ${product.name} to bag`);
  };

  const updateCartQuantity = (productId: string, colorName: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.colorName === colorName
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, colorName: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.colorName === colorName))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = CHAIR_PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) setToastMessage(`Removed ${product.name} from saved chairs`);
        return prev.filter((id) => id !== productId);
      }
      if (product) setToastMessage(`Saved ${product.name} to wishlist`);
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const moveWishlistToCart = (productId: string) => {
    addToCart(productId);
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const prod = CHAIR_PRODUCTS.find((p) => p.id === item.productId);
      return sum + (prod ? prod.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const deliveryFee = cartSubtotal === 0 ? 0 : cartSubtotal >= 500 ? 0 : 25;
  const cartTotal = cartSubtotal + deliveryFee;
  const wishlistCount = wishlist.length;

  const openQuickView = (product: ChairProduct) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);

  const openWhatsAppModal = (payload?: Partial<WhatsAppContextPayload>) => {
    setWhatsAppModal({
      title: payload?.title ?? 'Sella WhatsApp Concierge',
      prefilledMessage:
        payload?.prefilledMessage ??
        'Hi Sella team! Could you share fabric swatches and delivery timing for your chairs?',
    });
  };

  const closeWhatsAppModal = () => setWhatsAppModal(null);
  const dismissToast = () => setToastMessage(null);

  return (
    <StoreContext.Provider
      value={{
        route,
        selectedProductId,
        navigate,
        cart,
        cartCount,
        cartSubtotal,
        deliveryFee,
        cartTotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        wishlistCount,
        toggleWishlist,
        isWishlisted,
        moveWishlistToCart,
        filters,
        setFilters,
        resetFilters,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        whatsAppModal,
        openWhatsAppModal,
        closeWhatsAppModal,
        toastMessage,
        dismissToast,
        lastOrder,
        setLastOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
