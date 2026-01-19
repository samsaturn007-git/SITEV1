import { useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import BentoGrid from './components/BentoGrid';
import Pricing from './components/Pricing';
import Marquee from './components/Marquee';
import CustomCursor from './components/CustomCursor';

function App() {
  const lightRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (lightRef.current) {
        const x = e.clientX;
        const y = e.clientY;
        lightRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(112, 0, 255, 0.15), transparent 40%)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-grid cursor-none">
      <CustomCursor />
      {/* Background Noise */}
      <div className="noise-overlay" />

      {/* Dynamic Ambient Light following cursor */}
      <div
        ref={lightRef}
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500"
        style={{ background: 'radial-gradient(600px circle at 50% 50%, rgba(112, 0, 255, 0.15), transparent 40%)' }}
      />

      {/* Static Ambient Lights */}
      <div className="fixed top-[-20%] left-[20%] w-[500px] h-[500px] bg-accent-cyan opacity-[0.05] blur-[120px] rounded-full pointer-events-none z-0 animate-drift" />
      <div className="fixed bottom-[-20%] right-[10%] w-[600px] h-[600px] bg-accent-purple opacity-[0.05] blur-[150px] rounded-full pointer-events-none z-0 animate-drift-slow" />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Features />
        <BentoGrid />
        <Pricing />

        {/* Placeholder for future sections */}
        <section id="demo" className="py-32 text-center">
          <h2 className="text-3xl font-bold mb-4 opacity-50">Live Demo unavailable in preview</h2>
        </section>

        <section id="enterprise" className="py-32 text-center text-secondary">
          <h2 className="text-3xl font-bold mb-4 text-white">Ready to scale?</h2>
          <p>Contact sales for enterprise licensing.</p>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm text-secondary font-mono">
          <div className="font-bold text-white">AETHER</div>
          <div>© 2026 Aether Technologies Inc. // System Status: <span className="text-[#27c93f]">OPERATIONAL</span></div>
        </div>
      </footer>
    </div>
  );
}

export default App;
