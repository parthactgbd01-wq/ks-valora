import { Star, Quote } from 'lucide-react';
import Reveal from './Reveal';

const reviews = [
  {
    name: 'Nusrat Jahan',
    location: 'Dhaka',
    rating: 5,
    text: 'The satin gown I ordered fits like it was made for me. The fabric quality is genuinely premium, and delivery to Dhaka took just two days. Free delivery made it even better.',
  },
  {
    name: 'Tanvir Ahmed',
    location: 'Chattogram',
    rating: 5,
    text: 'Ordered the charcoal suit through WhatsApp in under a minute. Got a confirmation right away and the fit is flawless. This is how online shopping should feel.',
  },
  {
    name: 'Farhana Rahman',
    location: 'Sylhet',
    rating: 5,
    text: 'Bought the winter puffer for my daughter and the mini suit set for my son. Both are beautifully made. The kids sized guidance on WhatsApp was really helpful.',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-ink-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-3">Loved Across Bangladesh</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Customer Reviews</h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 100}>
              <figure className="relative h-full bg-ink-900/60 border border-white/5 hover:border-gold-500/30 p-8 transition-all duration-500 hover:-translate-y-1">
                <Quote className="w-8 h-8 text-gold-500/40 mb-4" />
                <div className="flex gap-1 mb-4" aria-label={`Rated ${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <blockquote className="text-white/70 text-sm leading-relaxed mb-6">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption>
                  <p className="text-white font-medium text-sm">{r.name}</p>
                  <p className="text-gold-400/80 text-xs uppercase tracking-[0.15em] mt-1">{r.location}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
