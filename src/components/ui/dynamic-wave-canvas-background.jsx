import { useEffect, useRef } from 'react';

const HeroWave = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');

    let width, height, imageData, data;
    const SCALE = 2;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      width = Math.floor(canvas.width / SCALE);
      height = Math.floor(canvas.height / SCALE);
      imageData = ctx.createImageData(width, height);
      data = imageData.data;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const startTime = Date.now();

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
    const targetFPS = 30;
    const frameInterval = 1000 / targetFPS;

    const render = (currentTime) => {
      // Throttle to 30fps for performance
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

          for (let i = 0; i < 4; i++) {
            a += fastCos(i - d + time * 0.5 - a * u_x);
            d += fastSin(i * u_y + a);
          }

          const wave = (fastSin(a) + fastCos(d)) * 0.5;
          const intensity = 0.35 + 0.35 * wave;
          const baseVal = 0.12 + 0.12 * fastCos(u_x + u_y + time * 0.3);
          
          // Updated colors to match Electric Pink + Purple accent palette
          const pinkAccent = 0.25 * fastSin(a * 1.5 + time * 0.2);
          const purpleAccent = 0.2 * fastCos(d * 2 + time * 0.1);
          const warmAccent = 0.15 * fastSin(a + d + time * 0.15);

          // Pink-purple-cream color blend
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
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(canvas, 0, 0, width, height, 0, 0, canvas.width, canvas.height);
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full opacity-60"
      style={{ 
        mixBlendMode: 'multiply',
        willChange: 'contents',
        contain: 'strict'
      }}
    />
  );
};

export default HeroWave;
