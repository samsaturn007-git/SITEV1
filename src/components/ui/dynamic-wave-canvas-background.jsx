import { useEffect, useRef, useState } from 'react';

const HeroWave = ({ lowPerformance = false }) => {
  const canvasRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', {
      alpha: false,
      desynchronized: true // Allow off-main-thread rendering
    });

    let width, height, imageData, data;
    const SCALE = lowPerformance ? 4 : 3; // Higher scale for less pixels to compute

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      width = Math.floor(canvas.width / SCALE);
      height = Math.floor(canvas.height / SCALE);
      imageData = ctx.createImageData(width, height);
      data = imageData.data;
    };

    // Debounce resize for performance
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 100);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    resizeCanvas();

    // Scroll detection - pause rendering while scrolling
    const handleScroll = () => {
      isScrollingRef.current = true;
      clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const startTime = Date.now();

    // Pre-computed sin/cos lookup table
    const SIN_TABLE = new Float32Array(1024);
    const COS_TABLE = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const angle = (i / 1024) * Math.PI * 2;
      SIN_TABLE[i] = Math.sin(angle);
      COS_TABLE[i] = Math.cos(angle);
    }

    const fastSin = (x) => {
      const normalized = ((x % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const index = Math.floor((normalized / (Math.PI * 2)) * 1024) & 1023;
      return SIN_TABLE[index];
    };

    const fastCos = (x) => {
      const normalized = ((x % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const index = Math.floor((normalized / (Math.PI * 2)) * 1024) & 1023;
      return COS_TABLE[index];
    };

    let animationId;
    let lastFrameTime = 0;
    const targetFPS = lowPerformance ? 20 : 30; // Adjust FPS based on performance mode
    const frameInterval = 1000 / targetFPS;

    const render = (currentTime) => {
      // Skip rendering while scrolling or not visible
      if (isScrollingRef.current || !isVisible) {
        animationId = requestAnimationFrame(render);
        return;
      }

      // Throttle to target FPS
      if (currentTime - lastFrameTime < frameInterval) {
        animationId = requestAnimationFrame(render);
        return;
      }
      lastFrameTime = currentTime;

      const time = (Date.now() - startTime) * 0.001;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const u_x = (2 * x - width) / height;
          const u_y = (2 * y - height) / height;

          let a = 0;
          let d = 0;

          // Adaptive iterations based on performance mode
          const iterations = lowPerformance ? 2 : 3;
          for (let i = 0; i < iterations; i++) {
            a += fastCos(i - d + time * 1.0 - a * u_x);
            d += fastSin(i * u_y + a);
          }

          const wave = (fastSin(a) + fastCos(d)) * 0.5;
          const intensity = 0.35 + 0.35 * wave;
          const baseVal = 0.12 + 0.12 * fastCos(u_x + u_y + time * 0.6);

          const pinkAccent = 0.25 * fastSin(a * 1.5 + time * 0.4);
          const purpleAccent = 0.2 * fastCos(d * 2 + time * 0.25);
          const warmAccent = 0.15 * fastSin(a + d + time * 0.35);

          const r = Math.max(0, Math.min(1, baseVal + pinkAccent * 1.2 + warmAccent * 0.5)) * intensity;
          const g = Math.max(0, Math.min(1, baseVal * 0.85 + purpleAccent * 0.3)) * intensity;
          const b = Math.max(0, Math.min(1, baseVal + purpleAccent * 0.8 + pinkAccent * 0.4)) * intensity;

          const index = (y * width + x) * 4;
          data[index] = r * 255;
          data[index + 1] = g * 255;
          data[index + 2] = b * 255;
          data[index + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      if (SCALE > 1) {
        ctx.imageSmoothingEnabled = true; // Enable smoothing for better quality
        ctx.imageSmoothingQuality = 'low'; // Use low quality for better performance
        ctx.drawImage(canvas, 0, 0, width, height, 0, 0, canvas.width, canvas.height);
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(resizeTimeout);
      clearTimeout(scrollTimeoutRef.current);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isVisible]);

  // Visibility detection using IntersectionObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60"
      style={{
        mixBlendMode: 'multiply',
        contain: 'strict',
        willChange: 'transform',
        transform: 'translateZ(0)', // Force GPU acceleration
        backfaceVisibility: 'hidden',
        perspective: 1000
      }}
    />
  );
};

export default HeroWave;

