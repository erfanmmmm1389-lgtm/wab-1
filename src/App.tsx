import React, { useState, useEffect } from 'react';
import { CurrentPage, Product, Size, ColorVariant } from './types';
import { products } from './data/products';
import { CartProvider, useCart } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { CartDrawer } from './components/CartDrawer';
import { Toast } from './components/Toast';
import { SizeGuideModal } from './components/SizeGuideModal';

import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Collections } from './pages/Collections';
import { Categories } from './pages/Categories';
import { Favorites } from './pages/Favorites';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

const MainLayout: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<CurrentPage>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(products[0]);
  const [initialFilterParam, setInitialFilterParam] = useState<string | undefined>(undefined);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isGlobalSizeGuideOpen, setIsGlobalSizeGuideOpen] = useState(false);

  const { addToCart, setIsCartOpen } = useCart();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedProduct]);

  const handleNavigate = (page: CurrentPage, param?: string) => {
    setInitialFilterParam(param);
    setCurrentPage(page);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-details');
  };

  const handleBuyNow = (product: Product, size: Size, color: ColorVariant, quantity: number) => {
    addToCart(product, size, color, quantity);
    setIsCartOpen(false);
    setCurrentPage('checkout');
  };

  const handleSearchSubmit = (query: string) => {
    setInitialFilterParam(undefined);
    setCurrentPage('shop');
  };

  const handleNavigateToProductById = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      handleSelectProduct(prod);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBF9] text-[#121212] selection:bg-[#121212] selection:text-white">
      {/* Header (Desktop + Mobile) */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <Home
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentPage === 'shop' && (
          <Shop
            initialFilter={{ category: initialFilterParam }}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentPage === 'product-details' && selectedProduct && (
          <ProductDetails
            product={selectedProduct}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onBuyNow={handleBuyNow}
          />
        )}

        {currentPage === 'collections' && (
          <Collections onNavigate={handleNavigate} />
        )}

        {currentPage === 'categories' && (
          <Categories onNavigate={handleNavigate} />
        )}

        {currentPage === 'favorites' && (
          <Favorites
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentPage === 'cart' && (
          <Cart
            onNavigate={handleNavigate}
            onNavigateToCheckout={() => setCurrentPage('checkout')}
            onNavigateToProduct={handleNavigateToProductById}
          />
        )}

        {currentPage === 'checkout' && (
          <Checkout onNavigate={handleNavigate} />
        )}

        {currentPage === 'about' && (
          <About onNavigate={handleNavigate} />
        )}

        {currentPage === 'contact' && (
          <Contact />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSizeGuide={() => setIsGlobalSizeGuideOpen(true)}
      />

      {/* Mobile Fixed Bottom Navigation */}
      <MobileBottomNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Global Slide-Over Cart Drawer */}
      <CartDrawer
        onNavigateToCheckout={() => setCurrentPage('checkout')}
        onNavigateToCart={() => setCurrentPage('cart')}
        onNavigateToShop={() => setCurrentPage('shop')}
        onNavigateToProduct={handleNavigateToProductById}
      />

      {/* Instant Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Global Size Guide Modal */}
      <SizeGuideModal
        isOpen={isGlobalSizeGuideOpen}
        onClose={() => setIsGlobalSizeGuideOpen(false)}
      />

      {/* Action Toast */}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <MainLayout />
      </CartProvider>
    </FavoritesProvider>
  );
}
