import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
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
    const dashboardRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

    // Dashboard image scroll-triggered animation — peeks from bottom, reveals fully on scroll
    const dashboardY = useTransform(scrollYProgress, [0, 0.3], [60, -20]);
    const dashboardScale = useTransform(scrollYProgress, [0, 0.3], [0.94, 1]);
    const dashboardRotateX = useTransform(scrollYProgress, [0, 0.3], [10, 0]);

    const smoothDashboardY = useSpring(dashboardY, { stiffness: 60, damping: 30 });
    const smoothDashboardScale = useSpring(dashboardScale, { stiffness: 60, damping: 30 });
    const smoothDashboardRotateX = useSpring(dashboardRotateX, { stiffness: 60, damping: 30 });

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
                            href={`${import.meta.env.VITE_APP_URL || 'http://localhost:3000'}/signup`}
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
                                dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
                    className="absolute top-[85vh] left-1/2 -translate-x-1/2 w-full max-w-6xl px-4 sm:px-6 z-20"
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

                        {/* Browser chrome bar */}
                        <div className="relative bg-surface/80 backdrop-blur-sm rounded-t-2xl border-b border-border/30 px-4 py-2.5 flex items-center gap-3">
                            {/* Traffic lights */}
                            <div className="flex items-center gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                                <div className="w-3 h-3 rounded-full bg-green-400/80" />
                            </div>
                            {/* Fake URL bar */}
                            <div className="flex-1 mx-4 bg-background/60 border border-border/40 rounded-md px-3 py-1 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-accent-primary/60" />
                                <span className="text-xs text-secondary/60 font-mono">app.equator.ai/dashboard</span>
                            </div>
                        </div>

                        {/* Dashboard image area */}
                        <div className="relative aspect-[16/9] bg-gradient-to-br from-surface via-surface/95 to-purple/5 rounded-b-2xl overflow-hidden">
                            {/*
                                TODO: Replace this placeholder with your actual dashboard screenshot.
                                Drop your image into /public/dashboard.png and update the src below:
                                <img src="/dashboard.png" alt="Equator Dashboard" className="w-full h-full object-cover object-top" />
                            */}

                            {/* Placeholder grid — mimics a real dashboard layout */}
                            <div className="absolute inset-0 p-5 flex flex-col gap-3">
                                {/* Top nav row */}
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-2">
                                        <div className="h-6 w-20 rounded-lg bg-accent-primary/20 animate-pulse" />
                                        <div className="h-6 w-16 rounded-lg bg-border/40" />
                                        <div className="h-6 w-16 rounded-lg bg-border/40" />
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="h-6 w-28 rounded-lg bg-border/40" />
                                        <div className="w-6 h-6 rounded-full bg-accent-primary/30" />
                                    </div>
                                </div>

                                {/* Stat cards row */}
                                <div className="grid grid-cols-4 gap-3 mt-1">
                                    {[
                                        { label: 'Creators Found', val: '2,847', color: 'from-accent-primary/20 to-accent-primary/5' },
                                        { label: 'Campaigns Active', val: '12', color: 'from-purple/20 to-purple/5' },
                                        { label: 'Avg. Engagement', val: '4.7%', color: 'from-accent-secondary/20 to-accent-secondary/5' },
                                        { label: 'Cost Saved', val: '$18.4k', color: 'from-green-400/20 to-green-400/5' },
                                    ].map((card, i) => (
                                        <div key={i} className={`rounded-xl bg-gradient-to-br ${card.color} border border-border/30 p-3 flex flex-col gap-1.5`}>
                                            <div className="text-[10px] text-secondary/60 font-medium uppercase tracking-wide">{card.label}</div>
                                            <div className="text-lg font-bold text-primary/80">{card.val}</div>
                                            <div className="h-1 rounded-full bg-border/30 overflow-hidden">
                                                <div className="h-full bg-accent-primary/40 rounded-full" style={{ width: `${40 + i * 15}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Main content area */}
                                <div className="flex gap-3 flex-1 min-h-0">
                                    {/* Left: Creator list */}
                                    <div className="flex-1 rounded-xl border border-border/30 bg-background/40 p-3 flex flex-col gap-2 overflow-hidden">
                                        <div className="text-xs font-semibold text-secondary/70 mb-1">Top Creators</div>
                                        {[65, 82, 48, 91, 73].map((w, i) => (
                                            <div key={i} className="flex items-center gap-2.5">
                                                <div className="w-6 h-6 rounded-full flex-shrink-0"
                                                    style={{ background: `hsl(${200 + i * 40}, 70%, 60%)` }} />
                                                <div className="flex-1 flex flex-col gap-0.5">
                                                    <div className="h-2 rounded-full bg-border/50" style={{ width: `${w}%` }} />
                                                    <div className="h-1.5 rounded-full bg-border/25" style={{ width: `${w * 0.6}%` }} />
                                                </div>
                                                <div className="text-[10px] text-accent-primary/70 font-mono">{(3.2 + i * 0.4).toFixed(1)}%</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Right: Chart */}
                                    <div className="w-2/5 rounded-xl border border-border/30 bg-background/40 p-3">
                                        <div className="text-xs font-semibold text-secondary/70 mb-2">Campaign Reach</div>
                                        <div className="flex items-end justify-around h-24 gap-1">
                                            {[40, 65, 45, 80, 60, 90, 70].map((h, i) => (
                                                <div key={i} className="flex-1 rounded-t-sm"
                                                    style={{
                                                        height: `${h}%`,
                                                        background: `linear-gradient(to top, hsl(${260 + i * 8}, 80%, 65%), hsl(${280 + i * 8}, 80%, 75%))`,
                                                        opacity: 0.7 + i * 0.04
                                                    }} />
                                            ))}
                                        </div>
                                        <div className="flex justify-between mt-1">
                                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                                                <span key={i} className="text-[9px] text-secondary/40 flex-1 text-center">{d}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Ambient glows */}
                            <div className="absolute w-80 h-80 -top-40 -left-40 bg-accent-primary/10 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute w-80 h-80 -bottom-40 -right-40 bg-purple/10 rounded-full blur-3xl pointer-events-none" />
                        </div>

                        {/* Floating stat badges */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 }}
                            className="absolute -left-4 top-1/3 hidden lg:block z-30"
                        >
                            <div className="bg-surface/95 backdrop-blur-sm rounded-xl p-3 shadow-xl border border-border/50">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                    <span className="text-xs font-medium text-primary">12 Live Campaigns</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2 }}
                            className="absolute -right-4 top-2/5 hidden lg:block z-30"
                        >
                            <div className="bg-surface/95 backdrop-blur-sm rounded-xl p-3 shadow-xl border border-border/50">
                                <div className="flex items-center gap-2">
                                    <Sparkles size={14} className="text-accent-primary" />
                                    <span className="text-xs font-medium text-primary">AI Matching Active</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Bottom fade — blends into the next section */}
                        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none z-20 rounded-b-2xl" />
                    </motion.div>
                </motion.div>
            </section>
        </>
    );
}
