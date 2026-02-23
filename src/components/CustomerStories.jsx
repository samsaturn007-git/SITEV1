import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ArrowLeft, ArrowRight, TrendingUp, Star, Rocket, ShoppingCart, Tv } from 'lucide-react';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const stories = [
    {
        id: 1,
        company: 'TechFlow',
        logo: 'https://logo.clearbit.com/stripe.com',
        industry: 'SaaS',
        icon: Rocket,
        iconColor: 'from-blue-500 to-purple-600',
        quote: "We went from publishing 4 blog posts a month to 40. The quality is indistinguishable from our best human writers.",
        stat: '10x',
        statLabel: 'Content Output',
        person: {
            name: 'Sarah Chen',
            role: 'VP of Marketing',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face'
        },
        metrics: [
            { label: 'Time Saved', value: '80%' },
            { label: 'SEO Traffic', value: '+340%' },
            { label: 'Team Size', value: 'Same' }
        ]
    },
    {
        id: 2,
        company: 'RetailMax',
        logo: 'https://logo.clearbit.com/shopify.com',
        industry: 'E-commerce',
        icon: ShoppingCart,
        iconColor: 'from-green-500 to-emerald-600',
        quote: "Our product descriptions now convert 40% better. What used to take our team days now takes minutes.",
        stat: '40%',
        statLabel: 'Better Conversion',
        person: {
            name: 'Michael Torres',
            role: 'Head of E-commerce',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
        },
        metrics: [
            { label: 'Products Listed', value: '50K+' },
            { label: 'Conversion Rate', value: '+40%' },
            { label: 'Time to Market', value: '-90%' }
        ]
    },
    {
        id: 3,
        company: 'MediaCorp',
        logo: 'https://logo.clearbit.com/medium.com',
        industry: 'Media & Publishing',
        icon: Tv,
        iconColor: 'from-orange-500 to-red-600',
        quote: "We maintain our editorial voice while producing content at scale. Our readers can't tell the difference.",
        stat: '300%',
        statLabel: 'More Articles',
        person: {
            name: 'Emily Watson',
            role: 'Editor in Chief',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
        },
        metrics: [
            { label: 'Articles/Week', value: '500+' },
            { label: 'Engagement', value: '+120%' },
            { label: 'Cost Savings', value: '65%' }
        ]
    }
];

// Company logos using reliable image URLs
const trustedLogos = [
    {
        name: 'Stripe',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/stripe/stripe-original.svg'
    },
    {
        name: 'Shopify',
        logo: 'https://cdn.worldvectorlogo.com/logos/shopify.svg'
    },
    {
        name: 'Slack',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg'
    },
    {
        name: 'Notion',
        logo: 'https://cdn.worldvectorlogo.com/logos/notion-logo-1.svg'
    },
    {
        name: 'Figma',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'
    },
    {
        name: 'GitHub',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'
    },
    {
        name: 'Atlassian',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/atlassian/atlassian-original.svg'
    },
    {
        name: 'Dropbox',
        logo: 'https://cdn.worldvectorlogo.com/logos/dropbox-1.svg'
    },
    {
        name: 'Trello',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg'
    },
    {
        name: 'Salesforce',
        logo: 'https://cdn.worldvectorlogo.com/logos/salesforce-2.svg'
    },
    {
        name: 'Mailchimp',
        logo: 'https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg'
    },
    {
        name: 'Zoom',
        logo: 'https://cdn.worldvectorlogo.com/logos/zoom-communications-logo.svg'
    },
];

export default function CustomerStories() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const containerRef = useRef(null);

    const nextStory = () => {
        setCurrentIndex((prev) => (prev + 1) % stories.length);
    };

    const prevStory = () => {
        setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
    };

    const currentStory = stories[currentIndex];
    const IconComponent = currentStory.icon;

    return (
        <section className="py-24 px-6 relative overflow-hidden" id="customer-stories">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-background to-surface/50" />
            <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-gradient-to-t from-accent-primary/10 to-transparent blur-3xl" />

            <div className="max-w-7xl mx-auto relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft border border-accent-primary/20 text-accent-primary text-sm font-medium mb-6">
                        <Star className="w-4 h-4" />
                        Customer Stories
                    </span>

                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                        Real Results from <span className="text-gradient">Real Teams</span>
                    </h2>

                    <p className="text-xl text-secondary max-w-2xl mx-auto">
                        See how leading companies are transforming their marketing with AI.
                    </p>
                </motion.div>

                {/* Story Card */}
                <div ref={containerRef} className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStory.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="liquid-glass rounded-3xl p-8 md:p-12"
                        >
                            <div className="grid lg:grid-cols-2 gap-12">
                                {/* Left - Quote & Person */}
                                <div>
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${currentStory.iconColor} flex items-center justify-center`}>
                                            <IconComponent className="w-7 h-7 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-primary">{currentStory.company}</h3>
                                            <span className="text-muted">{currentStory.industry}</span>
                                        </div>
                                    </div>

                                    <div className="relative mb-8">
                                        <Quote className="absolute -top-4 -left-2 w-12 h-12 text-accent-primary/20" />
                                        <blockquote className="text-2xl md:text-3xl text-primary font-serif italic leading-relaxed pl-8">
                                            "{currentStory.quote}"
                                        </blockquote>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <img
                                            src={currentStory.person.image}
                                            alt={currentStory.person.name}
                                            className="w-14 h-14 rounded-full object-cover border-2 border-accent-primary/30"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                const fallback = document.createElement('div');
                                                fallback.className = 'w-14 h-14 rounded-full bg-gradient-to-br from-accent-primary to-purple flex items-center justify-center text-white font-bold border-2 border-accent-primary/30';
                                                fallback.textContent = currentStory.person.name.split(' ').map(n => n[0]).join('');
                                                e.target.parentElement.appendChild(fallback);
                                            }}
                                        />
                                        <div>
                                            <div className="font-semibold text-primary">{currentStory.person.name}</div>
                                            <div className="text-muted">{currentStory.person.role}, {currentStory.company}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right - Stats */}
                                <div className="flex flex-col justify-center">
                                    {/* Main Stat */}
                                    <div className="text-center mb-10">
                                        <div className="inline-flex items-center gap-2 mb-4">
                                            <TrendingUp className="w-8 h-8 text-green" />
                                        </div>
                                        <div className="text-7xl md:text-8xl font-bold text-gradient mb-2">
                                            {currentStory.stat}
                                        </div>
                                        <div className="text-xl text-secondary">{currentStory.statLabel}</div>
                                    </div>

                                    {/* Additional Metrics */}
                                    <div className="grid grid-cols-3 gap-4">
                                        {currentStory.metrics.map((metric) => (
                                            <div key={metric.label} className="text-center p-4 rounded-2xl bg-background/50 border border-border">
                                                <div className="text-2xl font-bold text-primary mb-1">{metric.value}</div>
                                                <div className="text-sm text-muted">{metric.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-6 mt-8">
                        <button
                            onClick={prevStory}
                            className="w-12 h-12 rounded-full border border-border bg-surface flex items-center justify-center text-primary hover:border-accent-primary hover:text-accent-primary transition-all"
                            aria-label="Previous story"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-2">
                            {stories.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentIndex
                                            ? 'w-8 bg-accent-primary'
                                            : 'bg-border hover:bg-muted'
                                        }`}
                                    aria-label={`Go to story ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextStory}
                            className="w-12 h-12 rounded-full border border-border bg-surface flex items-center justify-center text-primary hover:border-accent-primary hover:text-accent-primary transition-all"
                            aria-label="Next story"
                        >
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Logo Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                    className="mt-16 text-center"
                >
                    <p className="text-muted mb-8">Trusted by innovative teams at</p>
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                        {trustedLogos.map((company, index) => (
                            <motion.div
                                key={company.name}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.1, y: -2 }}
                                className="grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
                                title={company.name}
                            >
                                <img
                                    src={company.logo}
                                    alt={`${company.name} logo`}
                                    className="h-10 w-auto object-contain"
                                    loading="lazy"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
