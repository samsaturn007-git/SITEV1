import { motion } from 'framer-motion';
import { Brain, Users2, Zap, BarChart3, MessageSquare, Sparkles, Check, ArrowRight } from 'lucide-react';

const FEATURES = [
    {
        badge: "Lead Generation",
        title: "AI Matches Creators Who Actually Drive Sales",
        description: "Our algorithm analyzes 2,000+ Mumbai creators across content style, audience demographics, and historical conversion rates. No more guessing—AI predicts which creators will perform for your specific products.",
        bullets: [
            "Conversion-based scoring (not follower counts)",
            "1K+ followers accepted",
            "70%+ matching accuracy"
        ],
        icon: Brain,
        image: "creator-matching"
    },
    {
        badge: "Multichannel Engagement",
        title: "24/7 AI Sales Assistant in Hindi-English",
        description: "Never miss a customer again. Our AI handles WhatsApp and Instagram inquiries instantly—answering questions about size, price, delivery, COD confirmations, and follow-ups.",
        bullets: [
            "80%+ inquiry response rate",
            "Understands code-mixing naturally",
            "Context-aware (inventory, pricing, history)"
        ],
        icon: MessageSquare,
        image: "ai-chat"
    },
    {
        badge: "Intelligence",
        title: "No More Vague 'Post About Us' Requests",
        description: "AI creates specific content directions like '3 ways to style office kurtis under ₹1,200' based on what's currently converting, seasonal trends, and your brand voice.",
        bullets: [
            "Data-driven recommendations",
            "Brand-consistent messaging",
            "75%+ creator acceptance rate"
        ],
        icon: Zap,
        image: "content-brief"
    },
    {
        badge: "Analytics",
        title: "Know Exactly What's Working",
        description: "Complete transparency on which creator drove which sales, which content performed best, and where customers dropped off. AI learns and optimizes continuously.",
        bullets: [
            "Real-time attribution tracking",
            "Predictive trend analysis",
            "Compounding intelligence"
        ],
        icon: BarChart3,
        image: "analytics"
    }
];

// Placeholder for feature images
const FeatureImage = ({ type }) => (
    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-accent-primary/5 via-purple/5 to-teal/5 border border-border">
        <div className="absolute inset-0 flex items-center justify-center p-8">
            {/* Mock dashboard UI */}
            <div className="w-full h-full bg-surface rounded-xl border border-border shadow-lg p-4">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <div className="flex-1" />
                    <div className="w-20 h-4 rounded bg-border" />
                </div>
                <div className="space-y-3">
                    <div className="h-8 rounded-lg bg-accent-soft" />
                    <div className="grid grid-cols-3 gap-2">
                        <div className="h-16 rounded-lg bg-purple-soft" />
                        <div className="h-16 rounded-lg bg-teal-soft" />
                        <div className="h-16 rounded-lg bg-green-soft" />
                    </div>
                    <div className="h-24 rounded-lg bg-border/30" />
                </div>
            </div>
        </div>
        {/* Floating decorative elements */}
        <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-4 right-4 w-16 h-16 rounded-xl bg-gradient-to-br from-accent-primary/30 to-purple/30 backdrop-blur-sm border border-white/20"
        />
    </div>
);

export default function Features() {
    return (
        <section id="features" className="section relative">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <motion.span 
                        className="badge mb-6"
                        whileHover={{ scale: 1.05 }}
                    >
                        <Sparkles size={14} className="mr-2" />
                        All-in-one platform
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
                        Level up your <span className="gradient-text-animated">growth process</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light">
                        Give your team the power to grow smarter and faster from day one.
                    </p>
                </motion.div>

                {/* Features - Alternating Layout */}
                <div className="space-y-24">
                    {FEATURES.map((feature, idx) => {
                        const isEven = idx % 2 === 0;
                        const Icon = feature.icon;
                        
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6 }}
                                className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
                            >
                                {/* Content */}
                                <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-soft text-accent-primary text-xs font-semibold mb-4">
                                        <Icon size={12} />
                                        {feature.badge}
                                    </span>
                                    <h3 className="heading-sm text-primary mb-4">{feature.title}</h3>
                                    <p className="body-md mb-6">{feature.description}</p>
                                    <ul className="space-y-3 mb-6">
                                        {feature.bullets.map((bullet, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <div className="w-5 h-5 rounded-full bg-green-soft flex items-center justify-center flex-shrink-0 mt-0.5">
                                                    <Check size={12} className="text-green" />
                                                </div>
                                                <span className="text-secondary">{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <a href="#" className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-dark font-semibold transition-colors">
                                        Learn more
                                        <ArrowRight size={16} />
                                    </a>
                                </div>
                                
                                {/* Image */}
                                <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                                    <FeatureImage type={feature.image} />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
