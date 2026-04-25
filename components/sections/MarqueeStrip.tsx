// components/home/MarqueeStrip.tsx
export default function MarqueeStrip() {
  const ITEMS = [
    { icon: '✦', text: 'New Drop' },
    { icon: '★', text: 'Limited Edition' },
    { icon: '◆', text: 'Drop The Vibe' },
    { icon: '✧', text: 'Designer Collab' },
    { icon: '◇', text: 'AW 2025' },
    { icon: '●', text: 'Street Culture' },
    { icon: '✦', text: 'Feel It' },
    { icon: '★', text: 'Limited Drops' },
  ];
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="overflow-hidden py-4 border-y border-line relative"
      style={{ background: 'linear-gradient(90deg, #F0EBFF 0%, #FFF0F8 50%, #E8FAFB 100%)' }}>
      <div className="marquee-track whitespace-nowrap flex items-center">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 mx-6">
            <span className="text-vibe font-display font-800 text-sm">{item.icon}</span>
            <span className="font-display font-700 text-[0.72rem] tracking-widest uppercase text-body">{item.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}