import { motion } from 'framer-motion';
import { ArrowRight, Zap, Users, Target, TrendingUp, BarChart3, Megaphone, Mail, PenTool, Share2, ShoppingBag, Briefcase, Monitor, ShoppingCart, Wallet, Building2, GraduationCap, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import CTABanner from '../components/ui/CTABanner';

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

// Solutions by Role
const rolesSolutions = [
    {
        icon: Target,
        title: 'Product Marketing',
        description: 'Launch products faster with AI-generated positioning, messaging frameworks, and competitive analysis.',
        features: ['Product Launches', 'Competitive Intel', 'Messaging Guides'],
        color: 'from-pink-500 to-rose-500'
    },
    {
        icon: PenTool,
        title: 'Content Marketing',
        description: 'Scale your content engine with blog posts, whitepapers, and thought leadership pieces.',
        features: ['Blog Posts', 'Whitepapers', 'SEO Content'],
        color: 'from-purple-500 to-violet-500'
    },
    {
        icon: TrendingUp,
        title: 'Growth Marketing',
        description: 'Accelerate growth with A/B test copy, landing pages, and conversion-optimized content.',
        features: ['Landing Pages', 'A/B Testing', 'Conversion Copy'],
        color: 'from-cyan-500 to-teal-500'
    },
    {
        icon: BarChart3,
        title: 'Performance Marketing',
        description: 'Create high-converting ad copy across all platforms at scale.',
        features: ['Ad Copy', 'Campaign Assets', 'Creative Variants'],
        color: 'from-orange-500 to-amber-500'
    },
    {
        icon: Megaphone,
        title: 'Brand Marketing',
        description: 'Maintain brand consistency while scaling creative output across all channels.',
        features: ['Brand Voice', 'Campaign Themes', 'Creative Briefs'],
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: Mail,
        title: 'Email Marketing',
        description: 'Craft personalized email campaigns that drive engagement and conversions.',
        features: ['Email Sequences', 'Subject Lines', 'Newsletters'],
        color: 'from-blue-500 to-indigo-500'
    }
];

// Solutions by Use Case
const useCaseSolutions = [
    {
        icon: Share2,
        title: 'Social Media',
        description: 'Generate engaging posts, threads, and captions across all platforms.',
        stats: '10x faster content creation'
    },
    {
        icon: PenTool,
        title: 'Blog & SEO',
        description: 'Create SEO-optimized articles that rank and drive organic traffic.',
        stats: '3x more organic traffic'
    },
    {
        icon: Megaphone,
        title: 'Advertising',
        description: 'Write high-converting ad copy for Google, Meta, LinkedIn, and more.',
        stats: '40% higher CTR'
    },
    {
        icon: Mail,
        title: 'Email Campaigns',
        description: 'Design email sequences that nurture leads and boost conversions.',
        stats: '25% higher open rates'
    },
    {
        icon: ShoppingBag,
        title: 'E-commerce',
        description: 'Generate product descriptions, category pages, and promotional copy.',
        stats: '50% faster listings'
    },
    {
        icon: Briefcase,
        title: 'Sales Enablement',
        description: 'Create proposals, case studies, and sales collateral at scale.',
        stats: '2x more proposals'
    }
];

// Industries
const industries = [
    { name: 'Technology', icon: Monitor, description: 'SaaS, B2B Tech, Developer Tools', color: 'text-blue-500' },
    { name: 'E-commerce', icon: ShoppingCart, description: 'DTC, Retail, Marketplaces', color: 'text-green' },
    { name: 'Finance', icon: Wallet, description: 'Fintech, Banking, Insurance', color: 'text-amber-500' },
    { name: 'Healthcare', icon: Building2, description: 'Health Tech, Pharma, Wellness', color: 'text-red-500' },
    { name: 'Education', icon: GraduationCap, description: 'EdTech, Universities, Training', color: 'text-purple' },
    { name: 'Agency', icon: Palette, description: 'Creative, Digital, Marketing', color: 'text-pink-500' }
];

export default function Solutions() {
    return (
        <div className="min-h-screen">
            <PageHeader
                title="Solutions for Every Team"
                subtitle="Purpose-built AI tools for marketing professionals. Whether you're a solo marketer or leading an enterprise team, we have the solution for you."
                breadcrumbs={[
                    { label: 'Home', href: '/' },
                    { label: 'Solutions', href: '/solutions' }
                ]}
            />

            {/* Solutions by Role */}
            <section className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft border border-accent-primary/20 text-accent-primary text-sm font-medium mb-6">
                            <Users className="w-4 h-4" />
                            By Role
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Built for Your <span className="text-gradient">Team</span>
                        </h2>
                        <p className="text-xl text-secondary max-w-2xl mx-auto">
                            Specialized workflows designed for how modern marketing teams actually work.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {rolesSolutions.map((solution, index) => (
                            <motion.div
                                key={solution.title}
                                variants={fadeInUp}
                                className="group liquid-glass-card p-8 hover:border-accent-primary/30 transition-all duration-300"
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${solution.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <solution.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-primary mb-3">{solution.title}</h3>
                                <p className="text-secondary mb-6">{solution.description}</p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {solution.features.map((feature) => (
                                        <span key={feature} className="px-3 py-1 rounded-full bg-surface text-sm text-muted border border-border">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 text-accent-primary font-medium group-hover:gap-3 transition-all"
                                >
                                    Learn More <ArrowRight className="w-4 h-4" />
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Solutions by Use Case */}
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
                            <Zap className="w-4 h-4" />
                            By Use Case
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Create Any Content, <span className="text-gradient">Instantly</span>
                        </h2>
                        <p className="text-xl text-secondary max-w-2xl mx-auto">
                            From social posts to enterprise proposals, our AI handles it all.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {useCaseSolutions.map((useCase, index) => (
                            <motion.div
                                key={useCase.title}
                                variants={fadeInUp}
                                className="group relative p-6 rounded-2xl border border-border bg-background hover:border-purple/30 transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-purple-soft flex items-center justify-center flex-shrink-0">
                                        <useCase.icon className="w-6 h-6 text-purple" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-primary mb-2">{useCase.title}</h3>
                                        <p className="text-secondary text-sm mb-3">{useCase.description}</p>
                                        <span className="inline-flex items-center gap-1 text-sm font-medium text-green">
                                            <TrendingUp className="w-4 h-4" />
                                            {useCase.stats}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Industries */}
            <section className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-soft border border-teal/20 text-teal text-sm font-medium mb-6">
                            <Briefcase className="w-4 h-4" />
                            By Industry
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Trusted Across <span className="text-gradient">Industries</span>
                        </h2>
                        <p className="text-xl text-secondary max-w-2xl mx-auto">
                            Industry-specific templates and workflows for your vertical.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
                    >
                        {industries.map((industry) => {
                            const IconComponent = industry.icon;
                            return (
                                <motion.div
                                    key={industry.name}
                                    variants={fadeInUp}
                                    className="group text-center p-6 rounded-2xl border border-border bg-surface/50 hover:border-teal/30 hover:bg-surface transition-all duration-300 cursor-pointer"
                                >
                                    <div className={`w-14 h-14 mx-auto rounded-2xl bg-surface border border-border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <IconComponent className={`w-7 h-7 ${industry.color}`} />
                                    </div>
                                    <h3 className="font-bold text-primary mb-1">{industry.name}</h3>
                                    <p className="text-xs text-muted">{industry.description}</p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            <CTABanner
                title="Ready to Transform Your Marketing?"
                subtitle="Join thousands of marketers already using AI to 10x their content output."
                primaryCTA={{ label: 'Start Free Trial', href: '/contact' }}
                secondaryCTA={{ label: 'Talk to Sales', href: '/contact' }}
            />
        </div>
    );
}
