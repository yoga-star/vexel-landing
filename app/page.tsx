import Hero from '@/components/home/Hero';
import TickerStrip from '@/components/home/TickerStrip';
import ClientLogos from '@/components/home/ClientLogos';
import ServicesPreview from '@/components/home/ServicesPreview';
import WorkPlaceholder from '@/components/home/WorkPlaceholder';
import StatsBand from '@/components/home/StatsBand';
import CtaBanner from '@/components/home/CtaBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TickerStrip />
      <ClientLogos />
      <ServicesPreview />
      <WorkPlaceholder />
      <StatsBand />
      <CtaBanner />
    </>
  );
}
