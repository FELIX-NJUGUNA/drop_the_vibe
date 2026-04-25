// components/home/ProductRow.tsx
import Link from 'next/link';

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Void Hoodie',
    category: 'Essentials',
    price: '$195',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
    tag: 'Bestseller',
  },
  {
    id: 'p2',
    name: 'Dusk Cargo Pant',
    category: 'Bottoms',
    price: '$265',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
    tag: 'New',
  },
  {
    id: 'p3',
    name: 'Shadow Coach Jacket',
    category: 'Outerwear',
    price: '$380',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    tag: 'Limited',
  },
  {
    id: 'p4',
    name: 'Bone Tee',
    category: 'Tops',
    price: '$85',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    tag: null,
  },
  {
    id: 'p5',
    name: 'Drip Crewneck',
    category: 'Essentials',
    price: '$145',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
    tag: 'New',
  },
];

const TAG_COLORS: Record<string, string> = {
  Bestseller: 'bg-smoke/20 text-bone',
  New: 'bg-drip text-void',
  Limited: 'bg-ash border border-drip text-drip',
};

export default function ProductRow() {
  return (
    <section className="py-24 md:py-32">
      <div className="px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto mb-10 flex items-end justify-between">
        <div>
          <p className="font-mono text-[0.6rem] text-drip tracking-widest-2 uppercase mb-3">— Fresh Arrivals</p>
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-300 text-cream leading-none">
            New Pieces
          </h2>
        </div>
        <Link href="/collections/new" className="hidden md:flex btn-ghost">
          See All
        </Link>
      </div>

      <div className="flex gap-4 overflow-x-auto px-6 md:px-12 lg:px-20 pb-4 scrollbar-hide lg:grid lg:grid-cols-5 lg:overflow-visible">
        {PRODUCTS.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="product-card flex-shrink-0 w-[260px] lg:w-auto group"
          >
            <div className="product-card-img aspect-[3/4] bg-ash overflow-hidden relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover opacity-75 group-hover:opacity-90 transition-opacity duration-500"
              />
              {product.tag && (
                <span className={`absolute top-3 left-3 text-[0.55rem] font-body font-500 tracking-widest uppercase px-2.5 py-1 ${TAG_COLORS[product.tag] ?? ''}`}>
                  {product.tag}
                </span>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-void/90 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-expo-out text-center">
                <span className="font-body text-[0.62rem] font-500 tracking-widest-2 uppercase text-cream">
                  Quick Add
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-start justify-between">
              <div>
                <p className="font-mono text-[0.55rem] text-graphite tracking-widest uppercase mb-1">{product.category}</p>
                <h3 className="font-body text-sm text-bone group-hover:text-cream transition-colors duration-300">{product.name}</h3>
              </div>
              <span className="font-display text-lg font-300 text-cream">{product.price}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}