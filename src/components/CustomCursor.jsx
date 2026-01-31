import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    
    // Use motion values for smoother cursor tracking
    const cursorX = useMotionValue(0);
    const cursorY = useMotionValue(0);
    
    // Smooth spring animations for the cursor
    const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
    const smoothX = useSpring(cursorX, springConfig);
    const smoothY = useSpring(cursorY, springConfig);
    
    // Slower spring for the trailing ring
    const trailConfig = { damping: 20, stiffness: 150, mass: 0.8 };
    const trailX = useSpring(cursorX, trailConfig);
    const trailY = useSpring(cursorY, trailConfig);

    useEffect(() => {
        const updateMousePosition = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a') || target.closest('[data-cursor-hover]')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };
        
        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        // Use passive listeners for better scroll performance
        window.addEventListener('mousemove', updateMousePosition, { passive: true });
        window.addEventListener('mouseover', handleMouseOver, { passive: true });
        window.addEventListener('mousedown', handleMouseDown, { passive: true });
        window.addEventListener('mouseup', handleMouseUp, { passive: true });

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Main Dot */}
            <motion.div
                className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full z-[100] pointer-events-none mix-blend-difference"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%',
                    willChange: 'transform'
                }}
                animate={{
                    scale: isClicking ? 0.6 : (isHovering ? 0 : 1),
                    opacity: isHovering ? 0 : 1
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />

            {/* Trailing Ring - Reacts to Hover */}
            <motion.div
                className="fixed top-0 left-0 w-10 h-10 border-2 border-accent-primary rounded-full z-[100] pointer-events-none"
                style={{
                    x: trailX,
                    y: trailY,
                    translateX: '-50%',
                    translateY: '-50%',
                    willChange: 'transform'
                }}
                animate={{
                    scale: isClicking ? 0.8 : (isHovering ? 2 : 1),
                    backgroundColor: isHovering ? 'rgba(255, 90, 95, 0.15)' : 'transparent',
                    borderColor: isHovering ? 'rgba(255, 90, 95, 0.5)' : 'rgba(255, 90, 95, 0.3)',
                    borderWidth: isHovering ? '1px' : '2px'
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            />
            
            {/* Glow effect on hover */}
            {isHovering && (
                <motion.div
                    className="fixed top-0 left-0 w-16 h-16 rounded-full z-[99] pointer-events-none"
                    style={{
                        x: trailX,
                        y: trailY,
                        translateX: '-50%',
                        translateY: '-50%',
                        background: 'radial-gradient(circle, rgba(255,90,95,0.2) 0%, transparent 70%)'
                    }}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1.5 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.3 }}
                />
            )}
        </>
    );
}
