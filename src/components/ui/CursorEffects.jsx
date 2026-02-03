import { useEffect, useState, useCallback, useRef } from 'react';

/**
 * CursorEffects Component
 * Creates subtle particle trail following the cursor
 * - Hidden on mobile/touch devices
 * - Respects prefers-reduced-motion
 * - Performance optimized with throttling
 */
export default function CursorEffects() {
    const [particles, setParticles] = useState([]);
    const [isTouch, setIsTouch] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const particleId = useRef(0);
    const lastPosition = useRef({ x: 0, y: 0 });
    const rafId = useRef(null);

    useEffect(() => {
        // Check for touch device
        setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);

        // Check for reduced motion preference
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mediaQuery.matches);

        const handleChange = (e) => setReducedMotion(e.matches);
        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    const createParticle = useCallback((x, y) => {
        const id = particleId.current++;
        const offsetX = (Math.random() - 0.5) * 20;
        const offsetY = (Math.random() - 0.5) * 20;

        return {
            id,
            x: x + offsetX,
            y: y + offsetY,
            size: Math.random() * 4 + 2,
        };
    }, []);

    useEffect(() => {
        if (isTouch || reducedMotion) return;

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;

            // Only create particle if mouse moved enough (increased threshold)
            const dx = clientX - lastPosition.current.x;
            const dy = clientY - lastPosition.current.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 25) return; // Increased from 15 for less frequent particles

            lastPosition.current = { x: clientX, y: clientY };

            if (!rafId.current) {
                rafId.current = requestAnimationFrame(() => {
                    const newParticle = createParticle(clientX, clientY);

                    setParticles(prev => {
                        // Keep max 8 particles for performance (reduced from 12)
                        const updated = [...prev, newParticle].slice(-8);
                        return updated;
                    });

                    // Remove particle after animation (reduced from 800ms)
                    setTimeout(() => {
                        setParticles(prev => prev.filter(p => p.id !== newParticle.id));
                    }, 600);

                    rafId.current = null;
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            if (rafId.current) cancelAnimationFrame(rafId.current);
        };
    }, [isTouch, reducedMotion, createParticle]);

    // Don't render on touch devices or when reduced motion is preferred
    if (isTouch || reducedMotion) return null;

    return (
        <>
            {particles.map(particle => (
                <div
                    key={particle.id}
                    className="cursor-particle"
                    style={{
                        left: particle.x,
                        top: particle.y,
                        width: particle.size,
                        height: particle.size,
                    }}
                />
            ))}
        </>
    );
}
