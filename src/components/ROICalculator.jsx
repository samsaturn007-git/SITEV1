import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { getAppLoginUrl } from '../lib/app-url';

// Animated counter hook
function useAnimatedCounter(value, duration = 500) {
    const [displayValue, setDisplayValue] = useState(0);
    const prevValueRef = useRef(0);

    useEffect(() => {
        const startValue = prevValueRef.current;
        const endValue = value;
        const startTime = Date.now();

        const animate = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            const easeOutQuad = 1 - Math.pow(1 - progress, 3);
            const current = startValue + (endValue - startValue) * easeOutQuad;

            setDisplayValue(Math.round(current));

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                prevValueRef.current = endValue;
            }
        };

        requestAnimationFrame(animate);
    }, [value, duration]);

    return displayValue;
}

export default function ROICalculator() {
    const [monthlyRevenue, setMonthlyRevenue] = useState(500000);
    const [isDragging, setIsDragging] = useState(false);
    const appLoginUrl = getAppLoginUrl();

    const calculations = useMemo(() => {
        const projectedSalesLift = 0.32;
        const revenueIncrease = monthlyRevenue * projectedSalesLift;
        const annualIncrease = revenueIncrease * 12;
        const dailyIncrease = revenueIncrease / 30;
        const agencyCost = monthlyRevenue * 0.25 * 12;
        const equatorCost = 60000;
        const savings = agencyCost - equatorCost;
        const timeSavings = 40 * 1000 * 12;

        return {
            revenueIncrease: Math.round(revenueIncrease),
            annualIncrease: Math.round(annualIncrease),
            dailyIncrease: Math.round(dailyIncrease),
            agencySavings: Math.round(savings),
            totalValue: Math.round(annualIncrease + savings + timeSavings),
            roi: Math.round((annualIncrease + savings + timeSavings) / equatorCost * 100)
        };
    }, [monthlyRevenue]);

    const animatedMonthly = useAnimatedCounter(calculations.revenueIncrease, 600);
    const animatedAnnual = useAnimatedCounter(calculations.annualIncrease, 700);
    const animatedROI = useAnimatedCounter(calculations.roi, 800);

    // Tick marks for slider
    const tickMarks = [100000, 1000000, 2500000, 4000000, 5000000];

    const formatCurrency = (value) => {
        if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
        if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
        if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
        return `₹${value}`;
    };

    const formatNumber = (value) => {
        return value.toLocaleString('en-IN');
    };

    return (
        <section className="py-20 md:py-28 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                    className="mb-12 md:mb-16"
                >
                    <div className="inline-block mb-4">
                        <div className="flex items-center gap-2 text-sm font-mono text-accent-primary">
                            <div className="w-8 h-px bg-accent-primary" />
                            <span className="tracking-wider">GROWTH CALCULATOR</span>
                        </div>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary mb-4 tracking-tight leading-[1.1]">
                        See how much more<br />
                        <span className="italic font-serif text-accent-primary">you could be earning</span>
                    </h2>
                </motion.div>

                {/* Main Container - Asymmetric Layout */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                    transition={{ delay: 0.1 }}
                    className="relative"
                >
                    {/* Background Accent */}
                    <div className="absolute -inset-4 bg-accent-primary/5 blur-3xl rounded-full" />

                    <div className="relative bg-surface border border-border/50 overflow-hidden" style={{ borderRadius: '2rem' }}>
                        {/* Top accent line */}
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent" />

                        <div className="grid lg:grid-cols-12 gap-0">
                            {/* Left Section - Input */}
                            <div className="lg:col-span-5 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-border/30">
                                <div className="space-y-10">
                                    {/* Label */}
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-muted font-mono mb-4">
                                            What you earn per month
                                        </p>
                                        <motion.div
                                            key={monthlyRevenue}
                                            initial={{ scale: 0.95 }}
                                            animate={{ scale: 1 }}
                                            className="text-5xl md:text-6xl font-bold text-primary tracking-tighter"
                                        >
                                            {formatCurrency(monthlyRevenue)}
                                        </motion.div>
                                        <p className="text-sm text-muted mt-2">
                                            Drag the slider to adjust
                                        </p>
                                    </div>

                                    {/* Interactive Slider */}
                                    <div className="space-y-8">
                                        <div className="relative py-10">
                                            {/* Tick marks */}
                                            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2">
                                                {tickMarks.map((tick) => {
                                                    const isActive = monthlyRevenue >= tick;
                                                    return (
                                                        <motion.div
                                                            key={tick}
                                                            className={`w-0.5 h-3 rounded-full transition-all duration-300 ${
                                                                isActive ? 'bg-accent-primary' : 'bg-border'
                                                            }`}
                                                            animate={{
                                                                height: isActive ? (isDragging ? 16 : 12) : 12,
                                                                opacity: isActive ? 1 : 0.3
                                                            }}
                                                        />
                                                    );
                                                })}
                                            </div>

                                            {/* Track background */}
                                            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1 bg-border/50 rounded-full" />

                                            {/* Active track with gradient */}
                                            <motion.div
                                                className="absolute top-1/2 -translate-y-1/2 left-0 h-1 rounded-full bg-gradient-to-r from-accent-primary via-accent-primary to-purple"
                                                style={{ width: `${((monthlyRevenue - 100000) / (5000000 - 100000)) * 100}%` }}
                                                animate={{
                                                    height: isDragging ? 6 : 4,
                                                }}
                                                transition={{ duration: 0.2 }}
                                            />

                                            {/* Slider Input */}
                                            <input
                                                type="range"
                                                min="100000"
                                                max="5000000"
                                                step="50000"
                                                value={monthlyRevenue}
                                                onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                                                onMouseDown={() => setIsDragging(true)}
                                                onMouseUp={() => setIsDragging(false)}
                                                onTouchStart={() => setIsDragging(true)}
                                                onTouchEnd={() => setIsDragging(false)}
                                                className="relative w-full h-12 bg-transparent appearance-none cursor-grab active:cursor-grabbing z-10"
                                                style={{
                                                    WebkitAppearance: 'none',
                                                }}
                                                aria-label="Monthly revenue slider"
                                            />

                                            {/* Floating value tooltip */}
                                            <AnimatePresence>
                                                {isDragging && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: 10 }}
                                                        className="absolute -top-16 bg-accent-primary text-white px-4 py-2 rounded-lg font-bold text-sm shadow-xl"
                                                        style={{
                                                            left: `${((monthlyRevenue - 100000) / (5000000 - 100000)) * 100}%`,
                                                            transform: 'translateX(-50%)'
                                                        }}
                                                    >
                                                        {formatCurrency(monthlyRevenue)}
                                                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent-primary rotate-45" />
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        {/* Range Labels */}
                                        <div className="flex items-center justify-between text-xs font-mono text-muted px-1">
                                            <div className="text-center">
                                                <div className="font-semibold">₹1L</div>
                                                <div className="text-[10px] mt-0.5 opacity-60">Starting</div>
                                            </div>
                                            <div className="text-center">
                                                <div className="font-semibold">₹25L</div>
                                                <div className="text-[10px] mt-0.5 opacity-60">Growing</div>
                                            </div>
                                            <div className="text-center">
                                                <div className="font-semibold">₹50L</div>
                                                <div className="text-[10px] mt-0.5 opacity-60">Scaling</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Stats Preview */}
                                    <div className="pt-8 border-t border-border/30 space-y-5">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <span className="text-xs text-muted uppercase tracking-wider">Missing out daily</span>
                                                <p className="text-[10px] text-muted/60 mt-0.5">Without influencer marketing</p>
                                            </div>
                                            <motion.span
                                                key={calculations.dailyIncrease}
                                                initial={{ scale: 0.9 }}
                                                animate={{ scale: 1 }}
                                                className="text-xl font-bold text-orange"
                                            >
                                                {formatCurrency(calculations.dailyIncrease)}
                                            </motion.span>
                                        </div>
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <span className="text-xs text-muted uppercase tracking-wider">Save annually</span>
                                                <p className="text-[10px] text-muted/60 mt-0.5">vs. hiring an agency</p>
                                            </div>
                                            <motion.span
                                                key={calculations.agencySavings}
                                                initial={{ scale: 0.9 }}
                                                animate={{ scale: 1 }}
                                                className="text-xl font-bold text-green"
                                            >
                                                {formatCurrency(calculations.agencySavings)}
                                            </motion.span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Section - Results */}
                            <div className="lg:col-span-7 p-8 md:p-12 bg-gradient-to-br from-accent-primary/5 via-transparent to-transparent relative">
                                {/* Decorative element */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary/10 rounded-full blur-3xl -z-10" />

                                <div className="space-y-10">
                                    {/* Main Metric */}
                                    <div>
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="flex items-center gap-2 px-3 py-1 bg-accent-primary/10 border border-accent-primary/20 rounded-full">
                                                <div className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
                                                <span className="text-xs font-mono text-accent-primary">+32% GROWTH</span>
                                            </div>
                                        </div>

                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={animatedMonthly}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                            >
                                                <div className="mb-2">
                                                    <div className="text-7xl md:text-8xl font-bold text-primary tracking-tighter leading-none">
                                                        +{formatCurrency(animatedMonthly)}
                                                    </div>
                                                    <div className="text-xl text-muted mt-1 font-light">/month</div>
                                                </div>
                                                <p className="text-sm text-secondary max-w-md">
                                                    Extra revenue you could earn each month with influencer partnerships
                                                </p>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>

                                    {/* Secondary Metrics */}
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <p className="text-xs uppercase tracking-widest text-muted font-mono">
                                                In 12 months
                                            </p>
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={animatedAnnual}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    className="text-3xl font-bold text-primary tracking-tight"
                                                >
                                                    {formatCurrency(animatedAnnual)}
                                                </motion.div>
                                            </AnimatePresence>
                                            <p className="text-xs text-muted/60">Total potential earnings</p>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-xs uppercase tracking-widest text-muted font-mono">
                                                Return on spend
                                            </p>
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={animatedROI}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    className="text-3xl font-bold tracking-tight"
                                                >
                                                    <span className="bg-gradient-to-r from-accent-primary to-purple bg-clip-text text-transparent">
                                                        {formatNumber(animatedROI)}%
                                                    </span>
                                                </motion.div>
                                            </AnimatePresence>
                                            <p className="text-xs text-muted/60">For every ₹1 invested</p>
                                        </div>
                                    </div>

                                    {/* CTA */}
                                    <div className="pt-6">
                                        <motion.a
                                            href={appLoginUrl}
                                            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent-primary text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-accent-primary/20"
                                            style={{ borderRadius: '0.75rem' }}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <span className="relative z-10">Start growing my business</span>
                                            <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                            <div className="absolute inset-0 bg-gradient-to-r from-accent-dark to-accent-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </motion.a>

                                        <p className="mt-4 text-xs text-muted flex items-center gap-2">
                                            <TrendingUp className="w-3.5 h-3.5" />
                                            Join 200+ brands • Try free for 30 days • Setup in 2-3 days
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Custom slider styling */}
            <style jsx>{`
                input[type="range"]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 1.75rem;
                    height: 1.75rem;
                    border-radius: 50%;
                    background: linear-gradient(135deg, var(--color-accent-primary), var(--color-purple));
                    cursor: grab;
                    border: 4px solid var(--color-surface);
                    box-shadow:
                        0 0 0 1px var(--color-accent-primary),
                        0 4px 16px rgba(255, 20, 147, 0.4),
                        0 8px 24px rgba(124, 58, 237, 0.2);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                }

                input[type="range"]::-webkit-slider-thumb:hover {
                    transform: scale(1.15);
                    box-shadow:
                        0 0 0 2px var(--color-accent-primary),
                        0 6px 24px rgba(255, 20, 147, 0.6),
                        0 12px 36px rgba(124, 58, 237, 0.3);
                }

                input[type="range"]:active::-webkit-slider-thumb {
                    cursor: grabbing;
                    transform: scale(1.25);
                    box-shadow:
                        0 0 0 3px var(--color-accent-primary),
                        0 8px 32px rgba(255, 20, 147, 0.7),
                        0 16px 48px rgba(124, 58, 237, 0.4);
                }

                input[type="range"]::-moz-range-thumb {
                    width: 1.75rem;
                    height: 1.75rem;
                    border-radius: 50%;
                    background: linear-gradient(135deg, var(--color-accent-primary), var(--color-purple));
                    cursor: grab;
                    border: 4px solid var(--color-surface);
                    box-shadow:
                        0 0 0 1px var(--color-accent-primary),
                        0 4px 16px rgba(255, 20, 147, 0.4),
                        0 8px 24px rgba(124, 58, 237, 0.2);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                input[type="range"]::-moz-range-thumb:hover {
                    transform: scale(1.15);
                    box-shadow:
                        0 0 0 2px var(--color-accent-primary),
                        0 6px 24px rgba(255, 20, 147, 0.6),
                        0 12px 36px rgba(124, 58, 237, 0.3);
                }

                input[type="range"]:active::-moz-range-thumb {
                    cursor: grabbing;
                    transform: scale(1.25);
                    box-shadow:
                        0 0 0 3px var(--color-accent-primary),
                        0 8px 32px rgba(255, 20, 147, 0.7),
                        0 16px 48px rgba(124, 58, 237, 0.4);
                }
            `}</style>
        </section>
    );
}
