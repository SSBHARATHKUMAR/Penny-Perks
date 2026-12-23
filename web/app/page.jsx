import HomeHero from '@/components/home/HomeHero';
import ImpactCounters from '@/components/home/ImpactCounters';
import TrustStrip from '@/components/home/TrustStrip';
import Capabilities from '@/components/home/Capabilities';
import ProductSuites from '@/components/home/ProductSuites';
import HowItWorks from '@/components/home/HowItWorks';
import IndustrySolutions from '@/components/home/IndustrySolutions';
import PlatformStack from '@/components/home/PlatformStack';
import POSFlowScene from '@/components/home/POSFlowScene';
import WorkSlider from '@/components/home/WorkSlider';
import WhatsNext from '@/components/home/WhatsNext';
import ContactSection from '@/components/home/ContactSection';

export const metadata = {
  title: { absolute: 'Penny Perks · Offline-first software for restaurants and campuses' },
  description: 'Simple, affordable software that works offline. Penny Perks POS is live in 5 restaurant outlets in Tamil Nadu. Book a free demo.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ImpactCounters />
      <TrustStrip />
      <Capabilities />
      <ProductSuites />
      <HowItWorks />
      <IndustrySolutions />
      <PlatformStack />
      <POSFlowScene />
      <WorkSlider />
      <WhatsNext />
      <ContactSection />
    </>
  );
}
