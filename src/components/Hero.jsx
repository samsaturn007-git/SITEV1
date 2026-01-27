import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Zap, TrendingUp, Users } from 'lucide-react';
import logoImage from '../assets/eq_image.jpeg';
import HeroWave from './ui/dynamic-wave-canvas-background';

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
};

const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.12
        }
    }
};

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

    return (
        <section ref={ref} className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden">
            {/* Dynamic Wave Background */}
            <HeroWave />
            
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
            
            {/* Multi-color Glow Effects */}
            <div className="glow-pink top-[-10%] left-[10%] opacity-70" />
            <div className="glow-purple top-[30%] right-[5%] opacity-60" />
            <div className="glow-teal bottom-[10%] left-[30%] opacity-40" />
            
            {/* Content Container - Centered Amplemarket Style */}
            <motion.div
                style={{ y, opacity }}
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="relative z-10 max-w-5xl mx-auto px-6 text-center"
            >
                {/* Announcement Badge */}
                <motion.div
                    variants={fadeUp}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-surface/80 backdrop-blur-sm border border-border shadow-sm mb-8"
                >
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple text-white">
                        <Zap size={12} />
                    </span>
                    <span className="text-sm font-medium text-primary">
                        Now with AI-powered creator matching
                    </span>
                    <ArrowRight size={14} className="text-muted" />
                </motion.div>

                {/* Main Headline - Amplemarket Style */}
                <motion.h1
                    variants={fadeUp}
                    className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight mb-8"
                >
                    <span className="text-primary">The AI platform for</span>
                    <br />
                    <span className="gradient-text">fashion growth</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    variants={fadeUp}
                    className="text-xl md:text-2xl text-secondary leading-relaxed max-w-2xl mx-auto mb-12"
                >
                    Equator automates influencer discovery, outreach, and campaign management. 
                    Your complete AI growth team—always on.
                </motion.p>

                {/* CTA Buttons - Amplemarket Style */}
                <motion.div
                    variants={fadeUp}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
                >
                    <motion.button
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="group px-8 py-4 bg-cta text-white rounded-xl font-medium text-lg shadow-xl hover:shadow-2xl transition-all flex items-center gap-3"
                    >
                        Start free trial
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-4 bg-surface/80 backdrop-blur-sm text-primary rounded-xl font-medium text-lg border border-border hover:border-accent-primary hover:text-accent-primary transition-all flex items-center gap-3"
                    >
                        <Play size={18} className="text-accent-primary" />
                        Watch demo
                    </motion.button>
                </motion.div>

                {/* Trust Indicators - Amplemarket Style */}
                <motion.div
                    variants={fadeUp}
                    className="flex flex-col items-center gap-6"
                >
                    {/* Avatars + Count */}
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {['bg-accent-primary', 'bg-purple', 'bg-teal', 'bg-orange', 'bg-accent-secondary'].map((color, i) => (
                                <div
                                    key={i}
                                    className={`w-10 h-10 rounded-full ${color} border-2 border-surface flex items-center justify-center text-xs font-bold text-white shadow-lg`}
                                >
                                    {String.fromCharCode(65 + i)}
                                </div>
                            ))}
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-semibold text-primary">500+ brands</p>
                            <p className="text-xs text-muted">growing with Equator</p>
                        </div>
                    </div>
                    
                    {/* Stats Row */}
                    <div className="flex flex-wrap justify-center gap-8 text-sm text-secondary">
                        <div className="flex items-center gap-2">
                            <TrendingUp size={16} className="text-teal" />
                            <span>₹12 Cr+ in sales generated</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users size={16} className="text-purple" />
                            <span>10,000+ creators onboarded</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Sparkles size={16} className="text-accent-primary" />
                            <span>340% avg ROI</span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Dashboard Preview - Below Hero Content */}
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-6xl px-6"
            >
                <div className="relative">
                    {/* Main Dashboard Card */}
                    <div className="bg-surface/90 backdrop-blur-xl rounded-t-3xl border border-border border-b-0 shadow-2xl p-6 md:p-8">
                        {/* Dashboard Header */}
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                            <div className="flex items-center gap-3">
                                <img 
                                    src={logoImage} 
                                    alt="Equator" 
                                    className="h-10 w-auto rounded-lg"
                                />
                                <div>
                                    <h3 className="font-semibold text-primary">Equator Dashboard</h3>
                                    <p className="text-xs text-muted">Real-time analytics</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {['bg-accent-primary', 'bg-teal', 'bg-purple'].map((color, i) => (
                                    <div key={i} className={`w-3 h-3 rounded-full ${color}`} />
                                ))}
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: 'Total Sales', value: '₹2.4L', change: '+24%', color: 'text-accent-primary', bg: 'bg-accent-soft' },
                                { label: 'Active Creators', value: '12', change: '+3 new', color: 'text-teal', bg: 'bg-teal-soft' },
                                { label: 'Conversion', value: '24%', change: '+5.2%', color: 'text-purple', bg: 'bg-purple-soft' },
                                { label: 'Avg ROI', value: '340%', change: '+18%', color: 'text-orange', bg: 'bg-orange-soft' }
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 + idx * 0.1 }}
                                    className={`${stat.bg} rounded-xl p-4`}
                                >
                                    <p className="text-xs text-secondary mb-1">{stat.label}</p>
                                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                                    <p className={`text-xs ${stat.color} mt-1`}>{stat.change}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Gradient fade at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
                </div>
            </motion.div>
        </section>
    );
}
