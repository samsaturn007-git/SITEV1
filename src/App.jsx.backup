import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import Marquee from './components/Marquee';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import InteractiveDemo from './components/InteractiveDemo';
import SocialProof from './components/SocialProof';
import TwoSidedValueProps from './components/TwoSidedValueProps';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import TrustSection from './components/TrustSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen relative overflow-hidden bg-grid">
        {/* Decorative Glow Effects */}
        <div className="glow-pink top-[-10%] left-[10%] fixed z-0" />
        <div className="glow-pink bottom-[-10%] right-[5%] fixed z-0 opacity-50" />

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <Marquee />
          <ProblemSection />
          <HowItWorks />
          <Features />
          <InteractiveDemo />
          <SocialProof />
          <TwoSidedValueProps />
          <Pricing />
          <FAQ />
          <TrustSection />
          <FinalCTA />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
