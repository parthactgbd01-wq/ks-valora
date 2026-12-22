import Reveal from './Reveal';

interface Category {
  name: string;
  href: string;
  image: string;
  pieces: string;
}

const categories: Category[] = [
  {
    name: "Men's Fashion",
    href: '#shop',
    image: 'https://images.pexels.com/photos/29501905/pexels-photo-29501905.jpeg?auto=compress&cs=tinysrgb&w=800',
    pieces: 'Shirts, Suits & more',
  },
  {
    name: "Women's Fashion",
    href: '#shop',
    image: 'https://images.pexels.com/photos/31410216/pexels-photo-31410216.jpeg?auto=compress&cs=tinysrgb&w=800',
    pieces: 'Gowns, Blazers & more',
  },
  {
    name: "Kids' Fashion",
    href: '#shop',
    image: 'https://images.pexels.com/photos/30690921/pexels-photo-30690921.jpeg?auto=compress&cs=tinysrgb&w=800',
    pieces: 'Formals & Casuals',
  },
  {
    name: 'Winter Collection',
    href: '#shop',
    image: 'https://images.pexels.com/photos/10955950/pexels-photo-10955950.jpeg?auto=compress&cs=tinysrgb&w=800',
    pieces: 'Coats & Puffers',
  },
  {
    name: 'New Arrivals',
    href: '#shop',
    image: 'https://images.pexels.com/photos/6371789/pexels-photo-6371789.jpeg?auto=compress&cs=tinysrgb&w=800',
    pieces: 'Fresh this week',
  },
];

export default function Categories() {
  return (
    <section id="collections" className="py-20 sm:py-28 bg-ink-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-gold-500 text-xs uppercase tracking-[0.4em] mb-3">Curated For You</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Shop by Collection</h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 90} className={i === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2' : ''}>
              <a
                href={cat.href}
                className="group relative block h-72 sm:h-80 lg:h-full lg:min-h-[26rem] overflow-hidden bg-ink-900"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500 group-hover:from-black/90" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-white mb-1">{cat.name}</h3>
                    <p className="text-white/60 text-xs uppercase tracking-[0.2em]">{cat.pieces}</p>
                  </div>
                  <span className="w-11 h-11 rounded-full border border-gold-400/60 text-gold-400 flex items-center justify-center text-lg transition-all duration-300 group-hover:bg-gold-500 group-hover:text-ink-950 group-hover:border-gold-500">
                    &rarr;
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
