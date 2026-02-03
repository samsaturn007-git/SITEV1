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
import CursorEffects from './components/ui/CursorEffects';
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
      <div className="min-h-screen relative overflow-hidden bg-grid noise-overlay">
        {/* Skip to main content link for keyboard users */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent-primary focus:text-white focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Global Mouse-Following Glow Effect */}
        <MouseGlow />

        {/* Cursor Particle Effects */}
        <CursorEffects />

        {/* Decorative Glow Effects */}
        <div className="glow-pink top-[-10%] left-[10%] fixed z-0" />
        <div className="glow-pink bottom-[-10%] right-[5%] fixed z-0 opacity-50" />

        <Navbar />

        <main className="relative z-10" id="main-content">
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
