import HeroBlackHole from '@/components/home/HeroBlackHole';
import ApproachScene from '@/components/home/ApproachScene';
import ProductsRows from '@/components/home/ProductsRows';
import POSFlowScene from '@/components/home/POSFlowScene';
import WorkSlider from '@/components/home/WorkSlider';
import WhatsNext from '@/components/home/WhatsNext';
import WhiteHole from '@/components/home/WhiteHole';
import ProofClients from '@/components/home/ProofClients';
import ContactSection from '@/components/home/ContactSection';
import EngineProvider from '@/components/three/EngineProvider';

export const metadata = {
  title: { absolute: 'Penny Perks · Offline-first software for restaurants and campuses' },
  description: 'Simple, affordable software that works offline. Penny Perks POS is live in 5 restaurant outlets in Tamil Nadu. Book a free demo.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <EngineProvider>
      <HeroBlackHole />
      <ApproachScene />
      <ProductsRows />
      <POSFlowScene />
      <WorkSlider />
      <WhatsNext />
      <WhiteHole />
      <ProofClients />
      <ContactSection />
    </EngineProvider>
  );
}
