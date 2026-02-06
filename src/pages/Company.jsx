import { motion } from 'framer-motion';
import { Heart, Target, Lightbulb, Users, Globe2, Award, ArrowRight, Linkedin, Twitter, ExternalLink } from 'lucide-react';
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

// Company values
const values = [
    {
        icon: Heart,
        title: 'Customer Obsession',
        description: 'Everything we build starts with understanding our customers\' deepest needs and challenges.',
        color: 'from-pink-500 to-rose-500'
    },
    {
        icon: Lightbulb,
        title: 'Innovation First',
        description: 'We push the boundaries of what\'s possible with AI to create magical user experiences.',
        color: 'from-amber-500 to-orange-500'
    },
    {
        icon: Target,
        title: 'Results Driven',
        description: 'We measure success by the tangible impact we create for our customers\' businesses.',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: Users,
        title: 'Stronger Together',
        description: 'We believe diverse perspectives and collaborative spirit lead to breakthrough solutions.',
        color: 'from-blue-500 to-cyan-500'
    }
];

// Leadership team
const team = [
    {
        name: 'Alex Johnson',
        role: 'CEO & Co-Founder',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
        bio: 'Former VP of Product at Scale AI. Stanford CS graduate.',
        linkedin: '#',
        twitter: '#'
    },
    {
        name: 'Sarah Chen',
        role: 'CTO & Co-Founder',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face',
        bio: 'Ex-Google AI researcher. PhD in Machine Learning from MIT.',
        linkedin: '#',
        twitter: '#'
    },
    {
        name: 'Michael Torres',
        role: 'Chief Revenue Officer',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
        bio: 'Previously led enterprise sales at HubSpot. 15+ years in SaaS.',
        linkedin: '#',
        twitter: '#'
    },
    {
        name: 'Emily Watson',
        role: 'VP of Marketing',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
        bio: 'Former CMO at Notion. Expert in product-led growth.',
        linkedin: '#',
        twitter: '#'
    }
];

// Company stats
const stats = [
    { value: '50K+', label: 'Active Users' },
    { value: '100M+', label: 'Words Generated' },
    { value: '120+', label: 'Countries' },
    { value: '99.9%', label: 'Uptime SLA' }
];

// Investors
const investors = [
    { name: 'Sequoia Capital', logo: 'https://logo.clearbit.com/sequoiacap.com' },
    { name: 'Andreessen Horowitz', logo: 'https://logo.clearbit.com/a16z.com' },
    { name: 'Y Combinator', logo: 'https://logo.clearbit.com/ycombinator.com' },
    { name: 'Index Ventures', logo: 'https://logo.clearbit.com/indexventures.com' },
    { name: 'Greylock Partners', logo: 'https://logo.clearbit.com/greylock.com' },
    { name: 'Accel', logo: 'https://logo.clearbit.com/accel.com' }
];

// Career openings
const openings = [
    { title: 'Senior ML Engineer', department: 'Engineering', location: 'San Francisco / Remote', type: 'Full-time' },
    { title: 'Product Designer', department: 'Design', location: 'San Francisco / Remote', type: 'Full-time' },
    { title: 'Enterprise Account Executive', department: 'Sales', location: 'New York', type: 'Full-time' },
    { title: 'Content Marketing Manager', department: 'Marketing', location: 'Remote', type: 'Full-time' }
];

export default function Company() {
    return (
        <div className="min-h-screen">
            <PageHeader
                title="About Us"
                subtitle="We're on a mission to empower every marketer with the power of AI, making world-class content creation accessible to all."
                breadcrumbs={[
                    { label: 'Home', href: '/' },
                    { label: 'Company', href: '/company' }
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
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                                Democratizing <span className="text-gradient">Creative Excellence</span>
                            </h2>
                            <p className="text-xl text-secondary mb-6">
                                We started with a simple observation: the best marketers weren't necessarily the best writers—they were the best strategists. Yet they spent 80% of their time on content creation instead of strategy.
                            </p>
                            <p className="text-lg text-secondary mb-8">
                                We built this platform to flip that ratio. With AI handling the heavy lifting of content creation, marketers can focus on what they do best: understanding their customers, crafting strategies, and driving growth.
                            </p>
                            <div className="grid grid-cols-2 gap-8">
                                {stats.slice(0, 2).map((stat) => (
                                    <div key={stat.label}>
                                        <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                                        <div className="text-muted">{stat.label}</div>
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
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=800&fit=crop"
                                    alt="Team collaboration"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gradient-to-br from-accent-primary/20 to-purple/20 rounded-3xl -z-10" />
                            <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-br from-teal/20 to-green/20 rounded-3xl -z-10" />
                        </motion.div>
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
                                <div className="text-secondary">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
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
                            <Heart className="w-4 h-4" />
                            Our Values
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            What We <span className="text-gradient">Stand For</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                variants={fadeInUp}
                                className="text-center p-8"
                            >
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-6`}>
                                    <value.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                                <p className="text-secondary">{value.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-soft border border-teal/20 text-teal text-sm font-medium mb-6">
                            <Users className="w-4 h-4" />
                            Leadership
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Meet Our <span className="text-gradient">Team</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                variants={fadeInUp}
                                className="group text-center"
                            >
                                <div className="relative mb-6 inline-block">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-48 h-48 rounded-full object-cover mx-auto group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-accent-primary transition-colors duration-300" />
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-1">{member.name}</h3>
                                <p className="text-accent-primary font-medium mb-3">{member.role}</p>
                                <p className="text-sm text-secondary mb-4">{member.bio}</p>
                                <div className="flex items-center justify-center gap-4">
                                    <a href={member.linkedin} className="text-muted hover:text-accent-primary transition-colors">
                                        <Linkedin className="w-5 h-5" />
                                    </a>
                                    <a href={member.twitter} className="text-muted hover:text-accent-primary transition-colors">
                                        <Twitter className="w-5 h-5" />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Investors */}
            <section className="py-24 px-6 bg-surface/50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-soft border border-orange/20 text-orange text-sm font-medium mb-6">
                            <Award className="w-4 h-4" />
                            Backed By
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Our <span className="text-gradient">Investors</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
                    >
                        {investors.map((investor, index) => (
                            <motion.div
                                key={investor.name}
                                variants={fadeInUp}
                                className="flex flex-col items-center justify-center p-6 rounded-2xl border border-border bg-background hover:border-orange/30 transition-all duration-300"
                            >
                                <img src={investor.logo} alt={investor.name} className="w-12 h-12 object-contain mb-3 rounded" loading="lazy" />
                                <span className="text-sm text-muted text-center">{investor.name}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Careers */}
            <section className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-soft border border-green/20 text-green text-sm font-medium mb-6">
                            <Users className="w-4 h-4" />
                            Careers
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Join Our <span className="text-gradient">Team</span>
                        </h2>
                        <p className="text-xl text-secondary max-w-2xl mx-auto">
                            We're always looking for talented people to join our mission.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        {openings.map((job, index) => (
                            <motion.div
                                key={job.title}
                                variants={fadeInUp}
                                className="group flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl border border-border bg-surface/50 hover:border-green/30 transition-all duration-300 cursor-pointer"
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-primary group-hover:text-green transition-colors">
                                        {job.title}
                                    </h3>
                                    <div className="flex items-center gap-4 text-sm text-muted mt-2">
                                        <span>{job.department}</span>
                                        <span>•</span>
                                        <span>{job.location}</span>
                                        <span>•</span>
                                        <span>{job.type}</span>
                                    </div>
                                </div>
                                <button className="px-6 py-3 rounded-xl border border-border text-primary font-medium hover:border-green hover:text-green transition-all flex items-center gap-2">
                                    Apply Now <ArrowRight className="w-4 h-4" />
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>

                    <div className="text-center mt-12">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-primary font-medium hover:border-accent-primary hover:text-accent-primary transition-all"
                        >
                            View All Openings <ExternalLink className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            <CTABanner
                title="Ready to Join the AI Revolution?"
                subtitle="Start creating amazing content with the power of AI today."
                primaryCTA={{ label: 'Start Free Trial', href: '/contact' }}
                secondaryCTA={{ label: 'Contact Us', href: '/contact' }}
            />
        </div>
    );
}
