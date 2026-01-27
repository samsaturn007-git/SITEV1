import { motion } from 'framer-motion';
import { Check, Rocket, Coins, ArrowRight } from 'lucide-react';

const PriceCard = ({ tier, subtitle, price, commission, features, recommended, targetUser }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        whileHover={{ y: -10 }}
        className={`relative flex flex-col h-full rounded-2xl p-8 border transition-all duration-300 ${
            recommended
                ? 'border-accent-primary bg-accent-soft shadow-xl shadow-accent-primary/20'
                : 'card'
        }`}
    >
        {recommended && (
            <div className="absolute top-0 right-0 bg-accent-primary text-white text-xs font-bold px-4 py-2 rounded-bl-2xl rounded-tr-2xl">
                Most Popular
            </div>
        )}

        <div className="mb-6">
            <p className="text-xs font-semibold text-accent-primary uppercase tracking-wide mb-2">{targetUser}</p>
            <h3 className="text-2xl font-bold mb-2 text-primary">{tier}</h3>
            <p className="text-sm text-secondary">{subtitle}</p>
        </div>

        <div className="mb-8 pb-8 border-b border-border">
            <div className="flex items-baseline gap-1 mb-3">
                <span className="text-4xl font-bold text-primary">{price}</span>
                <span className="text-secondary">{commission ? `${commission}` : '/month'}</span>
            </div>
            <p className="text-sm text-muted">{commission ? 'On all sales generated' : 'Base fee'}</p>
        </div>

        <ul className="space-y-4 mb-8 flex-1">
            {features.map((feat, i) => (
                <li key={i} className="flex items-start text-sm">
                    <Check size={18} className="text-accent-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-secondary">{feat}</span>
                </li>
            ))}
        </ul>

        <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                recommended
                    ? 'btn-accent'
                    : 'btn-secondary'
            }`}
        >
            {recommended ? <><span>Start Free Trial</span><Rocket size={16} /></> : 'Get Started'}
        </motion.button>
    </motion.div>
);

export default function Pricing() {
    return (
        <section id="pricing" className="section relative z-10">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="badge mx-auto mb-6 flex items-center gap-2">
                        <Coins size={14} />
                        <span>Pricing</span>
                    </div>
                    <h2 className="heading-lg mb-6">
                        Transparent Pricing <span className="gradient-text">Built on Trust</span>
                    </h2>
                    <p className="body-lg max-w-2xl mx-auto">
                        Pay for results, not promises. No credit card required. First month free for early adopters.
                    </p>
                </motion.div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <PriceCard
                        targetUser="For Fashion Businesses"
                        tier="Growth Plan"
                        subtitle="Perfect for SMBs ready to scale with AI"
                        price="₹5,000"
                        commission="15% commission on sales"
                        features={[
                            "Creator matching & outreach",
                            "AI content brief generation",
                            "24/7 customer conversation AI",
                            "Real-time analytics dashboard",
                            "Monthly AI optimization",
                            "Email support",
                            "First month free for early adopters"
                        ]}
                        recommended
                    />
                    <PriceCard
                        targetUser="For Content Creators"
                        tier="Creator Program"
                        subtitle="Earn consistently while creating content"
                        price="Free to Join"
                        commission="60-70% of commission"
                        features={[
                            "1K+ followers welcome (no 10K minimum)",
                            "Automatic brand matching",
                            "Detailed content briefs",
                            "Real-time earnings tracking",
                            "On-time automatic payments",
                            "Creator support community",
                            "Learning resources & insights"
                        ]}
                        recommended
                    />
                </div>

                {/* Comparison Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="glass-panel rounded-2xl p-8 border-white/10"
                >
                    <h3 className="text-2xl font-bold mb-8">What You Get</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-white/10">
                                    <th className="text-left py-4 px-4 font-semibold">Feature</th>
                                    <th className="text-center py-4 px-4 font-semibold">Businesses</th>
                                    <th className="text-center py-4 px-4 font-semibold">Creators</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { feature: "Unlimited creator partnerships", business: true, creator: false },
                                    { feature: "Performance analytics", business: true, creator: false },
                                    { feature: "Automatic payments", business: false, creator: true },
                                    { feature: "Content brief guidance", business: false, creator: true },
                                    { feature: "Customer inquiry handling", business: true, creator: false },
                                    { feature: "Brand flexibility", business: false, creator: true },
                                ].map((row, idx) => (
                                    <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="py-4 px-4">{row.feature}</td>
                                        <td className="text-center py-4 px-4">
                                            {row.business ? <Check size={20} className="text-accent-primary mx-auto" /> : <span className="text-secondary">—</span>}
                                        </td>
                                        <td className="text-center py-4 px-4">
                                            {row.creator ? <Check size={20} className="text-accent-primary mx-auto" /> : <span className="text-secondary">—</span>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <p className="text-secondary mb-6">Questions about pricing? We're here to help.</p>
                    <a
                        href="mailto:pricing@equator.ai"
                        className="inline-flex items-center gap-2 text-accent-primary hover:text-white transition-colors font-semibold"
                    >
                        Contact our sales team <ArrowRight size={16} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
