import { Minus, Plus, Trash2, X, MessageCircle, ShoppingBag } from 'lucide-react';
import type { CartItem } from '../lib/types';
import { formatTaka, buildOrderMessage, whatsappLink, WHATSAPP_NUMBERS } from '../lib/whatsapp';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onQuantityChange: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
}

export function cartItemKey(productId: string, size: string, color: string) {
  return `${productId}|${size}|${color}`;
}

export default function CartDrawer({ open, items, onClose, onQuantityChange, onRemove }: CartDrawerProps) {
  if (!open) return null;

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-ink-950 border-l border-gold-500/25 flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-gold-400" />
            <h2 className="font-display text-xl text-white">Your Cart</h2>
            <span className="text-xs text-white/50 uppercase tracking-[0.15em]">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 text-white/70 hover:text-gold-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/40">
              <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
            </span>
            <p className="text-white/60 text-sm">Your cart is empty. Add something beautiful from the collection.</p>
            <a
              href="#shop"
              onClick={onClose}
              className="px-8 py-3 bg-gold-500 text-ink-950 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold-300 transition-colors"
            >
              Start Shopping
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.map((item) => {
                const key = cartItemKey(item.product.id, item.size, item.color);
                return (
                  <div key={key} className="flex gap-4 bg-ink-900/60 border border-white/5 p-3">
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-white text-sm font-medium leading-snug">{item.product.name}</h3>
                        <button
                          onClick={() => onRemove(key)}
                          aria-label={`Remove ${item.product.name} from cart`}
                          className="p-1 text-white/40 hover:text-red-400 transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-white/50 text-xs mt-0.5">
                        Size: {item.size} &middot; Color: {item.color}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                        <div className="flex items-center border border-white/15">
                          <button
                            onClick={() => onQuantityChange(key, Math.max(1, item.quantity - 1))}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-white/70 hover:text-gold-400 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs text-white">{item.quantity}</span>
                          <button
                            onClick={() => onQuantityChange(key, Math.min(20, item.quantity + 1))}
                            aria-label="Increase quantity"
                            className="p-1.5 text-white/70 hover:text-gold-400 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-gold-400 text-sm font-semibold">
                          {formatTaka(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/10 px-6 py-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-white/60 text-sm uppercase tracking-[0.15em]">Subtotal</span>
                <span className="text-gold-400 text-lg font-semibold">{formatTaka(total)}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/50 uppercase tracking-[0.15em]">Delivery</span>
                <span className="text-emerald-400 uppercase tracking-[0.15em]">Free</span>
              </div>

              <div className="pt-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2.5">Checkout via WhatsApp</p>
                <div className="grid gap-2.5">
                  {WHATSAPP_NUMBERS.map((num) => (
                    <a
                      key={num}
                      href={whatsappLink(num, buildOrderMessage(items))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 bg-gold-500 text-ink-950 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-gold-300 transition-colors duration-300"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {num}
                    </a>
                  ))}
                </div>
              </div>
              <p className="text-white/40 text-[11px] text-center pt-1">Free Delivery on Every Order.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
