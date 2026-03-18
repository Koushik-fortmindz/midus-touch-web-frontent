import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import UniversityTicker from '../components/UniversityTicker';
import TalentGrid from '../components/TalentGrid';
import Features from '../components/Features';
import SmartHiringBanner from '../components/SmartHiringBanner';
import Testimonial from '../components/Testimonial';
import Pricing from '../components/Pricing';
import Faq from '../components/Faq';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <UniversityTicker />
      <TalentGrid />
      <Features />
      <SmartHiringBanner />
      <Testimonial />
      <Pricing />
      <Faq />
    </div>
  );
}
