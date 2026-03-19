import { motion } from 'framer-motion';
import { BookOpen, Users, Video, FileText, ArrowRight, Calendar, Award, MessageSquare, TrendingUp, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import CTABanner from '../components/ui/CTABanner';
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

// Mock blog posts
const blogPosts = [
    {
        title: 'The Future of AI-Powered Marketing: 2025 Trends',
        category: 'Industry Insights',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
        date: 'Feb 1, 2025',
        readTime: '8 min read',
        excerpt: 'Discover the emerging trends that will shape how marketers leverage AI in the coming year.'
    },
    {
        title: 'How to Create a Brand Voice AI That Actually Works',
        category: 'Tutorials',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        date: 'Jan 28, 2025',
        readTime: '12 min read',
        excerpt: 'A step-by-step guide to training your AI to write in your unique brand voice.'
    },
    {
        title: '10 AI Writing Prompts That 10x Your Content Output',
        category: 'Tips & Tricks',
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop',
        date: 'Jan 25, 2025',
        readTime: '6 min read',
        excerpt: 'Master these prompting techniques to get better results from any AI writing tool.'
    }
];

// Mock customer stories
const customerStories = [
    {
        company: 'TechCorp',
        logo: 'https://logo.clearbit.com/stripe.com',
        industry: 'SaaS',
        quote: 'We increased our content output by 500% while maintaining quality.',
        stat: '5x',
        statLabel: 'Content Output',
        person: 'Sarah Chen',
        role: 'VP of Marketing'
    },
    {
        company: 'RetailPlus',
        logo: 'https://logo.clearbit.com/shopify.com',
        industry: 'E-commerce',
        quote: 'Our product descriptions now convert 40% better than before.',
        stat: '40%',
        statLabel: 'Higher Conversion',
        person: 'Michael Torres',
        role: 'Head of Content'
    },
    {
        company: 'MediaWorks',
        logo: 'https://logo.clearbit.com/medium.com',
        industry: 'Media',
        quote: 'We publish 10x more articles without adding to our team.',
        stat: '10x',
        statLabel: 'Publishing Speed',
        person: 'Emily Watson',
        role: 'Editor in Chief'
    }
];

// Academy courses
const courses = [
    {
        title: 'AI Marketing Fundamentals',
        duration: '2 hours',
        lessons: 12,
        level: 'Beginner',
        icon: BookOpen,
        color: 'from-blue-500 to-cyan-500'
    },
    {
        title: 'Advanced Prompt Engineering',
        duration: '3 hours',
        lessons: 18,
        level: 'Intermediate',
        icon: Award,
        color: 'from-purple-500 to-pink-500'
    },
    {
        title: 'Enterprise AI Strategy',
        duration: '4 hours',
        lessons: 24,
        level: 'Advanced',
        icon: TrendingUp,
        color: 'from-orange-500 to-amber-500'
    }
];

// Upcoming events
const events = [
    {
        title: 'AI Marketing Summit 2025',
        date: 'March 15, 2025',
        type: 'Virtual Conference',
        speakers: 12
    },
    {
        title: 'Prompt Engineering Workshop',
        date: 'February 20, 2025',
        type: 'Live Workshop',
        speakers: 3
    },
    {
        title: 'Customer Success Stories Showcase',
        date: 'February 10, 2025',
        type: 'Webinar',
        speakers: 5
    }
];

export default function Resources() {
    const appLoginUrl = getAppLoginUrl();

    return (
        <div className="min-h-screen">
            <PageHeader
                title="Resources & Learning"
                subtitle="Explore our library of guides, tutorials, and success stories to help you master AI-powered marketing."
                breadcrumbs={[
                    { label: 'Home', href: '/' },
                    { label: 'Resources', href: '/resources' }
                ]}
            />

            {/* Featured Content */}
            <section className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft border border-accent-primary/20 text-accent-primary text-sm font-medium mb-6">
                            <FileText className="w-4 h-4" />
                            Latest from the Blog
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Insights & <span className="text-gradient">Expertise</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {blogPosts.map((post, index) => (
                            <motion.article
                                key={post.title}
                                variants={fadeInUp}
                                className="group cursor-pointer"
                            >
                                <div className="relative overflow-hidden rounded-2xl mb-6">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-sm font-medium text-primary">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted mb-3">
                                    <span>{post.date}</span>
                                    <span>•</span>
                                    <span>{post.readTime}</span>
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent-primary transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-secondary mb-4">{post.excerpt}</p>
                                <span className="inline-flex items-center gap-2 text-accent-primary font-medium group-hover:gap-3 transition-all">
                                    Read Article <ArrowRight className="w-4 h-4" />
                                </span>
                            </motion.article>
                        ))}
                    </motion.div>

                    <div className="text-center mt-12">
                        <Link
                            to="/resources"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-primary font-medium hover:border-accent-primary hover:text-accent-primary transition-all"
                        >
                            View All Articles <ExternalLink className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Customer Stories */}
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
                            <Users className="w-4 h-4" />
                            Customer Stories
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Success <span className="text-gradient">Stories</span>
                        </h2>
                        <p className="text-xl text-secondary max-w-2xl mx-auto">
                            See how leading companies are transforming their marketing with AI.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {customerStories.map((story, index) => (
                            <motion.div
                                key={story.company}
                                variants={fadeInUp}
                                className="group liquid-glass-card p-8 hover:border-purple/30 transition-all duration-300"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <img src={story.logo} alt={story.company} className="w-12 h-12 object-contain rounded" loading="lazy" />
                                    <div>
                                        <h3 className="font-bold text-primary">{story.company}</h3>
                                        <span className="text-sm text-muted">{story.industry}</span>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <div className="text-5xl font-bold text-gradient mb-1">{story.stat}</div>
                                    <div className="text-sm text-muted">{story.statLabel}</div>
                                </div>

                                <blockquote className="text-secondary italic mb-6">
                                    "{story.quote}"
                                </blockquote>

                                <div className="pt-6 border-t border-border">
                                    <div className="font-medium text-primary">{story.person}</div>
                                    <div className="text-sm text-muted">{story.role}</div>
                                </div>

                                <Link
                                    to="/resources"
                                    className="inline-flex items-center gap-2 text-purple font-medium mt-6 group-hover:gap-3 transition-all"
                                >
                                    Read Full Story <ArrowRight className="w-4 h-4" />
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Academy */}
            <section className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-soft border border-teal/20 text-teal text-sm font-medium mb-6">
                            <Award className="w-4 h-4" />
                            Academy
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Master <span className="text-gradient">AI Marketing</span>
                        </h2>
                        <p className="text-xl text-secondary max-w-2xl mx-auto">
                            Free courses and certifications to help you become an AI marketing expert.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {courses.map((course, index) => (
                            <motion.div
                                key={course.title}
                                variants={fadeInUp}
                                className="group p-8 rounded-2xl border border-border bg-surface/50 hover:border-teal/30 transition-all duration-300 cursor-pointer"
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <course.icon className="w-7 h-7 text-white" />
                                </div>

                                <h3 className="text-xl font-bold text-primary mb-3">{course.title}</h3>

                                <div className="flex items-center gap-4 text-sm text-muted mb-6">
                                    <span>{course.duration}</span>
                                    <span>•</span>
                                    <span>{course.lessons} lessons</span>
                                </div>

                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${course.level === 'Beginner' ? 'bg-green-soft text-green' :
                                    course.level === 'Intermediate' ? 'bg-orange-soft text-orange' :
                                        'bg-purple-soft text-purple'
                                    }`}>
                                    {course.level}
                                </span>

                                <div className="flex items-center gap-2 text-teal font-medium mt-6 group-hover:gap-3 transition-all">
                                    Start Learning <ArrowRight className="w-4 h-4" />
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Webinars & Events */}
            <section className="py-24 px-6 bg-surface/50 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-soft border border-orange/20 text-orange text-sm font-medium mb-6">
                            <Video className="w-4 h-4" />
                            Events
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Upcoming <span className="text-gradient">Events</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        {events.map((event, index) => (
                            <motion.div
                                key={event.title}
                                variants={fadeInUp}
                                className="group flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl border border-border bg-background hover:border-orange/30 transition-all duration-300 cursor-pointer"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 rounded-2xl bg-orange-soft flex items-center justify-center flex-shrink-0">
                                        <Calendar className="w-8 h-8 text-orange" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-primary group-hover:text-orange transition-colors">
                                            {event.title}
                                        </h3>
                                        <div className="flex items-center gap-4 text-sm text-muted mt-1">
                                            <span>{event.date}</span>
                                            <span>•</span>
                                            <span>{event.type}</span>
                                            <span>•</span>
                                            <span>{event.speakers} speakers</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="px-6 py-3 rounded-xl border border-border text-primary font-medium hover:border-orange hover:text-orange transition-all flex items-center gap-2">
                                    Register Now <ArrowRight className="w-4 h-4" />
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Community */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="liquid-glass p-12 rounded-3xl"
                    >
                        <MessageSquare className="w-16 h-16 text-accent-primary mx-auto mb-6" />
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                            Join Our Community
                        </h2>
                        <p className="text-xl text-secondary mb-8 max-w-2xl mx-auto">
                            Connect with 10,000+ marketers, share tips, and get feedback on your AI-powered content.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300"
                            >
                                Join Community <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-border text-primary font-semibold hover:border-accent-primary transition-all duration-300"
                            >
                                Join Slack Channel
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            <CTABanner
                title="Ready to Start Learning?"
                subtitle="Create your free account and access all our resources today."
                primaryCTA={{ label: 'Get Started Free', href: appLoginUrl }}
                secondaryCTA={{ label: 'Talk to Sales', href: '/contact' }}
            />
        </div>
    );
}
