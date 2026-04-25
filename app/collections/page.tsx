export default function CollectionsPage() {
  return (
    <div className="pt-40 pb-24 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      <div className="mb-16">
        <p className="font-mono text-[0.6rem] text-drip tracking-widest-2 uppercase mb-4">— All Collections</p>
        <h1 className="font-display text-[clamp(3rem,8vw,7rem)] font-300 text-cream leading-none">
          The Archive
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Collection cards rendered here — can import CollectionGrid or map data */}
        <div className="aspect-[3/4] bg-ash flex items-end p-6 border border-mist hover:border-drip transition-colors duration-400 cursor-pointer">
          <div>
            <p className="font-mono text-[0.55rem] text-drip uppercase tracking-widest mb-2">SS 2025</p>
            <h3 className="font-display text-3xl font-300 text-cream">Shadow Season</h3>
          </div>
        </div>
        <div className="aspect-[3/4] bg-ash flex items-end p-6 border border-mist hover:border-drip transition-colors duration-400 cursor-pointer">
          <div>
            <p className="font-mono text-[0.55rem] text-drip uppercase tracking-widest mb-2">FW 2024</p>
            <h3 className="font-display text-3xl font-300 text-cream">Void Basics</h3>
          </div>
        </div>
        <div className="aspect-[3/4] bg-ash flex items-end p-6 border border-mist hover:border-drip transition-colors duration-400 cursor-pointer">
          <div>
            <p className="font-mono text-[0.55rem] text-drip uppercase tracking-widest mb-2">Archive</p>
            <h3 className="font-display text-3xl font-300 text-cream">Refined Edge</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
