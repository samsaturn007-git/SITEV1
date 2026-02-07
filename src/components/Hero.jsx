import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Sparkles, TrendingUp, Users, X } from 'lucide-react';
import HeroWave from './ui/dynamic-wave-canvas-background';

const fadeUp = {
    initial: { opacity: 0, y: 40 },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1]
        }
    }
};

const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.3
        }
    }
};

// Animated text component for staggered letter reveal
const AnimatedText = ({ text, delay = 0 }) => {
    const words = text.split(' ');

    return (
        <span>
            {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block">
                    {word.split('').map((letter, letterIndex) => (
                        <motion.span
                            key={letterIndex}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: delay + (wordIndex * 0.1) + (letterIndex * 0.03),
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="inline-block"
                        >
                            {letter}
                        </motion.span>
                    ))}
                    {wordIndex < words.length - 1 && <span>&nbsp;</span>}
                </span>
            ))}
        </span>
    );
};

export default function Hero() {
    const ref = useRef(null);
    const videoCardRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

    // Video card scroll-triggered animation - Peeking style
    // Video peeks from the bottom initially, scrolls into full view
    // At scrollYProgress 0 (top), video is translated down to peek ~30%
    // At scrollYProgress 0.15-0.2, video is fully visible
    const videoCardY = useTransform(scrollYProgress, [0, 0.12, 0.22], [280, 100, 0]);
    const videoCardOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 1]); // Always visible
    const videoCardScale = useTransform(scrollYProgress, [0, 0.15, 0.22], [0.92, 0.97, 1]);
    const videoCardRotateX = useTransform(scrollYProgress, [0, 0.22], [12, 0]);

    // Spring smoothing for video card transforms - Smoother, more relaxed spring
    const smoothVideoY = useSpring(videoCardY, { stiffness: 60, damping: 30 });
    const smoothVideoScale = useSpring(videoCardScale, { stiffness: 60, damping: 30 });
    const smoothVideoRotateX = useSpring(videoCardRotateX, { stiffness: 60, damping: 30 });

    // Mouse parallax effect - throttled for performance
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 });
    const smoothMouseY = useSpring(mouseY, { stiffness: 30, damping: 20 });

    useEffect(() => {
        let rafId = null;
        let lastX = 0;
        let lastY = 0;

        const handleMouseMove = (e) => {
            lastX = e.clientX;
            lastY = e.clientY;

            // Use RAF to throttle updates
            if (!rafId) {
                rafId = requestAnimationFrame(() => {
                    const { innerWidth, innerHeight } = window;
                    mouseX.set((lastX - innerWidth / 2) / 40);
                    mouseY.set((lastY - innerHeight / 2) / 40);
                    setMousePosition({ x: lastX, y: lastY });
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

    // Handle ESC key to close video modal
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && isVideoOpen) {
                setIsVideoOpen(false);
            }
        };

        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isVideoOpen]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isVideoOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isVideoOpen]);


    return (
        <>
            <section id="hero" ref={ref} className="relative min-h-[160vh] flex items-start pt-32 overflow-visible aurora-mesh">
                {/* Dynamic Wave Background */}
                <HeroWave />

                {/* Floating Decorative Shapes */}
                <motion.div
                    className="floating-shape floating-shape-1 top-[10%] left-[5%]"
                    style={{ x: smoothMouseX, y: smoothMouseY }}
                />
                <motion.div
                    className="floating-shape floating-shape-2 top-[60%] right-[10%]"
                    style={{ x: smoothMouseX, y: smoothMouseY }}
                />
                <motion.div
                    className="floating-shape floating-shape-3 bottom-[20%] left-[20%]"
                    style={{ x: smoothMouseX, y: smoothMouseY }}
                />

                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />

                {/* Multi-color Glow Effects with Parallax */}
                <motion.div
                    className="glow-pink top-[-10%] left-[10%] opacity-70"
                    style={{ x: smoothMouseX, y: smoothMouseY }}
                />
                <motion.div
                    className="glow-purple top-[30%] right-[5%] opacity-60"
                    style={{ x: smoothMouseX, y: smoothMouseY }}
                />
                <motion.div
                    className="glow-purple bottom-[30%] left-[30%] opacity-40"
                    style={{ x: smoothMouseX, y: smoothMouseY }}
                />

                {/* Content Container */}
                <motion.div
                    style={{ y, opacity, scale }}
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-28"
                >
                    {/* Main Headline - Clean Typography */}
                    <motion.h1
                        variants={fadeUp}
                        className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-6 md:mb-8 px-2"
                    >
                        <span className="text-primary block mb-1 md:mb-2">
                            The AI platform
                        </span>
                        <span className="block">
                            <span className="text-primary">for </span>
                            <span className="hero-title-accent gradient-text-animated">
                                ambitious brands
                            </span>
                        </span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        variants={fadeUp}
                        className="text-xl md:text-2xl lg:text-3xl text-secondary leading-relaxed max-w-3xl mx-auto mb-8 md:mb-12 font-heading font-light px-4"
                    >
                        Find creators instantly. Automate engagement. Scale without limits.
                    </motion.p>

                    {/* CTA Buttons - Enhanced */}
                    <motion.div
                        variants={fadeUp}
                        className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-10 md:mb-16 px-4 w-full sm:w-auto"
                    >
                        <motion.a
                            href="/contact"
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.98 }}
                            className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-full font-semibold text-base sm:text-lg flex items-center justify-center gap-3 btn-galactic"
                        >
                            <span className="relative z-10">Get Started Now</span>
                            <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1.5 transition-transform" />
                        </motion.a>
                        <motion.button
                            onClick={() => setIsVideoOpen(true)}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            className="group w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-surface/90 backdrop-blur-md text-primary rounded-full font-semibold text-base sm:text-lg border border-border hover:border-accent-primary/50 hover:shadow-lg hover:shadow-accent-primary/10 transition-all flex items-center justify-center gap-3"
                        >
                            <div className="relative">
                                <Play size={20} className="text-accent-primary fill-accent-primary/20" />
                                <motion.div
                                    className="absolute inset-0 rounded-full bg-accent-primary/20"
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </div>
                            See How It Works
                        </motion.button>
                    </motion.div>

                    {/* Trust Indicators - Launch Day */}
                    <motion.div
                        variants={fadeUp}
                        className="flex flex-col items-center gap-6 md:gap-8 px-4"
                    >
                        {/* Value Props Row */}
                        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-6 md:gap-10 w-full sm:w-auto">
                            {[
                                { icon: TrendingUp, color: 'text-accent-primary', label: '80% cost savings vs agencies' },
                                { icon: Users, color: 'text-purple', label: '2,000+ creators ready' },
                                { icon: Sparkles, color: 'text-accent-secondary', label: 'AI-powered matching' }
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.2 + idx * 0.15, type: "spring", stiffness: 100, damping: 20 }}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    className="flex items-center gap-2.5 text-sm text-secondary cursor-default group"
                                >
                                    <motion.div
                                        whileHover={{ rotate: [0, -10, 10, 0] }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <stat.icon size={18} className={`${stat.color} group-hover:scale-110 transition-transform`} />
                                    </motion.div>
                                    <span className="font-medium group-hover:text-primary transition-colors">{stat.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Scroll-Triggered Video Preview Card - Peeking from Bottom */}
                <motion.div
                    ref={videoCardRef}
                    style={{
                        y: smoothVideoY,
                        scale: smoothVideoScale,
                        rotateX: smoothVideoRotateX,
                        perspective: 1000
                    }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-7xl px-6 z-20"
                >
                    <motion.div
                        onClick={() => setIsVideoOpen(true)}
                        className="relative liquid-glass liquid-glass-glow-pink liquid-glass-chromatic p-2 group card-shine cursor-pointer"
                        whileHover={{ scale: 1.02, y: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        style={{ pointerEvents: 'auto' }}
                    >
                        {/* Top Edge Glow for Peeking Effect */}
                        <div className="absolute -top-1 left-0 right-0 h-2 bg-gradient-to-b from-accent-primary/30 to-transparent rounded-t-3xl blur-sm pointer-events-none z-30" />
                        
                        {/* Demo Video Placeholder */}
                        <div className="relative aspect-video bg-black rounded-3xl overflow-hidden border border-border/30 shadow-2xl">
                            {/* Video Placeholder with animated background */}
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface via-surface/95 to-purple/10">
                                <div className="text-center z-10">
                                    <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 animate-pulse">
                                        <Play size={32} className="text-accent-primary ml-1" />
                                    </div>
                                    <p className="text-primary font-semibold text-lg mb-2">Platform Demo</p>
                                    <p className="text-secondary text-sm">See Equator AI in action</p>
                                </div>
                                {/* Animated Background - CSS for performance */}
                                <div
                                    className="absolute w-96 h-96 -top-48 -left-48 bg-accent-primary/20 rounded-full blur-3xl animate-[drift_10s_ease-in-out_infinite] pointer-events-none"
                                    style={{ willChange: 'transform' }}
                                />
                                <div
                                    className="absolute w-96 h-96 -bottom-48 -right-48 bg-purple/20 rounded-full blur-3xl animate-[drift_12s_ease-in-out_infinite_reverse] pointer-events-none"
                                    style={{ willChange: 'transform' }}
                                />
                            </div>
                        </div>

                        {/* Floating Labels */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 }}
                            className="absolute -left-4 top-1/4 hidden lg:block z-30"
                        >
                            <div className="bg-surface/95 backdrop-blur-sm rounded-xl p-3 shadow-xl border border-border/50">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
                                    <span className="text-xs font-medium text-primary">Watch Demo</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2 }}
                            className="absolute -right-4 top-1/3 hidden lg:block z-30"
                        >
                            <div className="bg-surface/95 backdrop-blur-sm rounded-xl p-3 shadow-xl border border-border/50">
                                <div className="flex items-center gap-2">
                                    <Sparkles size={14} className="text-accent-primary" />
                                    <span className="text-xs font-medium text-primary">AI Powered</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Bottom Gradient Fade */}
                        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none z-20" />
                    </motion.div>
                </motion.div>
            </section>

            {/* Fullscreen Video Modal */}
            <AnimatePresence>
                {isVideoOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setIsVideoOpen(false)}
                    >
                        {/* Close Button */}
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ delay: 0.1 }}
                            onClick={() => setIsVideoOpen(false)}
                            className="absolute top-6 right-6 z-[10000] w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-colors group"
                            aria-label="Close video"
                        >
                            <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                        </motion.button>

                        {/* Video Container */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-6xl aspect-video"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                                {/* Replace this iframe with your actual video URL */}
                                <iframe
                                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&modestbranding=1"
                                    title="Equator Platform Demo"
                                    className="w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </motion.div>

                        {/* Instruction Text */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ delay: 0.2 }}
                            className="absolute bottom-8 text-white/60 text-sm"
                        >
                            Press ESC or click outside to close
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
