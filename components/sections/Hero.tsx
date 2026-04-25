// components/home/Hero.tsx
'use client';
import Link from 'next/link';
import { ArrowRight, Eye } from 'lucide-react';
import { useEffect, useRef } from 'react';

const ORNAMENTS = ['✦', '✧', '★', '☆', '◆', '◇'];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.querySelectorAll('.reveal').forEach((node, i) => {
      setTimeout(() => node.classList.add('in'), 150 + i * 120);
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-mesh pt-32 pb-20"
    >
      {ORNAMENTS.map((n, i) => (
        <span
          key={i}
          className="note-float select-none"
          style={{
            top:  `${10 + (i * 14) % 70}%`,
            left: `${5  + (i * 17) % 90}%`,
            animationDelay: `${i * 0.65}s`,
            fontSize: `${1.2 + (i % 3) * 0.6}rem`,
            color: ['#7B3FBF','#E91E8C','#00BCD4','#FF6B6B','#FFD600','#7B3FBF'][i],
          }}
        >
          {n}
        </span>
      ))}

      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full opacity-20 blur-3xl"
           style={{ background: 'radial-gradient(circle, #7B3FBF, transparent)' }} />
      <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full opacity-15 blur-3xl"
           style={{ background: 'radial-gradient(circle, #E91E8C, transparent)' }} />
      <div className="absolute bottom-10 left-1/3 w-72 h-72 rounded-full opacity-15 blur-3xl"
           style={{ background: 'radial-gradient(circle, #00BCD4, transparent)' }} />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div>
            <div className="reveal flex items-center gap-2 mb-6">
              <span className="tag tag-vibe">New Season</span>
              <span className="tag tag-wave">AW 2025</span>
            </div>

            <h1 className="reveal font-display font-800 text-[clamp(3.2rem,9vw,7rem)] leading-[0.92] tracking-tight text-ink mb-6">
              Define The<br />
              <span className="text-vibe-gradient">Drop.</span><br />
              Own The<br />
              <span className="text-wave-gradient">Vibe.</span>
            </h1>

            <p className="reveal font-body text-lg text-body leading-relaxed max-w-md mb-10">
              Fashion, culture, and limited drops curated for those who move differently. Join the community where style never stops.
            </p>

            <div className="reveal flex flex-wrap gap-4">
              <Link href="/collections" className="btn btn-vibe">
                Shop the Drop
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
              <button className="btn btn-outline flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg,#7B3FBF,#E91E8C)' }}>
                  <Eye size={11} className="text-white" />
                </div>
                View Lookbook
              </button>
            </div>

            <div className="reveal mt-14 flex flex-wrap gap-10 pt-10 border-t border-line">
              {[
                { val: '25K+', label: 'Community Members' },
                { val: '128',  label: 'Limited Drops' },
                { val: '25+',  label: 'Designer Collabs' },
              ].map(({ val, label }) => (
                <div key={label}>
                  <p className="font-display font-800 text-3xl text-vibe-gradient">{val}</p>
                  <p className="font-body text-xs text-muted mt-0.5 tracking-wide">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal relative hidden lg:block">
            <div className="absolute top-4 right-4 w-64 h-80 rounded-3xl rotate-6 opacity-50"
                 style={{ background: 'linear-gradient(135deg,#E91E8C22,#00BCD422)', border: '1px solid #E2D9F3' }} />
            <div className="absolute top-2 right-2 w-72 h-88 rounded-3xl rotate-2 shadow-card"
                 style={{ background: 'linear-gradient(135deg,#7B3FBF18,#E91E8C18)', border: '1px solid #E2D9F3' }} />
            <div className="relative card p-6 rounded-3xl shadow-glow-vibe">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-elevated">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80"
                  alt="Featured garment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[0.6rem] text-muted uppercase tracking-wider mb-1">Drop 001</p>
                  <h3 className="font-display font-700 text-lg text-ink">Midnight Hoodie</h3>
                </div>
                <span className="font-display font-800 text-xl text-vibe-gradient">$185</span>
              </div>
              <div className="absolute -top-3 -right-3 tag tag-bloom animate-pulse-slow">
                🔥 Hot Drop
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}