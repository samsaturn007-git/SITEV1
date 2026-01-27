import { motion } from 'framer-motion';
import { Check, Rocket, ArrowRight, Sparkles, Star } from 'lucide-react';

const PriceCard = ({ tier, subtitle, price, priceDetail, commission, features, recommended, targetUser, cta }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className={`relative flex flex-col h-full rounded-2xl p-8 border transition-all duration-300 ${
            recommended
                ? 'border-accent-primary bg-accent-soft shadow-xl shadow-accent-primary/10'
                : 'border-border bg-surface hover:border-accent-primary/30 hover:shadow-lg'
        }`}
    >
        {recommended && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-primary text-white text-xs font-bold rounded-full">
                Most Popular
            </div>
        )}

        <div className="mb-6">
            <p className="text-xs font-semibold text-accent-primary uppercase tracking-wide mb-2">{targetUser}</p>
            <h3 className="text-2xl font-bold mb-2 text-primary">{tier}</h3>
            <p className="text-sm text-secondary">{subtitle}</p>
        </div>

        <div className="mb-8 pb-8 border-b border-border">
            <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-bold text-primary">{price}</span>
                {priceDetail && <span className="text-secondary text-sm">{priceDetail}</span>}
            </div>
            {commission && (
                <p className="text-sm text-accent-primary font-medium">+ {commission}</p>
            )}
        </div>

        <ul className="space-y-4 mb-8 flex-1">
            {features.map((feat, i) => (
                <li key={i} className="flex items-start text-sm">
                    <div className="w-5 h-5 rounded-full bg-green-soft flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <Check size={12} className="text-green" />
                    </div>
                    <span className="text-secondary">{feat}</span>
                </li>
            ))}
        </ul>

        <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                recommended
                    ? 'bg-primary text-surface hover:bg-secondary'
                    : 'bg-background border border-border text-primary hover:border-accent-primary hover:text-accent-primary'
            }`}
        >
            {cta || 'Get Started'}
            {recommended && <Rocket size={16} />}
        </motion.button>
    </motion.div>
);

export default function Pricing() {
    return (
        <section id="pricing" className="section bg-surface border-y border-border">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.span 
                        className="badge mb-6"
                        whileHover={{ scale: 1.05 }}
                    >
                        <Sparkles size={14} className="mr-2" />
                        Pricing
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
                        Transparent pricing, <span className="hero-title-accent gradient-text-animated">built on trust</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light">
                        Pay for results, not promises. No credit card required.
                    </p>
                </motion.div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <PriceCard
                        targetUser="For Fashion Businesses"
                        tier="Growth Plan"
                        subtitle="Perfect for SMBs ready to scale with AI"
                        price="₹5,000"
                        priceDetail="/month"
                        commission="15% commission on sales"
                        features={[
                            "Unlimited creator matching & outreach",
                            "AI content brief generation",
                            "24/7 customer conversation AI",
                            "Real-time analytics dashboard",
                            "Monthly AI optimization",
                            "Email & chat support",
                            "First month free for early adopters"
                        ]}
                        recommended
                        cta="Start Free Trial"
                    />
                    <PriceCard
                        targetUser="For Content Creators"
                        tier="Creator Program"
                        subtitle="Earn consistently while creating content you love"
                        price="Free"
                        priceDetail="to join"
                        commission="Earn 60-70% of commission"
                        features={[
                            "1K+ followers welcome (no 10K minimum)",
                            "Automatic brand matching",
                            "Detailed content briefs",
                            "Real-time earnings tracking",
                            "On-time automatic payments",
                            "Creator support community",
                            "Learning resources & insights"
                        ]}
                        cta="Join as Creator"
                    />
                </div>

                {/* Trust elements */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="flex flex-wrap justify-center gap-6 text-sm text-muted mb-8">
                        <div className="flex items-center gap-2">
                            <Check size={16} className="text-green" />
                            <span>No credit card required</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check size={16} className="text-green" />
                            <span>Cancel anytime</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check size={16} className="text-green" />
                            <span>First month free</span>
                        </div>
                    </div>
                    
                    {/* G2 badge */}
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-background border border-border">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                        <span className="text-sm text-secondary">Rated 4.9/5 on G2</span>
                    </div>
                </motion.div>

                {/* Contact CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <p className="text-secondary mb-4">Questions about pricing? We're here to help.</p>
                    <a
                        href="mailto:hello@equator.ai"
                        className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-dark transition-colors font-semibold"
                    >
                        Contact our team <ArrowRight size={16} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
