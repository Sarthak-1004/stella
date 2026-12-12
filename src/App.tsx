/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuickViewModal } from './components/QuickViewModal';
import { Toast } from './components/Toast';
import { WhatsAppModal } from './components/WhatsAppModal';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutUsPage } from './pages/AboutUsPage';
import { AllProductsPage } from './pages/AllProductsPage';
import { CategoryListingPage } from './pages/CategoryListingPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ShoppingCartPage } from './pages/ShoppingCartPage';
import { WishlistPage } from './pages/WishlistPage';

function SellaShell() {
  const { route, openWhatsAppModal } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header />

      {route === 'home' && <HomePage />}
      {route === 'categories' && <CategoryListingPage />}
      {route === 'products' && <AllProductsPage />}
      {route === 'product' && <ProductDetailsPage />}
      {route === 'cart' && <ShoppingCartPage />}
      {route === 'wishlist' && <WishlistPage />}
      {route === 'about' && <AboutUsPage />}
      {route === 'contact' && <ContactUsPage />}

      <Footer />

      {/* Floating WhatsApp Enquiry Button */}
      <button
        type="button"
        onClick={() => openWhatsAppModal()}
        aria-label="Enquire on WhatsApp"
        className={`${
          route === 'product' ? 'hidden lg:inline-flex' : 'inline-flex'
        } fixed bottom-4 right-4 z-30 items-center gap-2 min-h-[44px] px-4 rounded-full bg-charcoal-black text-on-primary border border-outline-variant shadow-lg hover:bg-terracotta-deep transition-colors`}
      >
        <MessageCircle className="w-4 h-4 text-accent" aria-hidden="true" />
        <span className="font-label text-xs font-semibold">WhatsApp</span>
      </button>

      <QuickViewModal />
      <WhatsAppModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <SellaShell />
    </StoreProvider>
  );
}
