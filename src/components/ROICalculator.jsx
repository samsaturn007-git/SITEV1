import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowRight, CheckCircle2, Shield } from 'lucide-react';

export default function ROICalculator() {
    const [monthlyRevenue, setMonthlyRevenue] = useState(500000); // ₹5L default

    const calculations = useMemo(() => {
        const projectedSalesLift = 0.25; // 25% sales increase
        const revenueIncrease = monthlyRevenue * projectedSalesLift;
        const annualIncrease = revenueIncrease * 12;
        
        return {
            revenueIncrease: Math.round(revenueIncrease),
            annualIncrease: Math.round(annualIncrease)
        };
    }, [monthlyRevenue]);

    const formatCurrency = (value) => {
        if (value >= 100000) {
            return `₹${(value / 100000).toFixed(1)}L`;
        } else if (value >= 1000) {
            return `₹${(value / 1000).toFixed(0)}K`;
        }
        return `₹${value}`;
    };

    const benefits = [
        "Pay only for results, not promises",
        "AI matches you with proven creators",
        "First month completely free"
    ];

    return (
        <section className="py-16 md:py-20 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-8 md:p-10 lg:p-12 rounded-2xl border border-border bg-surface/50 backdrop-blur-sm"
                >
                    <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-center">
                        {/* Left - Interactive */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
                                    What's your monthly revenue?
                                </h3>
                                <p className="text-sm text-secondary leading-relaxed">
                                    See how much more you could earn with Equator
                                </p>
                            </div>

                            {/* Slider */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold gradient-text-animated">{formatCurrency(monthlyRevenue)}</span>
                                </div>
                                <input
                                    type="range"
                                    min="100000"
                                    max="5000000"
                                    step="50000"
                                    value={monthlyRevenue}
                                    onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                                    className="w-full h-2 bg-border rounded-full appearance-none cursor-pointer slider-pink"
                                    aria-label="Monthly revenue slider"
                                    aria-valuemin="100000"
                                    aria-valuemax="5000000"
                                    aria-valuenow={monthlyRevenue}
                                    aria-valuetext={formatCurrency(monthlyRevenue)}
                                />
                                <div className="flex justify-between text-xs text-muted">
                                    <span>₹1L</span>
                                    <span>₹50L</span>
                                </div>
                            </div>

                            {/* Benefits */}
                            <div className="space-y-3 pt-2">
                                {benefits.map((benefit, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm text-secondary">
                                        <CheckCircle2 size={16} className="text-green flex-shrink-0" />
                                        {benefit}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Result */}
                        <div className="relative">
                            <div className="p-8 rounded-2xl bg-gradient-to-br from-accent-primary/20 via-purple/10 to-transparent border border-accent-primary/20">
                                <div className="flex items-center gap-2 mb-5">
                                    <TrendingUp size={18} className="text-accent-primary" />
                                    <span className="text-sm font-medium text-secondary">Projected Growth</span>
                                </div>
                                
                                <motion.div
                                    key={calculations.revenueIncrease}
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="mb-6"
                                >
                                    <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                                        +{formatCurrency(calculations.revenueIncrease)}
                                        <span className="text-lg text-secondary font-normal">/month</span>
                                    </div>
                                    <p className="text-sm text-muted">
                                        That's <span className="text-accent-primary font-semibold">{formatCurrency(calculations.annualIncrease)}</span> extra annually
                                    </p>
                                </motion.div>

                                <motion.a
                                    href="/contact"
                                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-accent-primary text-white font-semibold hover:bg-accent-dark transition-colors text-sm"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    See How We'll Get You There
                                    <ArrowRight size={16} />
                                </motion.a>

                                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted">
                                    <Shield size={12} />
                                    Risk-free • Cancel anytime
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
