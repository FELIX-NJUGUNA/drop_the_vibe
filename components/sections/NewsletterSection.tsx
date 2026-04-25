// components/home/NewsletterSection.tsx
'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      <div className="relative border border-mist p-10 md:p-16 lg:p-20 overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #C8A96E 0%, transparent 70%)' }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-20">
          <div className="flex-1">
            <p className="font-mono text-[0.6rem] text-drip tracking-widest-2 uppercase mb-4">— The Inner Circle</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-300 text-cream leading-tight">
              First Access.<br />Always.
            </h2>
            <p className="mt-4 font-body text-sm text-smoke font-300 leading-relaxed max-w-sm">
              Join the circle. Get early drop access, lookbook previews, and invitations to exclusive events. No noise. Just signal.
            </p>
          </div>

          <div className="flex-1 w-full">
            {submitted ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-px bg-drip" />
                  <span className="font-mono text-[0.65rem] text-drip tracking-widest-2 uppercase">You&apos;re In</span>
                </div>
                <p className="font-display text-2xl font-300 text-cream">Welcome to the circle.</p>
                <p className="font-body text-sm text-smoke">Check your inbox for a confirmation.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 bg-slate border border-mist border-r-0 px-5 py-4 font-body text-sm text-cream placeholder:text-graphite focus:outline-none focus:border-drip transition-colors duration-300"
                />
                <button type="submit" className="btn-gold whitespace-nowrap">
                  Join
                  <ArrowRight size={14} strokeWidth={2} />
                </button>
              </form>
            )}
            <p className="mt-4 font-mono text-[0.55rem] text-graphite tracking-wider">
              No spam. Unsubscribe anytime. We value your attention.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}