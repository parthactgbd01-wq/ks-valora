import { useEffect, useState, type KeyboardEvent } from 'react';
import { Check, ChevronLeft, ChevronRight, Minus, Plus, ShoppingBag, X, Zap } from 'lucide-react';
import type { Product } from '../lib/types';
import { buildSingleProductMessage, formatTaka, WHATSAPP_NUMBERS, whatsappLink } from '../lib/whatsapp';

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
}

export default function ProductDetailsModal({ product, onClose, onAddToCart }: ProductDetailsModalProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product.sizes[0] ?? '');
  const [color, setColor] = useState(product.colors[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const gallery = product.image_urls?.length ? product.image_urls : [product.image_url];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const moveImage = (direction: number) => {
    setActiveImage((current) => (current + direction + gallery.length) % gallery.length);
  };

  const handleAddToCart = () => {
    onAddToCart(product, size, color, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const handleBuyNow = () => {
    const message = buildSingleProductMessage(product, size, color, quantity);
    window.open(whatsappLink(WHATSAPP_NUMBERS[0], message), '_blank', 'noopener');
  };

  const handleGalleryKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      moveImage(1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-ink-950/95 px-4 py-5 backdrop-blur-md sm:px-6 sm:py-10"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="mx-auto max-w-6xl overflow-hidden border border-gold-500/25 bg-ink-900 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold-400">KS Valora Collection</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="p-2 text-white/60 transition-colors hover:text-gold-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
          <div className="border-b border-white/10 p-4 sm:p-7 lg:border-b-0 lg:border-r">
            <div
              className="group relative aspect-[4/5] overflow-hidden bg-ink-800"
              role="button"
              tabIndex={0}
              aria-label="Product image gallery. Press enter to view the next photo."
              onKeyDown={handleGalleryKeyDown}
            >
              <img
                src={gallery[activeImage] ?? product.image_url}
                alt={`${product.name} view ${activeImage + 1}`}
                className="h-full w-full object-cover"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 bg-gold-500 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-950">
                  {product.badge}
                </span>
              )}
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(event) => { event.stopPropagation(); moveImage(-1); }}
                    aria-label="Previous product photo"
                    className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/75 text-white transition-colors hover:bg-gold-500 hover:text-ink-950"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => { event.stopPropagation(); moveImage(1); }}
                    aria-label="Next product photo"
                    className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/75 text-white transition-colors hover:bg-gold-500 hover:text-ink-950"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
                {gallery.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show product photo ${index + 1}`}
                    className={`aspect-square overflow-hidden border-2 transition-colors ${index === activeImage ? 'border-gold-400' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col p-5 sm:p-8 lg:p-10">
            <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-gold-500">{product.category} collection</p>
            <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl">{product.name}</h2>
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-gold-400">{formatTaka(product.price)}</span>
              {product.original_price && product.original_price > product.price && (
                <span className="text-base text-white/40 line-through">{formatTaka(product.original_price)}</span>
              )}
            </div>

            {product.description && (
              <p className="mt-6 border-y border-white/10 py-5 text-sm leading-7 text-white/60">{product.description}</p>
            )}

            <div className="mt-7 space-y-6">
              {product.sizes.length > 0 && (
                <div>
                  <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-white/50">Select size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSize(option)}
                        aria-pressed={size === option}
                        className={`min-w-12 border px-3 py-2 text-xs tracking-wide transition-colors ${size === option ? 'border-gold-500 bg-gold-500 font-semibold text-ink-950' : 'border-white/20 text-white/70 hover:border-gold-400 hover:text-gold-300'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.colors.length > 0 && (
                <div>
                  <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-white/50">Select color</p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setColor(option)}
                        aria-pressed={color === option}
                        className={`border px-3 py-2 text-xs tracking-wide transition-colors ${color === option ? 'border-gold-500 bg-gold-500 font-semibold text-ink-950' : 'border-white/20 text-white/70 hover:border-gold-400 hover:text-gold-300'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Quantity</p>
                <div className="flex items-center border border-white/20">
                  <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} aria-label="Decrease quantity" className="p-2.5 text-white/70 transition-colors hover:text-gold-400">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm text-white">{quantity}</span>
                  <button type="button" onClick={() => setQuantity((current) => Math.min(20, current + 1))} aria-label="Increase quantity" className="p-2.5 text-white/70 transition-colors hover:text-gold-400">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-auto grid gap-3 pt-9 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${added ? 'bg-emerald-500 text-white' : 'bg-gold-500 text-ink-950 hover:bg-gold-300'}`}
              >
                {added ? <><Check className="h-4 w-4" /> Added</> : <><ShoppingBag className="h-4 w-4" /> Add to Cart</>}
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex items-center justify-center gap-2 border border-gold-500/70 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-400 transition-colors hover:bg-gold-500 hover:text-ink-950"
              >
                <Zap className="h-4 w-4" /> Buy Now
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-white/45">Free Delivery on Every Order</p>
          </div>
        </div>
      </div>
    </div>
  );
}
