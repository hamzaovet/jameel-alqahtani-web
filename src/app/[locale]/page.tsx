import Hero from '@/components/sections/Hero';
import Biography from '@/components/sections/Biography';
import Vision from '@/components/sections/Vision';
import Portfolio from '@/components/sections/Portfolio';
import Awards from '@/components/sections/Awards';
import Footer from '@/components/Footer';

export default function IndexPage() {
  return (
    <div className="flex flex-col gap-0 overflow-x-hidden">
      <Hero />
      <Biography />
      <Vision />
      <Portfolio />
      <Awards />
      <Footer />
    </div>
  );
}
