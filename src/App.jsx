import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UniversityTicker from './components/UniversityTicker';
import TalentGrid from './components/TalentGrid';
import Features from './components/Features';
import SmartHiringBanner from './components/SmartHiringBanner';
import Testimonial from './components/Testimonial';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <UniversityTicker />
      <TalentGrid />
      <Features />
      <SmartHiringBanner />
      <Testimonial />
      <Pricing />
      <Faq />
      <Footer />
    </div>
  );
}

export default App;
