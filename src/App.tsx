import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import ExecutiveOverview from './sections/ExecutiveOverview';
import ComparativeStructure from './sections/ComparativeStructure';
import InterestRateAnalysis from './sections/InterestRateAnalysis';
import LiquidationMechanics from './sections/LiquidationMechanics';
import AssetHandling from './sections/AssetHandling';
import TargetAudience from './sections/TargetAudience';
import StrategicOutlook from './sections/StrategicOutlook';
import Sources from './sections/Sources';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize smooth scroll behavior
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse'
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#010101] text-white">
      <Navigation />
      <main>
        <Hero />
        <ExecutiveOverview />
        <ComparativeStructure />
        <InterestRateAnalysis />
        <LiquidationMechanics />
        <AssetHandling />
        <TargetAudience />
        <StrategicOutlook />
        <Sources />
      </main>
      <Footer />
    </div>
  );
}

export default App;
