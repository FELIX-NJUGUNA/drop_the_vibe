// components/home/EditorialBanner.tsx
export default function EditorialBanner() {
  return (
    <section className="relative h-[60vh] min-h-[420px] overflow-hidden flex items-center justify-center">
      <img
        src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1800&q=80"
        alt="Editorial fashion"
        className="absolute inset-0 w-full h-full object-cover object-top opacity-35"
        style={{ filter: 'contrast(1.1) brightness(0.7)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void via-void/20 to-void" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="font-mono text-[0.6rem] text-drip tracking-widest-3 uppercase mb-6">— Design Philosophy</p>
        <blockquote className="font-display text-[clamp(1.8rem,5vw,4rem)] font-300 italic text-cream leading-tight">
          &ldquo;Fashion is not decoration. It is declaration.&rdquo;
        </blockquote>
        <p className="mt-6 font-mono text-[0.62rem] text-graphite tracking-widest uppercase">
          — Hiroshi Fujiwara, Fragment Design
        </p>
      </div>
    </section>
  );
}