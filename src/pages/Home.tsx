import { useEffect } from 'react';
import Hero from '../sections/Hero';
import MissionVision from '../sections/MissionVision';
import Problem from '../sections/Problem';
import Services from '../sections/Services';
import HowItWorks from '../sections/HowItWorks';
import Carousel from '../sections/Carousel';
import Testimonials from '../sections/Testimonials';
import InsightsPreview from '../sections/InsightsPreview';
import Cta from '../sections/Cta';
import Footer from '../components/Footer';

export default function Home() {
  useEffect(() => {
    document.title = "EBEXTA | Engineering the Future of AI Systems";
  }, []);
  return (
    <main className="bg-transparent min-h-screen selection:bg-neon-blue/30 selection:text-white relative z-10">
      <Hero />
      <MissionVision />
      <Problem />
      <Services />
      <HowItWorks />
      <Carousel />
      <Testimonials />
      <InsightsPreview />
      <Cta />
      <Footer />
    </main>
  );
}
