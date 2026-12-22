import { Truck, Tag, Snowflake } from 'lucide-react';
import Reveal from './Reveal';

const OFFER_IMAGE =
  'https://images.pexels.com/photos/19441381/pexels-photo-19441381.jpeg?auto=compress&cs=tinysrgb&w=1400';

export default function SpecialOffers() {
  return (
    <section id="offers" className="py-20 sm:py-28 bg-ink-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-3">Limited Time</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Special Offers</h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <Reveal className="lg:col-span-3">
            <div className="relative h-80 sm:h-96 overflow-hidden group">
              <img
                src={OFFER_IMAGE}
                alt="Winter collection offer"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
              <div className="relative h-full flex flex-col justify-center p-8 sm:p-12 max-w-md">
                <span className="inline-flex items-center gap-2 text-gold-400 text-xs uppercase tracking-[0.3em] mb-4">
                  <Snowflake className="w-4 h-4" /> Winter Collection
                </span>
                <h3 className="font-display text-3xl sm:text-4xl text-white leading-tight mb-3">
                  Up to <span className="text-gold-300">30% Off</span> Winter Styles
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Wrap yourself in premium wool coats, quilted puffers and fur-trimmed classics. Warmth, tailored beautifully.
                </p>
                <a
                  href="#shop"
                  className="inline-flex w-fit px-8 py-3.5 bg-gold-500 text-ink-950 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gold-300 transition-colors duration-300"
                >
                  Shop Winter Sale
                </a>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <Reveal delay={120}>
              <div className="h-full bg-gradient-to-br from-gold-500 to-gold-600 p-8 flex flex-col justify-center">
                <Tag className="w-8 h-8 text-ink-950 mb-4" />
                <h3 className="font-display text-2xl text-ink-950 mb-2">Flat 25% Off</h3>
                <p className="text-ink-950/80 text-sm leading-relaxed">
                  On every order above ৳5,000 this season. Discount applied automatically on WhatsApp checkout.
                </p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="h-full bg-ink-900 border border-gold-500/30 p-8 flex flex-col justify-center">
                <Truck className="w-8 h-8 text-gold-400 mb-4" />
                <h3 className="font-display text-2xl text-white mb-2">Free Delivery</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Free home delivery on every order, everywhere in Bangladesh. No minimum spend, no hidden charges.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
