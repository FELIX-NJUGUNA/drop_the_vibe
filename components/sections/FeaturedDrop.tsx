// components/home/FeaturedDrop.tsx
'use client';
import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';

export default function FeaturedDrop() {
  const secRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll('.reveal').forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 100));
      });
    }, { threshold: 0.12 });
    if (secRef.current) obs.observe(secRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={secRef} className="py-24 md:py-36 relative overflow-hidden"
             style={{ background: 'linear-gradient(135deg, #F0EBFF 0%, #FFF0F8 60%, #E8FAFB 100%)' }}>

      <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-20 blur-3xl pointer-events-none"
           style={{ background: 'radial-gradient(circle, #E91E8C, transparent 70%)' }} />

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="reveal relative">
            <div className="product-img-wrap aspect-[3/4] rounded-3xl overflow-hidden shadow-glow-vibe">
              <img
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80"
                alt="Featured garment"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 card p-4 rounded-2xl shadow-card-hover flex gap-3 items-center">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                   style={{ background: 'linear-gradient(135deg,#7B3FBF,#E91E8C)' }}>
                🔥
              </div>
              <div>
                <p className="font-display font-700 text-sm text-ink">47 left</p>
                <p className="font-body text-xs text-muted">Selling fast</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="reveal flex gap-2 flex-wrap">
              <span className="tag tag-bloom">Drop 001</span>
              <span className="tag tag-vibe">AW 2025</span>
              <span className="tag tag-spark">Designer Collab</span>
            </div>

            <h2 className="reveal font-display font-800 text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.92] text-ink">
              Midnight<br />
              <span className="text-vibe-gradient">Oversized Hoodie</span>
            </h2>

            <p className="reveal font-body text-base text-body leading-relaxed max-w-md">
              480gsm heavyweight French terry. Dropped shoulders, raw-edge cuffs, screen-printed graphic by Tokyo-based artist Kenji Tanaka.
            </p>

            <div className="reveal flex items-baseline gap-4">
              <span className="font-display font-800 text-4xl text-vibe-gradient">$185</span>
              <span className="font-body text-sm text-muted line-through">$245</span>
              <span className="tag tag-bloom">25% off</span>
            </div>

            <div className="reveal flex gap-2 flex-wrap">
              {['XS','S','M','L','XL','XXL'].map(s => (
                <button key={s}
                  className={`w-12 h-12 rounded-xl border-2 font-display font-700 text-sm transition-all duration-200 ${
                    s === 'M'
                      ? 'border-vibe bg-vibe text-white shadow-glow-vibe scale-105'
                      : 'border-line text-body hover:border-vibe hover:text-vibe'
                  }`}>
                  {s}
                </button>
              ))}
            </div>

            <div className="reveal flex flex-wrap gap-3">
              <button className="btn btn-vibe flex-1 justify-center" style={{ minWidth: '160px' }}>
                <ShoppingBag size={16} strokeWidth={2} />
                Add to Bag
              </button>
              <Link href="/product/midnight-hoodie" className="btn btn-outline">
                <ArrowUpRight size={16} strokeWidth={2} />
                Full Details
              </Link>
            </div>

            <p className="reveal font-mono text-[0.6rem] text-muted tracking-wider">
              ✦ Only 47 units globally — ships in 3–5 days
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}