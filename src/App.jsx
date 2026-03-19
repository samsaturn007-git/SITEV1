import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import CursorEffects from './components/ui/CursorEffects';
import BackToTop from './components/ui/BackToTop';
import { ToastProvider } from './components/ui/Toast';
import { ThemeProvider } from './context/ThemeContext';

// Pages
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import Pricing from './pages/Pricing';
import Resources from './pages/Resources';
import Company from './pages/Company';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import AppLoginRedirect from './pages/AppLoginRedirect';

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

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  return (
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

      <ScrollToTop />
      <Navbar />

      <main className="relative z-10" id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<AppLoginRedirect />} />
          <Route path="/signup" element={<AppLoginRedirect />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/company" element={<Company />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
