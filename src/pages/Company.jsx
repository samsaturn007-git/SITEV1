import { motion } from 'framer-motion';
import { Heart, Target, Lightbulb, Rocket, Globe2, TrendingUp } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { getAppLoginUrl } from '../lib/app-url';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

// Company values
const values = [
    {
        icon: Rocket,
        title: 'Velocity with intention',
        description: 'Move fast, but only on what matters. We ship features that solve real problems, not check boxes.',
        color: 'from-pink-500 to-rose-500'
    },
    {
        icon: Lightbulb,
        title: 'Human-centered AI',
        description: 'Technology that amplifies your judgment, not replaces it. You stay in control.',
        color: 'from-amber-500 to-orange-500'
    },
    {
        icon: Heart,
        title: 'Aligned success',
        description: 'We only win when you win. Your ROI is our metric.',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: Target,
        title: 'Radical honesty',
        description: 'No hidden pricing. No inflated promises. Just clear value.',
        color: 'from-blue-500 to-cyan-500'
    }
];

// Journey milestones
const milestones = [
    {
        year: '2024',
        title: 'Genesis',
        description: 'Why choose between expensive agencies and exhausting DIY? We started building the third option.',
        icon: Lightbulb
    },
    {
        year: '2025',
        title: 'Validation',
        description: 'Refined with 50+ early partners. Every feature earned through real results, not assumptions.',
        icon: Rocket
    },
    {
        year: '2026',
        title: 'Evolution',
        description: 'AI that enhances judgment instead of replacing it. Now open to brands ready to work differently.',
        icon: TrendingUp
    }
];

// Company stats - realistic for a startup
const stats = [
    { value: '2,000+', label: 'Creator Network', subtext: 'Verified influencers' },
    { value: '80%', label: 'Cost Savings', subtext: 'vs traditional agencies' },
    { value: '24/7', label: 'AI Support', subtext: 'Never miss a customer' },
    { value: '5 min', label: 'Setup Time', subtext: 'Start seeing results fast' }
];


export default function Company() {
    const appLoginUrl = getAppLoginUrl();

    return (
        <div className="min-h-screen">
            <PageHeader
                title="About Equator"
                subtitle="We believe marketing should be intelligent, effortless, and deeply human—even when powered by AI."
                breadcrumbs={[
                    { label: 'Home', href: '/' },
                    { label: 'About', href: '/company' }
                ]}
            />

            {/* Mission Section */}
            <section className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft border border-accent-primary/20 text-accent-primary text-sm font-medium mb-6">
                                <Globe2 className="w-4 h-4" />
                                Our Story
                            </span>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
                                Experience meets<br /><span className="text-gradient">conviction</span>
                            </h2>
                            <p className="text-xl text-secondary mb-6 leading-relaxed">
                                Most brands face an impossible choice: expensive agencies with unclear ROI, or DIY tools that demand expertise you don't have.
                            </p>
                            <p className="text-lg text-secondary mb-8 leading-relaxed">
                                We built Equator to be the third option. Intelligent AI that handles influencer discovery, customer conversations, and campaign management—without the agency price tag or learning curve.
                            </p>
                            <div className="grid grid-cols-2 gap-8">
                                {stats.slice(0, 2).map((stat) => (
                                    <div key={stat.label}>
                                        <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                                        <div className="text-sm font-medium text-primary">{stat.label}</div>
                                        <div className="text-xs text-muted mt-1">{stat.subtext}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=800&fit=crop"
                                    alt="Modern workspace with AI technology"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gradient-to-br from-accent-primary/20 to-purple/20 rounded-3xl -z-10" />
                            <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-br from-teal/20 to-green/20 rounded-3xl -z-10" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Journey Timeline */}
            <section className="py-24 px-6 bg-surface/50 relative">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="max-w-7xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-soft border border-purple/20 text-purple text-sm font-medium mb-6">
                            <Rocket className="w-4 h-4" />
                            Our Journey
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                            Our <span className="text-gradient">Journey</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {milestones.map((milestone, index) => {
                            const Icon = milestone.icon;
                            return (
                                <motion.div
                                    key={milestone.year}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 }}
                                    className="relative"
                                >
                                    <div className="liquid-glass-card p-8 h-full">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-primary to-purple flex items-center justify-center mb-6">
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="text-sm font-bold text-accent-primary mb-2">{milestone.year}</div>
                                        <h3 className="text-2xl font-bold text-primary mb-4">{milestone.title}</h3>
                                        <p className="text-secondary leading-relaxed">{milestone.description}</p>
                                    </div>
                                    {index < milestones.length - 1 && (
                                        <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-accent-primary/50 to-transparent" />
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-16 px-6 bg-gradient-to-r from-accent-primary/10 via-purple/10 to-teal/10">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                                <div className="text-sm font-medium text-primary">{stat.label}</div>
                                <div className="text-xs text-muted mt-1">{stat.subtext}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-soft border border-purple/20 text-purple text-sm font-medium mb-6">
                            <Heart className="w-4 h-4" />
                            Our Principles
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                            How we <span className="text-gradient">work</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {values.map((value) => (
                            <motion.div
                                key={value.title}
                                variants={fadeInUp}
                                className="liquid-glass-card p-8 group hover:scale-105 transition-transform duration-300"
                            >
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6`}>
                                    <value.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                                <p className="text-secondary leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-32 px-6 bg-surface/50 relative">
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="max-w-4xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary mb-8 leading-tight">
                            Built for brands that<br />refuse to <span className="text-gradient">compromise</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6 text-lg text-secondary leading-relaxed"
                    >
                        <p className="text-xl text-primary">
                            You've outgrown DIY tools but won't surrender control to agencies. You want expertise without the overhead, automation without losing your voice.
                        </p>

                        <p>
                            Equator understands Indian markets. Your customers are on WhatsApp and Instagram. Your creators speak 22 languages. Your budget is in rupees, not dollars. We built for this reality.
                        </p>

                        <p>
                            Our AI amplifies your judgment—it doesn't replace it. You own strategy and brand voice. We handle discovery, briefs, and 24/7 customer conversations.
                        </p>

                        <p className="text-primary font-medium">
                            80% of agency output. 10% of the cost. 100% control.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Join Our Mission */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-purple/10 to-teal/10" />
                <div className="absolute inset-0 bg-grid opacity-20" />

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft border border-accent-primary/20 text-accent-primary text-sm font-medium mb-6">
                            <Rocket className="w-4 h-4" />
                            Join Early Access
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary mb-8 leading-tight">
                            Start working<br /><span className="text-gradient">smarter</span>
                        </h2>
                        <p className="text-xl text-secondary mb-12 max-w-2xl mx-auto leading-relaxed">
                            Try Equator free for 30 days. No credit card. No catch.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <motion.a
                                href={appLoginUrl}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="group px-10 py-4 rounded-full font-medium text-lg flex items-center gap-3 btn-galactic"
                            >
                                <span>Get Started</span>
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </motion.a>
                            <motion.a
                                href="/solutions"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-10 py-4 bg-transparent text-primary rounded-full font-medium text-lg border border-border/50 hover:border-accent-primary/50 hover:bg-surface/30 transition-all"
                            >
                                Learn More
                            </motion.a>
                        </div>

                        <div className="mt-12 pt-8 border-t border-border/30 max-w-xl mx-auto">
                            <p className="text-sm text-muted text-center">
                                30 days free · No card required · Cancel anytime
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-32 h-32 bg-accent-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple/10 rounded-full blur-3xl" />
            </section>
        </div>
    );
}
