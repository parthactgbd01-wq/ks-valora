import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const HERO_IMAGE =
  'https://images.pexels.com/photos/20227845/pexels-photo-20227845.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-ink-950">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="KS Valora premium fashion campaign"
          className={`w-full h-full object-cover object-top transition-transform duration-[6000ms] ease-out ${
            loaded ? 'scale-105' : 'scale-110'
          }`}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />
      </div>

      <div
        className={`relative z-10 text-center px-6 max-w-3xl mx-auto pt-24 pb-16 transition-all duration-1000 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <p className="text-gold-400 text-[11px] sm:text-xs uppercase tracking-[0.45em] mb-6 animate-fade-in">
          Premium Fashion for Everyone
        </p>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
          Style That <span className="italic text-gold-300">Defines</span> You
        </h1>
        <p className="text-white/80 text-base sm:text-lg font-light tracking-wide leading-relaxed max-w-xl mx-auto mb-10">
          Discover Premium Fashion for Every Generation.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#shop"
            className="group relative inline-flex items-center justify-center px-10 py-4 bg-gold-500 text-ink-950 text-sm font-semibold uppercase tracking-[0.2em] overflow-hidden transition-transform duration-300 hover:scale-[1.03]"
          >
            <span className="relative z-10">Shop Now</span>
            <span className="absolute inset-0 bg-gold-300 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a
            href="#collections"
            className="inline-flex items-center justify-center px-10 py-4 border border-white/40 text-white text-sm uppercase tracking-[0.2em] hover:border-gold-400 hover:text-gold-300 transition-colors duration-300"
          >
            Our Collections
          </a>
        </div>
      </div>

      <a
        href="#shop"
        aria-label="Scroll to shop"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-gold-400 transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
