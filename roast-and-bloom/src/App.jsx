import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import SignatureMenu from './components/SignatureMenu';
import AtmosphereGallery from './components/AtmosphereGallery';
import VisitHours from './components/VisitHours';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-[#F9F6F0] text-[#2C1A12]">
        <Navbar />
        <main className="overflow-x-hidden">
          <Hero />
          <OurStory />
          <SignatureMenu />
          <AtmosphereGallery />
          <VisitHours />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
