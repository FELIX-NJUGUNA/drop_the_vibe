// components/layout/Footer.tsx
import Link from 'next/link';

const SHOP_LINKS = ['New Arrivals', 'All Collections', 'Archive', 'Collaborations', 'Sale'];
const INFO_LINKS = ['About Drop the Vibe', 'Sustainability', 'Sizing Guide', 'Careers'];
const SUPPORT_LINKS = ['Contact Us', 'Shipping & Returns', 'FAQ', 'Track Order'];

export default function Footer() {
  return (
    <footer className="bg-ash border-t border-mist mt-0">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-20 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">

          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link href="/">
              <span className="font-display text-4xl font-300 tracking-[0.12em] text-cream uppercase">
                Drop<span className="text-drip">TheVibe</span>
              </span>
            </Link>
            <p className="font-body text-sm text-smoke font-300 leading-relaxed max-w-xs">
              Where street culture meets refined craft. Every piece is an intention — not just a garment.
            </p>
            <div className="flex gap-5 mt-2">
              {['IG', 'TT', 'X', 'YT'].map((s) => (
                <span
                  key={s}
                  className="font-mono text-[0.6rem] text-graphite hover:text-drip cursor-pointer tracking-widest transition-colors duration-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="font-body text-[0.6rem] font-500 tracking-widest-2 uppercase text-smoke">Shop</h4>
            {SHOP_LINKS.map((link) => (
              <Link
                key={link}
                href="#"
                className="font-body text-sm text-bone hover:text-cream transition-colors duration-300"
              >
                {link}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="font-body text-[0.6rem] font-500 tracking-widest-2 uppercase text-smoke">Brand</h4>
            {INFO_LINKS.map((link) => (
              <Link
                key={link}
                href="#"
                className="font-body text-sm text-bone hover:text-cream transition-colors duration-300"
              >
                {link}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="font-body text-[0.6rem] font-500 tracking-widest-2 uppercase text-smoke">Support</h4>
            {SUPPORT_LINKS.map((link) => (
              <Link
                key={link}
                href="#"
                className="font-body text-sm text-bone hover:text-cream transition-colors duration-300"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-mist">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[0.58rem] text-graphite tracking-wider">
            © {new Date().getFullYear()} Drop the Vibe. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Preferences'].map((item) => (
              <Link
                key={item}
                href="#"
                className="font-mono text-[0.58rem] text-graphite hover:text-smoke transition-colors duration-300 tracking-wider"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}