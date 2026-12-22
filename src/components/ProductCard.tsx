import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Product } from '../lib/types';
import { formatTaka } from '../lib/whatsapp';
import ProductDetailsModal from './ProductDetailsModal';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const image = product.image_urls?.[0] || product.image_url;

  return (
    <>
      <article className="group min-w-0 overflow-hidden rounded-sm border border-white/10 bg-ink-900/70 transition-colors hover:border-gold-500/50">
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          aria-label={`View details for ${product.name}`}
          className="block w-full text-left"
        >
          <div className="relative aspect-square overflow-hidden bg-ink-800">
            <img
              src={image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {product.badge && (
              <span className="absolute left-1.5 top-1.5 max-w-[80%] truncate rounded-sm bg-gold-500 px-1.5 py-1 text-[9px] font-bold uppercase leading-none text-ink-950 sm:left-2 sm:top-2 sm:text-[10px]">
                {product.badge}
              </span>
            )}
            <span className="absolute bottom-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink-950 shadow-md transition-transform group-hover:scale-110 sm:bottom-2 sm:right-2 sm:h-8 sm:w-8">
              <Plus className="h-4 w-4" />
            </span>
          </div>
          <div className="space-y-1.5 p-2 sm:p-3">
            <h3 className="line-clamp-2 min-h-[2.25rem] text-[11px] leading-[1.15rem] text-white sm:min-h-[2.6rem] sm:text-sm sm:leading-5">
              {product.name}
            </h3>
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              <span className="text-sm font-bold text-gold-400 sm:text-base">{formatTaka(product.price)}</span>
              {product.original_price && product.original_price > product.price && (
                <span className="text-[10px] text-white/40 line-through sm:text-xs">{formatTaka(product.original_price)}</span>
              )}
            </div>
            {product.original_price && product.original_price > product.price && (
              <p className="text-[9px] font-semibold text-emerald-400 sm:text-[10px]">SPECIAL PRICE</p>
            )}
          </div>
        </button>
      </article>
      {detailsOpen && (
        <ProductDetailsModal
          product={product}
          onClose={() => setDetailsOpen(false)}
          onAddToCart={onAddToCart}
        />
      )}
    </>
  );
}
