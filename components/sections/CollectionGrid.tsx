import Link from 'next/link';

const COLLECTIONS = [
  {
    title: 'Neon Nights',
    sub: 'Outerwear',
    pieces: 14,
    tag: 'New',
    tagStyle: 'tag-bloom',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=80',
    href: '/collections/neon-nights',
    accentColor: '#E91E8C',
  },
  {
    title: 'Aqua Waves',
    sub: 'Essentials',
    pieces: 9,
    tag: 'Selling Out',
    tagStyle: 'tag-wave',
    img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80',
    href: '/collections/aqua',
    accentColor: '#00BCD4',
  },
  {
    title: 'Purple Haze',
    sub: 'Archive Reissue',
    pieces: 6,
    tag: 'Limited',
    tagStyle: 'tag-vibe',
    img: 'https://images.unsplash.com/photo-1523398584-47bb7ef06c9e?w=500&q=80',
    href: '/collections/purple-haze',
    accentColor: '#7B3FBF',
  },
  {
    title: 'Fire Season',
    sub: 'Statement Pieces',
    pieces: 11,
    tag: 'Hot',
    tagStyle: 'tag-coral',
    img: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=700&q=80',
    href: '/collections/fire-season',
    accentColor: '#FF6B6B',
  },
];

export default function CollectionGrid() {
  return (
    <section className="py-24 md:py-32 px-5 md:px-10 lg:px-16 max-w-[1400px] mx-auto">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="font-display text-[0.68rem] font-700 tracking-widest uppercase text-vibe mb-2">— Curated For You</p>
          <h2 className="font-display font-800 text-[clamp(2rem,5vw,4rem)] text-ink leading-tight">
            The Collections
          </h2>
        </div>
        <Link href="/collections" className="hidden md:flex btn btn-outline" style={{ padding: '0.6rem 1.5rem', fontSize: '0.72rem' }}>
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {COLLECTIONS.map((col) => (
          <Link key={col.href} href={col.href} className="group card overflow-hidden block" style={{ borderRadius: '1.25rem' }}>
            <div className="product-img-wrap aspect-[3/4]">
              <img
                src={col.img}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className={`tag ${col.tagStyle}`}>{col.tag}</span>
                <span className="font-mono text-[0.58rem] text-muted tracking-wider uppercase">{col.pieces} pieces</span>
              </div>
              <p className="font-mono text-[0.6rem] text-muted tracking-widest uppercase mb-1">{col.sub}</p>
              <h3 className="font-display font-700 text-lg text-ink group-hover:text-vibe transition-colors duration-200">
                {col.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}