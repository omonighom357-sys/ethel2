import { useCallback, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, PRODUCTS } from './data/catalog';
import { CartItem, CollectionSlug, PageView, Product } from './types/shop';
import { WelcomeIntro } from './components/WelcomeIntro';
import { Navbar } from './components/Navbar';
import { HomepageSections } from './components/HomepageSections';
import { ShopView } from './components/ShopView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';

const CART_STORAGE_KEY = 'ethel_luxury_hair_bag_v2';

export default function App() {
  // Always true on mount/refresh — never persisted to localStorage/sessionStorage/cookies
  const [showIntro, setShowIntro] = useState(true);

  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedCollection, setSelectedCollection] = useState<CollectionSlug | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read failure
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write failure
    }
  }, [cart]);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const addToCart = useCallback(
    (product: Product, length?: number, colour?: string, quantity = 1) => {
      const chosenLength = length ?? product.availableLengths[0];
      const chosenColour = colour ?? product.availableColours[0];
      const cartKey = `${product.id}__${chosenLength}__${chosenColour}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.cartKey === cartKey);
        if (existing) {
          return prev.map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            name: product.name,
            collectionLabel: product.collectionLabel,
            texture: product.texture,
            laceType: product.laceType,
            image: product.image,
            selectedLength: chosenLength,
            selectedColour: chosenColour,
            quantity,
          },
        ];
      });
    },
    []
  );

  const handleQuickAdd = useCallback(
    (product: Product) => {
      addToCart(product, product.availableLengths[0], product.availableColours[0], 1);
      setIsCartOpen(true);
    },
    [addToCart]
  );

  const handleUpdateQuantity = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    setCurrentPage('home');
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
  }, []);

  const handleSelectCollection = useCallback((slug: CollectionSlug) => {
    setSelectedCollection(slug);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoToShop = useCallback(() => {
    setSelectedCollection('all');
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSearch = useCallback(() => {
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      const input = document.getElementById('shop-search-input');
      if (input instanceof HTMLInputElement) input.focus();
    }, 140);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const hasProducts = PRODUCTS.length > 0;

  return (
    <div className="min-h-screen bg-[#FBF8F5] text-[#26181A] flex flex-col">
      {showIntro && <WelcomeIntro onComplete={handleIntroComplete} />}

      <Navbar
        currentPage={currentPage}
        cartCount={cartCount}
        onNavigatePage={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateSection={handleNavigateSection}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={handleOpenSearch}
      />

      <div key={currentPage} className="flex-1 animate-ethel-page-enter">
        {currentPage === 'home' && hasProducts && (
          <HomepageSections
            onSelectCollection={handleSelectCollection}
            onGoToShop={handleGoToShop}
            onViewProduct={(p) => setActiveProduct(p)}
            onQuickAdd={handleQuickAdd}
            onAddToCart={addToCart}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {currentPage === 'shop' && (
          <ShopView
            selectedCollection={selectedCollection}
            searchQuery={searchQuery}
            onChangeCollection={setSelectedCollection}
            onChangeSearch={setSearchQuery}
            onViewProduct={(p) => setActiveProduct(p)}
            onQuickAdd={handleQuickAdd}
            onBackHome={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutView
            items={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onBackToShop={() => {
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </div>

      {/* Product Details Modal */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={addToCart}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Slide-over Shopping Bag */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setCurrentPage('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onBrowseShop={handleGoToShop}
      />

      {/* Floating WhatsApp Concierge Button */}
      {currentPage !== 'checkout' && (
        <a
          href={buildWhatsAppUrl(
            'Hello Ethel Luxury Hair Studio, I would like assistance choosing a luxury wig and requesting a quote.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Ethel Luxury Hair Studio on WhatsApp"
          className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#1F7A4C] hover:bg-[#18633D] text-white text-xs font-semibold shadow-[0_10px_28px_rgba(26,16,18,0.22)] transition-transform hover:scale-105 active:scale-95 min-h-[44px]"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Concierge</span>
        </a>
      )}
    </div>
  );
}
