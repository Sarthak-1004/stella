export type PageRoute =
  | 'home'
  | 'categories'
  | 'products'
  | 'product'
  | 'cart'
  | 'wishlist'
  | 'about'
  | 'contact';

export type CategorySlug =
  | 'office'
  | 'dining'
  | 'lounge'
  | 'bar'
  | 'outdoor'
  | 'executive'
  | 'ergonomic'
  | 'wooden'
  | 'plastic'
  | 'gaming'
  | 'visitor'
  | 'recliner'
  | 'folding'
  | 'study';

export type MaterialGroup =
  | 'Solid Oak & Ash'
  | 'Boucle & Linen'
  | 'Full-Grain Leather'
  | 'Breathable Mesh'
  | 'Moulded & Steel';

export type StyleGroup =
  | 'Scandinavian'
  | 'Modern Minimalist'
  | 'Mid-Century';

export interface ColorOption {
  name: string;
  hex: string;
  swatchGroup: 'terracotta' | 'charcoal' | 'beige' | 'offwhite';
}

export type SilhouetteType =
  | 'lounge'
  | 'dining'
  | 'ergonomic'
  | 'recliner'
  | 'executive'
  | 'barstool'
  | 'outdoor'
  | 'folding';

export interface ChairProduct {
  id: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  rating: number;
  reviewCount: number;
  material: string;
  materialGroup: MaterialGroup;
  dimensions: string;
  weightCapacity: string;
  style: StyleGroup;
  description: string;
  image?: string;
  silhouette: SilhouetteType;
  colors: ColorOption[];
  isBestseller?: boolean;
  isNew?: boolean;
  popularityScore: number;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  styleCount: number;
  featured?: boolean;
  image?: string;
  silhouette: SilhouetteType;
  tagline: string;
}

export interface CartItem {
  productId: string;
  colorName: string;
  quantity: number;
}

export interface FilterState {
  category: CategorySlug | 'all';
  search: string;
  priceRange: 'all' | 'under-250' | '250-500' | '500-plus';
  material: MaterialGroup | 'all';
  color: 'all' | 'terracotta' | 'charcoal' | 'beige' | 'offwhite';
  style: StyleGroup | 'all';
  sort: 'popular' | 'newest' | 'price-asc' | 'price-desc';
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'card' | 'cod';
  items: Array<{
    name: string;
    colorName: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  initials: string;
  author: string;
  role: string;
  quote: string;
  rating: number;
}
