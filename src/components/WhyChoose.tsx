import { Gem, BadgePercent, Truck, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';

const reasons = [
  {
    icon: Gem,
    title: 'Premium Quality',
    text: 'Every piece is crafted from carefully selected fabrics and finished with an obsessive eye for detail.',
  },
  {
    icon: BadgePercent,
    title: 'Affordable Prices',
    text: 'Luxury looks without the luxury markup. Straightforward pricing in Taka, honest and fair.',
  },
  {
    icon: Truck,
    title: 'Free Home Delivery',
    text: 'We deliver to your doorstep anywhere in Bangladesh at no extra cost, on every single order.',
  },
  {
    icon: MessageCircle,
    title: 'Easy WhatsApp Ordering',
    text: 'No accounts, no checkout forms. Order in seconds with your cart sent straight to WhatsApp.',
  },
];

export default function WhyChoose() {
  return (
    <section className="py-20 sm:py-28 bg-ink-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-3">The KS Valora Standard</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Why Choose KS Valora</h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 90}>
              <div className="group h-full bg-ink-950 border border-white/5 hover:border-gold-500/40 p-8 text-center transition-all duration-500 hover:-translate-y-1.5">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-gold-500/50 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-ink-950 transition-all duration-500">
                  <r.icon className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl text-white mb-3">{r.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
