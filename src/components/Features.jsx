import { motion } from 'framer-motion';
import { Brain, Users2, Zap, BarChart3, MessageSquare, Sparkles } from 'lucide-react';

const FEATURE_DATA = [
    {
        icon: Brain,
        title: "Intelligent Creator Matching",
        desc: "AI analyzes 10,000+ creators and finds perfect fits based on audience, engagement, and your brand values. No more guessing."
    },
    {
        icon: MessageSquare,
        title: "24/7 AI Sales Conversations",
        desc: "Handles customer inquiries in Hindi-English on WhatsApp & Instagram. Never miss a sale. Escalates when needed."
    },
    {
        icon: Zap,
        title: "AI-Generated Content Briefs",
        desc: "Specific directions based on what converts for your products. Performance predictions included."
    },
    {
        icon: Sparkles,
        title: "Self-Improving Intelligence",
        desc: "Every collaboration makes your AI smarter. Month 12 performance >> Month 1. Compounding returns."
    },
    {
        icon: BarChart3,
        title: "Real-Time Performance Analytics",
        desc: "See exactly which creator drove which sales. Complete attribution. Real ROI transparency."
    },
    {
        icon: Users2,
        title: "Unified Creator Management",
        desc: "Collaborate with multiple creators seamlessly. One dashboard for briefs, approval, and payments."
    }
];

const FeatureCard = ({ icon: Icon, title, desc, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -5 }}
        className="card p-8 hover-lift group"
    >
        <div className="w-14 h-14 rounded-xl bg-accent-soft flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Icon className="text-accent-primary" size={28} />
        </div>
        <h3 className="text-xl font-bold mb-3 text-primary">{title}</h3>
        <p className="text-secondary leading-relaxed text-sm">{desc}</p>
    </motion.div>
);

export default function Features() {
    return (
        <section id="features" className="section section-alt relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="badge mx-auto mb-6 flex items-center gap-2"
                    >
                        <Sparkles size={14} />
                        <span>Features</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="heading-lg mb-6"
                    >
                        The Power of Your <span className="gradient-text">AI Growth Team</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="body-lg max-w-2xl mx-auto"
                    >
                        Equator combines creator networking with AI automation. Replace agencies, save time, and grow faster.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FEATURE_DATA.map((feature, idx) => (
                        <FeatureCard key={idx} {...feature} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
