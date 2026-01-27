import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Zap, TrendingUp, Users } from 'lucide-react';
import HeroWave from './ui/dynamic-wave-canvas-background';

const fadeUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 }
};

const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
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
    const [shouldPlayVideo, setShouldPlayVideo] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
    
    // Video card scroll-triggered animation - Amplemarket style
    // Starts from below with smaller scale, pops up smoothly as user scrolls
    const videoCardY = useTransform(scrollYProgress, [0, 0.08, 0.15], [120, 40, 0]);
    const videoCardOpacity = useTransform(scrollYProgress, [0, 0.05, 0.12], [0, 0.5, 1]);
    const videoCardScale = useTransform(scrollYProgress, [0, 0.08, 0.15], [0.85, 0.95, 1]);
    const videoCardRotateX = useTransform(scrollYProgress, [0, 0.15], [8, 0]);
    
    // Spring smoothing for video card transforms
    const smoothVideoY = useSpring(videoCardY, { stiffness: 100, damping: 30 });
    const smoothVideoScale = useSpring(videoCardScale, { stiffness: 100, damping: 30 });
    const smoothVideoRotateX = useSpring(videoCardRotateX, { stiffness: 100, damping: 30 });
    
    // Mouse parallax effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            mouseX.set((clientX - innerWidth / 2) / 30);
            mouseY.set((clientY - innerHeight / 2) / 30);
            setMousePosition({ x: clientX, y: clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Trigger video autoplay when scroll reaches video card
    useEffect(() => {
        const unsubscribe = scrollYProgress.on("change", (latest) => {
            if (latest > 0.1 && !shouldPlayVideo) {
                setShouldPlayVideo(true);
            }
        });
        return () => unsubscribe();
    }, [scrollYProgress, shouldPlayVideo]);

    return (
        <>
            <section ref={ref} className="relative min-h-[150vh] flex items-start pt-32 overflow-hidden">
                {/* Dynamic Wave Background */}
                <HeroWave />
                
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
                
                {/* Mouse Follower Gradient */}
                <motion.div
                    className="mouse-gradient hidden md:block"
                    style={{
                        left: mousePosition.x,
                        top: mousePosition.y,
                    }}
                />
                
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
                    className="glow-teal bottom-[30%] left-[30%] opacity-40"
                    style={{ x: smoothMouseX, y: smoothMouseY }}
                />
                
                {/* Content Container */}
                <motion.div
                    style={{ y, opacity, scale }}
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-8"
                >
                    {/* Announcement Badge */}
                    <motion.div
                        variants={fadeUp}
                        className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-surface/90 backdrop-blur-md border border-border/50 shadow-lg shadow-accent-primary/5 mb-10"
                    >
                        <motion.span 
                            className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-accent-primary to-purple text-white"
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Zap size={12} />
                        </motion.span>
                        <span className="text-sm font-medium text-primary font-heading">
                            AI-powered creator matching is here
                        </span>
                        <ArrowRight size={14} className="text-accent-primary" />
                    </motion.div>

                    {/* Main Headline - Enhanced Typography */}
                    <motion.h1
                        variants={fadeUp}
                        className="hero-title text-5xl md:text-6xl lg:text-8xl font-bold mb-8"
                    >
                        <span className="text-primary block mb-2">
                            <AnimatedText text="The AI platform" delay={0.3} />
                        </span>
                        <span className="block">
                            <span className="text-primary">for </span>
                            <span className="hero-title-accent gradient-text-animated">
                                fashion growth
                            </span>
                        </span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        variants={fadeUp}
                        className="text-xl md:text-2xl text-secondary leading-relaxed max-w-2xl mx-auto mb-12 font-heading font-light"
                    >
                        Equator automates influencer discovery, outreach, and campaign management. 
                        <span className="text-primary font-medium"> Your complete AI growth team</span>—always on.
                    </motion.p>

                    {/* CTA Buttons - Enhanced */}
                    <motion.div
                        variants={fadeUp}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.98 }}
                            className="group relative px-10 py-5 bg-cta text-white rounded-2xl font-semibold text-lg shadow-2xl shadow-cta/30 hover:shadow-3xl transition-all flex items-center gap-3 overflow-hidden"
                        >
                            <span className="relative z-10">Start free trial</span>
                            <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1.5 transition-transform" />
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-accent-primary to-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            className="group px-10 py-5 bg-surface/90 backdrop-blur-md text-primary rounded-2xl font-semibold text-lg border border-border hover:border-accent-primary/50 hover:shadow-lg hover:shadow-accent-primary/10 transition-all flex items-center gap-3"
                        >
                            <div className="relative">
                                <Play size={20} className="text-accent-primary fill-accent-primary/20" />
                                <motion.div
                                    className="absolute inset-0 rounded-full bg-accent-primary/20"
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </div>
                            Watch demo
                        </motion.button>
                    </motion.div>

                    {/* Trust Indicators - Enhanced */}
                    <motion.div
                        variants={fadeUp}
                        className="flex flex-col items-center gap-8"
                    >
                        {/* Avatars + Count */}
                        <div className="flex items-center gap-5">
                            <div className="flex -space-x-3">
                                {['bg-gradient-to-br from-accent-primary to-pink-400', 'bg-gradient-to-br from-purple to-violet-400', 'bg-gradient-to-br from-teal to-cyan-400', 'bg-gradient-to-br from-orange to-amber-400', 'bg-gradient-to-br from-accent-secondary to-rose-400'].map((gradient, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scale: 0, x: -20 }}
                                        animate={{ opacity: 1, scale: 1, x: 0 }}
                                        transition={{ delay: 0.8 + i * 0.1, type: "spring", stiffness: 200 }}
                                        className={`w-11 h-11 rounded-full ${gradient} border-3 border-surface flex items-center justify-center text-xs font-bold text-white shadow-lg`}
                                    >
                                        {String.fromCharCode(65 + i)}
                                    </motion.div>
                                ))}
                            </div>
                            <div className="text-left">
                                <p className="text-base font-bold text-primary font-heading">500+ brands</p>
                                <p className="text-sm text-muted">growing with Equator</p>
                            </div>
                        </div>
                        
                        {/* Stats Row */}
                        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                            {[
                                { icon: TrendingUp, color: 'text-teal', label: '₹12 Cr+ in sales generated' },
                                { icon: Users, color: 'text-purple', label: '10,000+ creators onboarded' },
                                { icon: Sparkles, color: 'text-accent-primary', label: '340% avg ROI' }
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.2 + idx * 0.15 }}
                                    className="flex items-center gap-2.5 text-sm text-secondary"
                                >
                                    <stat.icon size={18} className={stat.color} />
                                    <span className="font-medium">{stat.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Scroll-Triggered Video Preview Card - Amplemarket Style Auto-Popup */}
                <motion.div
                    ref={videoCardRef}
                    style={{ 
                        y: smoothVideoY, 
                        opacity: videoCardOpacity,
                        scale: smoothVideoScale,
                        rotateX: smoothVideoRotateX,
                        perspective: 1000
                    }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6 z-20"
                >
                    <motion.div
                        className="relative video-card video-card-glow group"
                        whileHover={{ scale: 1.02, y: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                                {/* YouTube Video Embed - Autoplays on scroll */}
                                <div className="relative aspect-video bg-black rounded-3xl overflow-hidden border border-border/30 shadow-2xl">
                                    {shouldPlayVideo ? (
                                        <iframe
                                            className="absolute inset-0 w-full h-full"
                                            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1&playlist=dQw4w9WgXcQ&controls=1&modestbranding=1&rel=0"
                                            title="Equator Demo Video"
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                    ) : (
                                        /* Video Placeholder before scroll triggers autoplay */
                                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface via-surface/95 to-purple/10">
                                            <div className="text-center">
                                                <motion.div
                                                    animate={{ scale: [1, 1.1, 1] }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                    className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto mb-4"
                                                >
                                                    <Play size={32} className="text-accent-primary ml-1" />
                                                </motion.div>
                                                <p className="text-secondary text-sm">Scroll to play</p>
                                            </div>
                                            {/* Animated Background */}
                                            <motion.div
                                                className="absolute w-96 h-96 -top-48 -left-48 bg-accent-primary/20 rounded-full blur-3xl"
                                                animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
                                                transition={{ duration: 6, repeat: Infinity }}
                                            />
                                            <motion.div
                                                className="absolute w-96 h-96 -bottom-48 -right-48 bg-purple/20 rounded-full blur-3xl"
                                                animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
                                                transition={{ duration: 8, repeat: Infinity }}
                                            />
                                        </div>
                                    )}
                                </div>
                                
                                {/* Floating Labels */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1 }}
                                    className="absolute -left-4 top-1/4 hidden lg:block z-30"
                                >
                                    <div className="bg-surface/95 backdrop-blur-xl rounded-xl p-3 shadow-xl border border-border/50">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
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
                                    <div className="bg-surface/95 backdrop-blur-xl rounded-xl p-3 shadow-xl border border-border/50">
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
        </>
    );
}
