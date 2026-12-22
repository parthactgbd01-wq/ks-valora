import { Facebook, MessageCircle, MapPin, Phone } from 'lucide-react';
import { WHATSAPP_NUMBERS, buildOrderMessage, whatsappLink } from '../lib/whatsapp';
import type { CartItem } from '../lib/types';

interface FooterProps {
  cart: CartItem[];
}

export default function Footer({ cart }: FooterProps) {
  const primaryWhatsApp = whatsappLink(WHATSAPP_NUMBERS[0], buildOrderMessage(cart));

  return (
    <footer className="bg-ink-950 border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <img
                src="/ws9QtEVkpHQikzj3XdvVmG4A6IFPeWRILkVRqsCV.jpg"
                alt="KS Valora — Wear Your Style"
                className="w-36 h-36 object-contain object-left"
              />
            </div>
            <p className="text-gold-400/90 text-xs uppercase tracking-[0.25em] mb-3">Premium Fashion for Everyone</p>
            <p className="text-white/55 text-sm leading-relaxed">
              A Bangladeshi fashion house crafting premium clothing for men, women and kids, priced fairly and delivered free to your door.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4 text-sm uppercase tracking-[0.2em]">About Us</h3>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li><a href="#collections" className="hover:text-gold-400 transition-colors">Our Collections</a></li>
              <li><a href="#shop" className="hover:text-gold-400 transition-colors">Featured Products</a></li>
              <li><a href="#offers" className="hover:text-gold-400 transition-colors">Special Offers</a></li>
              <li><a href="#reviews" className="hover:text-gold-400 transition-colors">Customer Reviews</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4 text-sm uppercase tracking-[0.2em]">Contact</h3>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <a href={whatsappLink(WHATSAPP_NUMBERS[0], 'Hello KS Valora!')} target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 transition-colors">
                  +9660577328413
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <a href={whatsappLink(WHATSAPP_NUMBERS[1], 'Hello KS Valora!')} target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 transition-colors">
                  +966578014670
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
                Delivering across Bangladesh
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4 text-sm uppercase tracking-[0.2em]">Follow &amp; Order</h3>
            <div className="flex gap-3 mb-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KS Valora on Facebook"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:border-gold-400 hover:text-gold-400 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={primaryWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KS Valora on WhatsApp"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:border-gold-400 hover:text-gold-400 transition-colors duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
            <a
              href={primaryWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-6 py-3 bg-gold-500 text-ink-950 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-gold-300 transition-colors duration-300"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">&copy; {new Date().getFullYear()} KS Valora. All rights reserved.</p>
          <p className="text-white/40 text-xs">Free Delivery on Every Order.</p>
        </div>
      </div>
    </footer>
  );
}
