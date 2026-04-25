// components/home/PhilosophySection.tsx
const PILLARS = [
  { num: '01', icon: '✦', color: '#7B3FBF', title: 'Craft First', body: 'Every piece is built with intention. We work with the best mills and artisans to create garments that last.' },
  { num: '02', icon: '★', color: '#E91E8C', title: 'Drop Culture', body: "Scarcity means intention. We don't flood the market — we release what we'd wear ourselves." },
  { num: '03', icon: '◆', color: '#00BCD4', title: 'Community Built', body: 'DTV exists because of the community. Every collab, every drop is voted on by the people in it.' },
];

export default function PhilosophySection() {
  return (
    <section className="py-24 md:py-36 bg-surface border-t border-line">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          <div>
            <p className="font-display text-[0.68rem] font-700 tracking-widest uppercase text-vibe mb-4">— Who We Are</p>
            <h2 className="font-display font-800 text-[clamp(2.2rem,5vw,4.5rem)] text-ink leading-tight mb-6">
              Defined By<br />
              <span className="text-bloom-gradient">The Detail.</span>
            </h2>
            <p className="font-body text-base text-body leading-relaxed max-w-md mb-8">
              {"Drop The Vibe started in 2021 as a mood board and a group chat. Now it's a community of 25,000+ people who live fashion, wear culture, and support independent designers."}
            </p>
            <div className="flex gap-8 pt-6 border-t border-line">
              {[['25K+', 'Members'], ['128', 'Drops'], ['25+', 'Designers']].map(([v, l]) => (
                <div key={l}>
                  <p className="font-display font-800 text-3xl text-vibe-gradient">{v}</p>
                  <p className="font-body text-xs text-muted mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-0 divide-y divide-line">
            {PILLARS.map(p => (
              <div key={p.num} className="group py-8 flex gap-6 items-start">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${p.color}18` }}>
                  <span>{p.icon}</span>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-[0.58rem] text-muted tracking-widest">{p.num}</span>
                    <h3 className="font-display font-700 text-base uppercase tracking-wide text-ink group-hover:text-vibe transition-colors duration-200">
                      {p.title}
                    </h3>
                  </div>
                  <p className="font-body text-sm text-body leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}