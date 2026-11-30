import { Hero } from './Hero';
import { Intro } from './Intro';
import { ServicesSection } from './ServicesSection';
import { HowItWorks } from './HowItWorks';
import { WhySection } from './WhySection';
import { Testimonials } from './Testimonials';
import { FaqSection } from './FaqSection';
import { FinalCta } from './FinalCta';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesSection />
      <HowItWorks />
      <WhySection />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}
