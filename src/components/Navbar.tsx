import { useEffect, useState } from 'react';
import { ShoppingBag, Menu, X, Settings2 } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
  onAdminOpen: () => void;
}

const links = [
  { href: '#shop', label: 'Shop' },
  { href: '#collections', label: 'Collections' },
  { href: '#offers', label: 'Offers' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ cartCount, onCartOpen, onAdminOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-950/95 backdrop-blur-md shadow-lg shadow-black/30 border-b border-gold-500/20'
          : 'bg-gradient-to-b from-ink-950/85 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#home" className="flex items-center gap-3 group" aria-label="KS Valora home">
            <span className="relative w-10 h-10 sm:w-11 sm:h-11 overflow-hidden rounded-full border border-gold-400/70 bg-ink-950 shadow-lg shadow-black/25 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/ws9QtEVkpHQikzj3XdvVmG4A6IFPeWRILkVRqsCV.jpg"
                alt="KS Valora logo"
                className="absolute max-w-none w-[78px] h-[78px] -left-[19px] -top-[2px] object-cover"
              />
            </span>
            <span className="font-display text-xl sm:text-2xl tracking-[0.2em] text-white">
              KS <span className="text-gold-400">VALORA</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] uppercase tracking-[0.18em] text-white/80 hover:text-gold-400 transition-colors duration-300 relative after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onAdminOpen}
              aria-label="Open product manager"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-white/65 hover:text-gold-400 transition-colors"
            >
              <Settings2 className="w-4 h-4" /> Manage
            </button>
            <button
              onClick={onCartOpen}
              aria-label="Open cart"
              className="relative p-2.5 text-white hover:text-gold-400 transition-colors duration-300"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-gold-500 text-ink-950 text-[11px] font-semibold flex items-center justify-center animate-fade-in">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-2.5 text-white hover:text-gold-400 transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-ink-950/98 backdrop-blur-md border-t border-gold-500/20 animate-fade-in">
          <div className="px-6 py-4 flex flex-col gap-1">
            <button
              onClick={() => {
                setMenuOpen(false);
                onAdminOpen();
              }}
              className="flex items-center gap-2 py-3 text-left text-sm uppercase tracking-[0.18em] text-gold-400 border-b border-white/5"
            >
              <Settings2 className="w-4 h-4" /> Manage Products
            </button>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm uppercase tracking-[0.18em] text-white/85 border-b border-white/5 last:border-0 hover:text-gold-400 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
