import Hero from '@/components/sections/Hero';
import MarqueeStrip from '@/components/sections/MarqueeStrip';
import FeaturedDrop from '@/components/sections/FeaturedDrop';
import CollectionGrid from '@/components/sections/CollectionGrid';
import EditorialBanner from '@/components/sections/EditorialBanner';
import ProductRow from '@/components/sections/ProductRow';
import PhilosophySection from '@/components/sections/PhilosophySection';
import NewsletterSection from '@/components/sections/NewsletterSection';

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <FeaturedDrop />
      <CollectionGrid />
      <EditorialBanner />
      <ProductRow />
      <PhilosophySection />
      <NewsletterSection />
    </>
  );
}
