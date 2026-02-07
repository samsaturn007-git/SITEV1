import { motion } from 'framer-motion';
import { Target, TrendingUp, BarChart3, Megaphone, Mail, PenTool, Share2, ShoppingBag, Briefcase } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import CTABanner from '../components/ui/CTABanner';

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.08
        }
    }
};

// Solutions by Role
const rolesSolutions = [
    {
        icon: Target,
        title: 'Product Marketing',
        description: 'Positioning, messaging, and competitive analysis.',
        features: ['Launches', 'GTM Strategy', 'Positioning', 'Competitive Intel'],
        gradient: 'from-pink-500/10 to-rose-500/5'
    },
    {
        icon: PenTool,
        title: 'Content Marketing',
        description: 'SEO blogs, whitepapers, and thought leadership.',
        features: ['Blogs', 'Whitepapers', 'SEO', 'Case Studies'],
        gradient: 'from-purple/10 to-violet-500/5'
    },
    {
        icon: TrendingUp,
        title: 'Growth Marketing',
        description: 'Landing pages and conversion optimization.',
        features: ['Landing Pages', 'A/B Testing', 'CRO', 'Funnels'],
        gradient: 'from-teal/10 to-cyan-500/5'
    },
    {
        icon: BarChart3,
        title: 'Performance Marketing',
        description: 'High-converting ad copy at scale.',
        features: ['Ad Copy', 'Variants', 'Multi-Platform', 'Testing'],
        gradient: 'from-orange/10 to-amber-500/5'
    },
    {
        icon: Megaphone,
        title: 'Brand Marketing',
        description: 'Consistent creative with brand-trained AI.',
        features: ['Brand Voice', 'Campaigns', 'Briefs', 'Guidelines'],
        gradient: 'from-green/10 to-emerald-500/5'
    },
    {
        icon: Mail,
        title: 'Email Marketing',
        description: 'Campaigns and sequences that convert.',
        features: ['Sequences', 'Subject Lines', 'Newsletters', 'Automation'],
        gradient: 'from-blue-500/10 to-indigo-500/5'
    }
];

// Solutions by Use Case
const useCases = [
    {
        icon: Share2,
        title: 'Social Media',
        description: 'Posts, threads, and captions for every platform.',
        stat: '10x faster',
        gradient: 'from-purple/10 via-purple/5 to-transparent'
    },
    {
        icon: PenTool,
        title: 'Blog & SEO',
        description: 'Articles optimized for search and engagement.',
        stat: '3x traffic',
        gradient: 'from-teal/10 via-teal/5 to-transparent'
    },
    {
        icon: Megaphone,
        title: 'Advertising',
        description: 'High-converting copy for all ad platforms.',
        stat: '40% CTR',
        gradient: 'from-orange/10 via-orange/5 to-transparent'
    },
    {
        icon: Mail,
        title: 'Email Campaigns',
        description: 'Sequences and newsletters that convert.',
        stat: '25% opens',
        gradient: 'from-blue-500/10 via-blue-500/5 to-transparent'
    },
    {
        icon: ShoppingBag,
        title: 'E-commerce',
        description: 'Product descriptions and promotional copy.',
        stat: '50% faster',
        gradient: 'from-green/10 via-green/5 to-transparent'
    },
    {
        icon: Briefcase,
        title: 'Sales Collateral',
        description: 'Proposals, decks, and one-pagers at scale.',
        stat: '2x output',
        gradient: 'from-accent-primary/10 via-accent-primary/5 to-transparent'
    }
];

export default function Solutions() {
    return (
        <div className="min-h-screen">
            <PageHeader
                title="Solutions for Every Team"
                subtitle="AI-powered tools for modern marketing teams."
                breadcrumbs={[
                    { label: 'Home', href: '/' },
                    { label: 'Solutions', href: '/solutions' }
                ]}
            />

            {/* Solutions by Role */}
            <section className="py-20 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
                            By Role
                        </h2>
                        <p className="text-lg text-secondary max-w-2xl">
                            Purpose-built workflows for your marketing discipline.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {rolesSolutions.map((solution) => (
                            <motion.div
                                key={solution.title}
                                variants={fadeInUp}
                                className="group liquid-glass-card p-6 hover:border-accent-primary/30 transition-all duration-300"
                            >
                                {/* Icon */}
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                                    <solution.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                                </div>

                                {/* Title & Description */}
                                <h3 className="text-xl font-semibold text-primary mb-2">
                                    {solution.title}
                                </h3>
                                <p className="text-sm text-secondary mb-4">
                                    {solution.description}
                                </p>

                                {/* Features */}
                                <div className="flex flex-wrap gap-1.5">
                                    {solution.features.map((feature) => (
                                        <span key={feature} className="px-2 py-1 text-xs rounded-md bg-surface/60 text-muted border border-border/50">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Use Cases Grid */}
            <section className="py-20 px-6 bg-surface/30 relative overflow-hidden">
                {/* Subtle background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-transparent to-purple/5 pointer-events-none" />

                <div className="max-w-7xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
                            By Use Case
                        </h2>
                        <p className="text-lg text-secondary max-w-2xl">
                            Create any content type, instantly.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {useCases.map((useCase) => (
                            <motion.div
                                key={useCase.title}
                                variants={fadeInUp}
                                className="group relative liquid-glass-card p-6 hover:border-accent-primary/30 transition-all duration-300 overflow-hidden"
                            >
                                {/* Gradient background on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                {/* Content */}
                                <div className="relative">
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-primary/10 to-purple/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                            <useCase.icon className="w-6 h-6 text-accent-primary" strokeWidth={1.5} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-lg font-semibold text-primary mb-1">
                                                {useCase.title}
                                            </h3>
                                            <p className="text-xs text-green font-medium">
                                                {useCase.stat}
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-secondary">
                                        {useCase.description}
                                    </p>
                                </div>

                                {/* Corner accent */}
                                <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br from-accent-primary/10 to-purple/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <CTABanner
                title="Ready to Get Started?"
                subtitle="Join thousands of marketing teams using AI."
                primaryCTA={{ label: 'Start Free Trial', href: '/contact' }}
                secondaryCTA={{ label: 'View Pricing', href: '/pricing' }}
            />
        </div>
    );
}
