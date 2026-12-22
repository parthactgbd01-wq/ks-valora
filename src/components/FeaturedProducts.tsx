import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Product } from '../lib/types';
import ProductCard from './ProductCard';
import Reveal from './Reveal';

interface FeaturedProductsProps {
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  refreshKey: number;
}

const filters = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New Arrivals' },
  { key: 'womens', label: "Women's" },
  { key: 'mens', label: "Men's" },
  { key: 'kids', label: "Kids'" },
  { key: 'winter', label: 'Winter' },
];

export default function FeaturedProducts({ onAddToCart, refreshKey }: FeaturedProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const { data, error: err } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (cancelled) return;
      if (err) {
        setError('We could not load the collection right now. Please refresh in a moment.');
        setProducts([]);
      } else {
        setProducts(data ?? []);
        setError(null);
      }
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const visible = filter === 'all' ? products : products.filter((p) => p.category === filter);

  return (
    <section id="shop" className="py-12 sm:py-20 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-7 sm:mb-10">
          <p className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-3">Handpicked Selection</p>
          <h2 className="font-display text-3xl sm:text-5xl text-white mb-6 sm:mb-8">Featured Products</h2>

          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.15em] border transition-all duration-300 ${
                  filter === f.key
                    ? 'border-gold-500 bg-gold-500 text-ink-950 font-semibold'
                    : 'border-white/15 text-white/60 hover:border-gold-400 hover:text-gold-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-ink-900/60 border border-white/5 animate-pulse">
                <div className="aspect-[3/4] bg-ink-800" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-ink-800 rounded w-3/4" />
                  <div className="h-4 bg-ink-800 rounded w-1/3" />
                  <div className="h-10 bg-ink-800 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <p className="text-center text-white/60 py-16">{error}</p>
        )}

        {!loading && !error && visible.length === 0 && (
          <p className="text-center text-white/60 py-16">No products in this collection yet. Check back soon.</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-4">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 80}>
              <ProductCard product={p} onAddToCart={onAddToCart} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
