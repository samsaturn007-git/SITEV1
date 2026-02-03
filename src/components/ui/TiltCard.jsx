import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function TiltCard({
    children,
    className = '',
    glareEnabled = true,
    tiltAmount = 10,
    glareOpacity = 0.15,
    scale = 1.02
}) {
    const cardRef = useRef(null);
    const rafRef = useRef(null);
    const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });
    const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
    const [isHovering, setIsHovering] = useState(false);

    // Throttled mouse move handler using RAF
    const handleMouseMove = useCallback((e) => {
        if (!cardRef.current || rafRef.current) return;

        rafRef.current = requestAnimationFrame(() => {
            const rect = cardRef.current?.getBoundingClientRect();
            if (!rect) {
                rafRef.current = null;
                return;
            }

            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;

            const rotateX = (mouseY / (rect.height / 2)) * -tiltAmount;
            const rotateY = (mouseX / (rect.width / 2)) * tiltAmount;

            // Glare position (percentage)
            const glareX = ((e.clientX - rect.left) / rect.width) * 100;
            const glareY = ((e.clientY - rect.top) / rect.height) * 100;

            setTransform({ rotateX, rotateY });
            setGlarePosition({ x: glareX, y: glareY });
            rafRef.current = null;
        });
    }, [tiltAmount]);

    const handleMouseEnter = useCallback(() => {
        setIsHovering(true);
    }, []);

    const handleMouseLeave = useCallback(() => {
        setIsHovering(false);
        setTransform({ rotateX: 0, rotateY: 0 });
        if (rafRef.current) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        }
    }, []);

    return (
        <motion.div
            ref={cardRef}
            className={`relative ${className}`}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            animate={{
                rotateX: transform.rotateX,
                rotateY: transform.rotateY,
                scale: isHovering ? scale : 1,
            }}
            transition={{
                type: "spring",
                stiffness: 200, // Reduced from 400 for smoother, less intensive animation
                damping: 25
            }}
            style={{
                transformStyle: "preserve-3d",
                perspective: "1000px",
                willChange: isHovering ? "transform" : "auto" // Only when active
            }}
        >
            {children}

            {/* Glare effect */}
            {glareEnabled && (
                <motion.div
                    className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovering ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <div
                        className="absolute w-full h-full"
                        style={{
                            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,${glareOpacity}) 0%, transparent 60%)`,
                        }}
                    />
                </motion.div>
            )}
        </motion.div>
    );
}

// Floating element that appears to "pop out" of the card
export function TiltCardLayer({ children, depth = 20, className = '' }) {
    return (
        <div
            className={className}
            style={{
                transform: `translateZ(${depth}px)`,
                transformStyle: "preserve-3d"
            }}
        >
            {children}
        </div>
    );
}

