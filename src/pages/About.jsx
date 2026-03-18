import AboutHeader from '../components/AboutHeader';
import OurStory from '../components/OurStory';
import MissionVision from '../components/MissionVision';
import Values from '../components/Values';
import HowItWorks from '../components/HowItWorks';
import UniversityTicker from '../components/UniversityTicker';
import Testimonial from '../components/Testimonial';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      <AboutHeader />
      <OurStory />
      <MissionVision />
      <Values />
      <HowItWorks />
      
      {/* Reusing existing components for the bottom section */}
      <UniversityTicker />
      <Testimonial />
    </div>
  );
}
