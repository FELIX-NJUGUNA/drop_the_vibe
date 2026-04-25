export default function AboutPage() {
  return (
    <div className="pt-40">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[360px] overflow-hidden mb-24">
        <img
          src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1600&q=80"
          alt="About Drop the Vibe"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/50 to-void" />
        <div className="absolute bottom-0 left-0 px-6 md:px-12 lg:px-20 pb-12 max-w-[1440px] mx-auto w-full">
          <p className="font-mono text-[0.6rem] text-drip tracking-widest-2 uppercase mb-4">— Our Story</p>
          <h1 className="font-display text-[clamp(3rem,7vw,6rem)] font-300 text-cream leading-none">
            Built on the Block.<br />
            <em className="not-italic text-gold-gradient">Refined in the Studio.</em>
          </h1>
        </div>
      </div>

      {/* Story content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="flex flex-col gap-6">
            <p className="font-body text-sm text-bone font-300 leading-relaxed">
              Drop the Vibe was born in 2018 from a single frustration: there was no brand speaking the language of the streets with the precision of a fashion house. We set out to change that.
            </p>
            <p className="font-body text-sm text-smoke font-300 leading-relaxed">
              {"Every piece we make goes through months of development. The wrong drape, the wrong weight, the wrong silhouette — it doesn't leave the studio. What reaches you is what we'd wear ourselves."}
            </p>
            <div className="hr-drip mt-6" />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=700&q=80"
              alt="Studio"
              className="w-full aspect-[4/3] object-cover opacity-60"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
