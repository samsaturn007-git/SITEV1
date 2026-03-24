import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';
import HeroWave from './ui/dynamic-wave-canvas-background';
import eqDemoVideo from '../assets/EQDEMO.mp4';
import { getAppLoginUrl } from '../lib/app-url';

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
    const dashboardRef = useRef(null);
    const videoRef = useRef(null);
    const videoContainerRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [progress, setProgress] = useState(0);
    const [showControls, setShowControls] = useState(true);
    const controlsTimeoutRef = useRef(null);
    const appLoginUrl = getAppLoginUrl();

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

    // Dashboard image scroll-triggered animation — peeks from bottom, reveals fully on scroll
    const dashboardY = useTransform(scrollYProgress, [0, 0.3], [60, -20]);
    const dashboardScale = useTransform(scrollYProgress, [0, 0.3], [0.94, 1]);
    const dashboardRotateX = useTransform(scrollYProgress, [0, 0.3], [10, 0]);

    const smoothDashboardY = useSpring(dashboardY, { stiffness: 40, damping: 40, mass: 1.2 });
    const smoothDashboardScale = useSpring(dashboardScale, { stiffness: 40, damping: 40, mass: 1.2 });
    const smoothDashboardRotateX = useSpring(dashboardRotateX, { stiffness: 40, damping: 40, mass: 1.2 });

    // Mouse parallax effect — throttled for performance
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

    // Auto play/pause video based on viewport visibility
    useEffect(() => {
        const video = videoRef.current;
        const container = videoContainerRef.current;
        if (!video || !container) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Try unmuted first, fall back to muted if browser blocks it
                    video.muted = false;
                    video.play()
                        .then(() => {
                            setIsPlaying(true);
                            setIsMuted(false);
                        })
                        .catch(() => {
                            // Browser blocked unmuted autoplay — retry muted
                            video.muted = true;
                            setIsMuted(true);
                            video.play().then(() => setIsPlaying(true)).catch(() => {});
                        });
                } else {
                    video.pause();
                    setIsPlaying(false);
                }
            },
            { threshold: 0.3 }
        );

        observer.observe(container);
        return () => observer.disconnect();
    }, []);

    // Update progress bar
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const handleTimeUpdate = () => {
            setProgress((video.currentTime / video.duration) * 100 || 0);
        };
        video.addEventListener('timeupdate', handleTimeUpdate);
        return () => video.removeEventListener('timeupdate', handleTimeUpdate);
    }, []);

    const togglePlay = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
            video.play().then(() => setIsPlaying(true)).catch(() => {});
        } else {
            video.pause();
            setIsPlaying(false);
        }
    }, []);

    const toggleMute = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;
        video.muted = !video.muted;
        setIsMuted(video.muted);
    }, []);

    const handleSeek = useCallback((e) => {
        const video = videoRef.current;
        if (!video) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const pct = (e.clientX - rect.left) / rect.width;
        video.currentTime = pct * video.duration;
    }, []);

    const toggleFullscreen = useCallback(() => {
        const container = videoContainerRef.current;
        if (!container) return;
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            container.requestFullscreen();
        }
    }, []);

    const handleMouseEnterVideo = () => {
        setShowControls(true);
        clearTimeout(controlsTimeoutRef.current);
    };

    const handleMouseLeaveVideo = () => {
        controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 2000);
    };

    return (
        <>
            <section id="hero" ref={ref} className="relative min-h-[170vh] flex items-start pt-32 overflow-visible aurora-mesh">
                {/* Dynamic Wave Background - Layer 1 (Primary) */}
                <div className="absolute inset-0" style={{ willChange: 'transform' }}>
                    <HeroWave />
                </div>

                {/* Dynamic Wave Background - Layer 2 (Overlapping - Optimized) */}
                <div className="absolute inset-0 opacity-40" style={{ willChange: 'transform' }}>
                    <HeroWave lowPerformance={true} />
                </div>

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
                    className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-4 pb-16 md:pb-24"
                >
                    {/* Badge - AI Automation */}
                    <motion.div
                        variants={fadeUp}
                        className="flex justify-center mb-6 md:mb-8"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            whileHover={{ scale: 1.05 }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-accent-primary/10 via-purple/10 to-accent-secondary/10 border border-accent-primary/20 backdrop-blur-sm"
                        >
                            <span className="text-sm font-semibold bg-gradient-to-r from-accent-primary via-purple to-accent-secondary bg-clip-text text-transparent">
                                The Creator Marketing Engine
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Main Headline - Clean Typography */}
                    <motion.h1
                        variants={fadeUp}
                        className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-6 md:mb-8 px-2"
                    >
                        <span className="text-primary block mb-1 md:mb-2">
                            Creators sell.
                        </span>
                        <span className="block">
                            <span className="text-primary">AI </span>
                            <span className="hero-title-accent gradient-text-animated">
                                runs everything else.
                            </span>
                        </span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        variants={fadeUp}
                        className="text-xl md:text-2xl lg:text-3xl text-secondary leading-relaxed max-w-3xl mx-auto mb-8 md:mb-12 font-heading font-light px-4"
                    >
                        AI matches your brand with creators who convert, handles every customer DM, and tracks every rupee back to the creator who earned it.
                    </motion.p>

                    {/* CTA Buttons - Enhanced */}
                    <motion.div
                        variants={fadeUp}
                        className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-10 md:mb-16 px-4 w-full sm:w-auto"
                    >
                        <motion.a
                            href={appLoginUrl}
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.98 }}
                            className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-full font-semibold text-base sm:text-lg flex items-center justify-center gap-3 btn-galactic"
                        >
                            <span className="relative z-10">Get Started Now</span>
                            <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1.5 transition-transform" />
                        </motion.a>
                        <motion.a
                            href="#dashboard-preview"
                            onClick={(e) => {
                                e.preventDefault();
                                const video = videoRef.current;
                                const container = videoContainerRef.current;
                                if (video && container) {
                                    container.requestFullscreen().then(() => {
                                        video.muted = false;
                                        video.play().then(() => {
                                            setIsPlaying(true);
                                            setIsMuted(false);
                                        }).catch(() => {});
                                    }).catch(() => {
                                        // Fallback: scroll to video if fullscreen fails
                                        dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                    });
                                }
                            }}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            className="group w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-surface/90 backdrop-blur-md text-primary rounded-full font-semibold text-base sm:text-lg border border-border hover:border-accent-primary/50 hover:shadow-lg hover:shadow-accent-primary/10 transition-all flex items-center justify-center gap-3 cursor-pointer"
                        >
                            <div className="relative">
                                <Play size={20} className="text-accent-primary fill-accent-primary/20" />
                                <motion.div
                                    className="absolute inset-0 rounded-full bg-accent-primary/20"
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </div>
                            See the Platform
                        </motion.a>
                    </motion.div>

                </motion.div>

                {/* Dashboard Image — Peeks from Bottom, Reveals on Scroll */}
                <motion.div
                    ref={dashboardRef}
                    id="dashboard-preview"
                    style={{
                        y: smoothDashboardY,
                        scale: smoothDashboardScale,
                        rotateX: smoothDashboardRotateX,
                        perspective: 1200,
                        transformOrigin: 'center top',
                    }}
                    className="absolute top-[85vh] left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 sm:px-6 z-20"
                >
                    {/* Outer glow frame */}
                    <motion.div
                        className="relative liquid-glass liquid-glass-glow-pink liquid-glass-chromatic p-2 card-shine"
                        whileHover={{ scale: 1.005 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        {/* Top edge glow — enhances peeking illusion */}
                        <div className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent-primary/60 to-transparent pointer-events-none z-30" />
                        <div className="absolute -top-2 left-0 right-0 h-8 bg-gradient-to-b from-accent-primary/20 to-transparent rounded-t-3xl blur-md pointer-events-none z-30" />

                        {/* Video Player */}
                        <div
                            ref={videoContainerRef}
                            className="relative aspect-[16/9] bg-black rounded-2xl overflow-hidden group"
                            onMouseEnter={handleMouseEnterVideo}
                            onMouseLeave={handleMouseLeaveVideo}
                        >
                            <video
                                ref={videoRef}
                                src={eqDemoVideo}
                                loop
                                playsInline
                                preload="metadata"
                                className="w-full h-full object-cover"
                                onClick={togglePlay}
                            />

                            {/* Play/Pause overlay on click */}
                            <motion.div
                                initial={false}
                                animate={{ opacity: isPlaying ? 0 : 1 }}
                                transition={{ duration: 0.4, ease: 'easeInOut' }}
                                className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/30"
                                onClick={togglePlay}
                                style={{ pointerEvents: isPlaying ? 'none' : 'auto' }}
                            >
                                <motion.div
                                    className="play-button"
                                    initial={false}
                                    animate={{ scale: isPlaying ? 0.8 : 1 }}
                                    transition={{ duration: 0.3, ease: 'easeOut' }}
                                >
                                    <Play size={32} className="ml-1" />
                                    <div className="play-button-ring" />
                                </motion.div>
                            </motion.div>

                            {/* Custom Controls Bar */}
                            <motion.div
                                initial={false}
                                animate={{ opacity: showControls || !isPlaying ? 1 : 0 }}
                                transition={{ duration: 0.5, ease: 'easeInOut' }}
                                className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/80 to-transparent"
                            >
                                {/* Progress Bar */}
                                <div
                                    className="w-full h-1 bg-white/20 rounded-full cursor-pointer mb-3 group/progress"
                                    onClick={handleSeek}
                                >
                                    <div
                                        className="h-full bg-accent-primary rounded-full relative transition-all"
                                        style={{ width: `${progress}%` }}
                                    >
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity" />
                                    </div>
                                </div>

                                {/* Control Buttons */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={togglePlay}
                                            className="text-white hover:text-accent-primary transition-colors"
                                        >
                                            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                                        </button>
                                        <button
                                            onClick={toggleMute}
                                            className="text-white hover:text-accent-primary transition-colors"
                                        >
                                            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                        </button>
                                    </div>
                                    <button
                                        onClick={toggleFullscreen}
                                        className="text-white hover:text-accent-primary transition-colors"
                                    >
                                        <Maximize size={18} />
                                    </button>
                                </div>
                            </motion.div>

                            {/* Ambient glows */}
                            <div className="absolute w-80 h-80 -top-40 -left-40 bg-accent-primary/10 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute w-80 h-80 -bottom-40 -right-40 bg-purple/10 rounded-full blur-3xl pointer-events-none" />
                        </div>

                        {/* Bottom fade — blends into the next section */}
                        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none z-20 rounded-b-2xl" />
                    </motion.div>
                </motion.div>
            </section>
        </>
    );
}
