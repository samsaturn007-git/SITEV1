import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import ProblemSection from './components/ProblemSection';
import Features from './components/Features';
import TwoSidedValueProps from './components/TwoSidedValueProps';
import ROICalculator from './components/ROICalculator';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';

// Global mouse-following glow effect
function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId = null;
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          setPosition({ x: lastX, y: lastY });
          rafId = null;
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="mouse-gradient hidden md:block"
      style={{
        left: position.x,
        top: position.y,
      }}
    />
  );
}

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen relative overflow-hidden bg-grid">
        {/* Global Mouse-Following Glow Effect */}
        <MouseGlow />
        
        {/* Decorative Glow Effects */}
        <div className="glow-pink top-[-10%] left-[10%] fixed z-0" />
        <div className="glow-pink bottom-[-10%] right-[5%] fixed z-0 opacity-50" />

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <LogoCloud />
          <ProblemSection />
          <Features />
          <TwoSidedValueProps />
          <ROICalculator />
          <Pricing />
          <FAQ />
          <FinalCTA />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
