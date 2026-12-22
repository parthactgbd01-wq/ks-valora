import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import { WHATSAPP_NUMBERS, buildOrderMessage, whatsappLink } from '../lib/whatsapp';
import type { CartItem } from '../lib/types';

interface ContactProps {
  cart: CartItem[];
}

export default function Contact({ cart }: ContactProps) {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-gradient-to-b from-ink-900 to-ink-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-3">We Are Here To Help</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">Contact &amp; Order</h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-xl mx-auto">
            Order directly through WhatsApp in seconds. Message us with your cart or any question, and our team replies personally.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <Reveal>
            <div className="h-full bg-ink-900/60 border border-white/5 p-8 sm:p-10 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 shrink-0 rounded-full border border-gold-500/50 flex items-center justify-center text-gold-400">
                  <Phone className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-white font-medium mb-1.5">WhatsApp Order Lines</h3>
                  <p className="text-white/55 text-sm leading-relaxed">+9660577328413</p>
                  <p className="text-white/55 text-sm leading-relaxed">+966578014670</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 shrink-0 rounded-full border border-gold-500/50 flex items-center justify-center text-gold-400">
                  <MapPin className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-white font-medium mb-1.5">Serving All of Bangladesh</h3>
                  <p className="text-white/55 text-sm leading-relaxed">Nationwide free home delivery, from Dhaka to every district.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 shrink-0 rounded-full border border-gold-500/50 flex items-center justify-center text-gold-400">
                  <Clock className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-white font-medium mb-1.5">Order Hours</h3>
                  <p className="text-white/55 text-sm leading-relaxed">Every day, 9:00 AM &ndash; 11:00 PM.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full bg-gradient-to-br from-gold-500 to-gold-600 p-8 sm:p-10 flex flex-col justify-center gap-4">
              <h3 className="font-display text-2xl sm:text-3xl text-ink-950">Order on WhatsApp</h3>
              <p className="text-ink-950/80 text-sm leading-relaxed mb-2">
                Tap a number below to chat with our team. Your cart details are added to the message automatically.
              </p>
              {WHATSAPP_NUMBERS.map((num) => (
                <a
                  key={num}
                  href={whatsappLink(num, buildOrderMessage(cart))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 bg-ink-950 text-gold-400 px-6 py-4 text-sm font-semibold tracking-[0.08em] hover:bg-ink-900 transition-colors duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                  {num}
                </a>
              ))}
              <p className="text-ink-950/70 text-xs mt-1">Free Delivery on Every Order.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
