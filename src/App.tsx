import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import SpecialOffers from './components/SpecialOffers';
import WhyChoose from './components/WhyChoose';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartDrawer, { cartItemKey } from './components/CartDrawer';
import ProductManager from './components/ProductManager';
import type { CartItem, Product } from './lib/types';

const CART_STORAGE_KEY = 'ks-valora-cart';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [productsRefreshKey, setProductsRefreshKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // storage unavailable; cart stays in memory
    }
  }, [cart]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = useCallback((product: Product, size: string, color: string, quantity: number) => {
    setCart((prev) => {
      const key = cartItemKey(product.id, size, color);
      const existing = prev.find(
        (i) => cartItemKey(i.product.id, i.size, i.color) === key
      );
      if (existing) {
        return prev.map((i) =>
          cartItemKey(i.product.id, i.size, i.color) === key
            ? { ...i, quantity: Math.min(20, i.quantity + quantity) }
            : i
        );
      }
      return [...prev, { product, size, color, quantity }];
    });
    setToast(`${product.name} added to cart`);
  }, []);

  const changeQuantity = useCallback((key: string, quantity: number) => {
    setCart((prev) =>
      prev.map((i) =>
        cartItemKey(i.product.id, i.size, i.color) === key ? { ...i, quantity } : i
      )
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => cartItemKey(i.product.id, i.size, i.color) !== key));
  }, []);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-ink-950 font-body antialiased">
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onAdminOpen={() => setAdminOpen(true)}
      />

      <main>
        <Hero />
        <Categories />
        <FeaturedProducts onAddToCart={addToCart} refreshKey={productsRefreshKey} />
        <SpecialOffers />
        <WhyChoose />
        <Reviews />
        <Contact cart={cart} />
      </main>

      <Footer cart={cart} />

      <ProductManager
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onProductCreated={() => setProductsRefreshKey((value) => value + 1)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onQuantityChange={changeQuantity}
        onRemove={removeFromCart}
      />

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-gold-500 text-ink-950 px-6 py-3 text-sm font-medium shadow-xl shadow-black/40 animate-fade-in-up">
          {toast}
        </div>
      )}
    </div>
  );
}
