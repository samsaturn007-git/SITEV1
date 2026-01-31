import { motion } from 'framer-motion';
import { Check, ArrowRight, Sparkles, Zap, Users, Shield, Clock } from 'lucide-react';
import TiltCard from './ui/TiltCard';

export default function Pricing() {
    const businessFeatures = [
        "Unlimited creator matching",
        "AI content brief generation",
        "24/7 AI sales assistant",
        "Real-time analytics",
        "Priority support"
    ];

    const creatorFeatures = [
        "No minimum followers (1K+)",
        "AI-matched brand deals",
        "Detailed content briefs",
        "Real-time earnings tracking",
        "Monthly auto-payments"
    ];

    return (
        <section id="pricing" className="section relative overflow-hidden">
            {/* Subtle background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/5 to-transparent pointer-events-none" />
            
            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-10 md:mb-16"
                >
                    <span className="badge mb-4 md:mb-6">
                        <Sparkles size={14} className="mr-2" />
                        Pricing
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-heading px-2">
                        Simple, transparent <span className="gradient-text-animated">pricing</span>
                    </h2>
                    <p className="text-lg md:text-xl text-secondary max-w-xl mx-auto px-4">
                        No hidden fees. Pay only for results.
                    </p>
                </motion.div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-10 md:mb-16">
                    
                    {/* Business Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Popular badge */}
                        <div className="absolute -top-3 left-6 z-20 px-3 py-1 bg-accent-primary text-white text-xs font-semibold rounded-full shadow-lg">
                            Popular
                        </div>
                        
                        <TiltCard 
                            className="h-full rounded-2xl" 
                            tiltAmount={8} 
                            glareOpacity={0.1}
                            scale={1.02}
                        >
                            <div className="h-full p-5 sm:p-8 rounded-2xl bg-gradient-to-br from-accent-primary/10 via-purple/5 to-transparent border border-accent-primary/20">
                                {/* Header */}
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <Zap size={18} className="text-accent-primary" />
                                            <span className="text-xs font-semibold text-accent-primary uppercase tracking-wider">For Businesses</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-primary">Growth Plan</h3>
                                    </div>
                                </div>
                                
                                {/* Price */}
                                <div className="mb-6">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold text-primary">₹5,000</span>
                                        <span className="text-secondary">/month</span>
                                    </div>
                                    <p className="text-sm text-secondary mt-1">+ 15% commission on sales</p>
                                </div>
                                
                                {/* Features */}
                                <ul className="space-y-3 mb-8">
                                    {businessFeatures.map((feat, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-secondary">
                                            <Check size={16} className="text-accent-primary flex-shrink-0" />
                                            {feat}
                                        </li>
                                    ))}
                                </ul>
                                
                                {/* CTA */}
                                <button className="w-full py-3.5 rounded-xl bg-accent-primary text-white font-semibold hover:bg-accent-dark transition-colors flex items-center justify-center gap-2">
                                    Start Free Trial
                                    <ArrowRight size={16} />
                                </button>
                                
                                <p className="text-xs text-center text-muted mt-3">First month free • No credit card</p>
                            </div>
                        </TiltCard>
                    </motion.div>

                    {/* Creator Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <TiltCard 
                            className="h-full rounded-2xl" 
                            tiltAmount={8} 
                            glareOpacity={0.1}
                            scale={1.02}
                        >
                            <div className="h-full p-5 sm:p-8 rounded-2xl border border-border bg-surface/50">
                                {/* Header */}
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <Users size={18} className="text-purple" />
                                            <span className="text-xs font-semibold text-purple uppercase tracking-wider">For Creators</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-primary">Creator Program</h3>
                                    </div>
                                </div>
                                
                                {/* Price */}
                                <div className="mb-6">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold text-primary">Free</span>
                                        <span className="text-secondary">to join</span>
                                    </div>
                                    <p className="text-sm text-secondary mt-1">Earn 8-12% of every sale you drive</p>
                                </div>
                                
                                {/* Features */}
                                <ul className="space-y-3 mb-8">
                                    {creatorFeatures.map((feat, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-secondary">
                                            <Check size={16} className="text-purple flex-shrink-0" />
                                            {feat}
                                        </li>
                                    ))}
                                </ul>
                                
                                {/* CTA */}
                                <button className="w-full py-3.5 rounded-xl border border-border text-primary font-semibold hover:border-purple hover:text-purple transition-colors flex items-center justify-center gap-2">
                                    Join as Creator
                                    <ArrowRight size={16} />
                                </button>
                                
                                <p className="text-xs text-center text-muted mt-3">1K+ followers • Start earning today</p>
                            </div>
                        </TiltCard>
                    </motion.div>
                </div>

                {/* Trust Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm text-muted"
                >
                    <div className="flex items-center gap-2">
                        <Shield size={16} className="text-green" />
                        <span>No credit card required</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock size={16} className="text-green" />
                        <span>Cancel anytime</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Sparkles size={16} className="text-green" />
                        <span>First month free</span>
                    </div>
                </motion.div>

                {/* Enterprise CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <p className="text-secondary mb-3">Need custom pricing for your business?</p>
                    <a
                        href="mailto:hello@equator.ai"
                        className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-dark transition-colors font-medium"
                    >
                        Contact us <ArrowRight size={14} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
