// components/layout/Navbar.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';

const NAV = [
  { label: 'New Arrivals', href: '/collections/new' },
  { label: 'Collections', href: '/collections' },
  { label: 'Designers', href: '/designers' },
  { label: 'Community', href: '/community' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${scrolled
            ? 'bg-surface/90 backdrop-blur-md shadow-card border-b border-line'
            : 'bg-transparent'
          }`}
        style={{ top: '2.1rem' }}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">

            <nav className="hidden lg:flex items-center gap-8">
              {NAV.slice(0, 2).map(l => (
                <Link key={l.href} href={l.href}
                  className="hover-line font-display text-[0.72rem] font-600 tracking-wide uppercase text-body hover:text-vibe transition-colors duration-200">
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* Logo with PNG image */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2.5">
              <div className="flex items-center gap-2">
                <Image
                  src="/dropthevibe_logo.png"
                  alt="Drop The Vibe Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                  priority
                />
                <span className="font-display font-800 text-xl tracking-tight text-ink hidden sm:inline">
                  Drop<span className="text-vibe-gradient">TheVibe</span>
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-7">
              <nav className="hidden lg:flex items-center gap-8">
                {NAV.slice(2).map(l => (
                  <Link key={l.href} href={l.href}
                    className="hover-line font-display text-[0.72rem] font-600 tracking-wide uppercase text-body hover:text-vibe transition-colors duration-200">
                    {l.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-4">
                <button className="text-muted hover:text-vibe transition-colors" aria-label="Search">
                  <Search size={18} strokeWidth={1.8} />
                </button>
                <Link href="/cart" className="relative text-muted hover:text-vibe transition-colors" aria-label="Cart">
                  <ShoppingBag size={18} strokeWidth={1.8} />
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-white text-[0.5rem] font-700 flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg,#7B3FBF,#E91E8C)' }}>3</span>
                </Link>
                <button className="lg:hidden text-muted hover:text-vibe transition-colors" onClick={() => setMenuOpen(true)}>
                  <Menu size={20} strokeWidth={1.8} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[100] bg-canvas flex flex-col transition-transform duration-500 ease-out ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <div className="flex items-center gap-2">
            <Image
              src="/dropthevibe_logo.png"
              alt="Drop The Vibe Logo"
              width={28}
              height={28}
              className="object-contain"
            />
            <span className="font-display font-800 text-xl text-ink">
              Drop<span className="text-vibe-gradient">TheVibe</span>
            </span>
          </div>
          <button onClick={() => setMenuOpen(false)} className="text-muted hover:text-ink transition-colors">
            <X size={22} strokeWidth={1.8} />
          </button>
        </div>

        <nav className="flex flex-col px-6 pt-10 gap-6">
          {NAV.map((l, i) => (
            <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              className="font-display text-4xl font-800 text-ink hover:text-vibe-gradient transition-colors duration-200"
              style={{ animationDelay: `${i * 60}ms` }}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto px-6 pb-10 pt-8 border-t border-line flex gap-5">
          {['Instagram', 'TikTok', 'Twitter', 'YouTube'].map(s => (
            <span key={s} className="font-mono text-[0.62rem] text-muted hover:text-vibe cursor-pointer transition-colors tracking-wider">
              {s}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}