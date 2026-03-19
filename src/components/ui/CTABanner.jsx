import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getAppLoginUrl } from '../../lib/app-url';

export default function CTABanner({
    title = "Ready to Get Started?",
    subtitle = "Join thousands of marketers already using AI to transform their content.",
    primaryCTA = { label: 'Start Free Trial', href: getAppLoginUrl() },
    secondaryCTA = { label: 'Talk to Sales', href: '/contact' }
}) {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-purple/5 to-teal/5" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-accent-primary/10 to-transparent blur-3xl" />

            <div className="max-w-4xl mx-auto relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                    className="liquid-glass p-12 md:p-16 rounded-3xl text-center relative overflow-hidden"
                >
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent-primary/20 to-transparent blur-2xl" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple/20 to-transparent blur-2xl" />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                        className="relative"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft border border-accent-primary/20 text-accent-primary text-sm font-medium mb-6">
                            <Sparkles className="w-4 h-4" />
                            Get Started Today
                        </span>

                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-4">
                            {title}
                        </h2>

                        <p className="text-xl text-secondary mb-10 max-w-2xl mx-auto">
                            {subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            {primaryCTA.href.startsWith('http') ? (
                                <a
                                    href={primaryCTA.href}
                                    className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300"
                                >
                                    {primaryCTA.label}
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </a>
                            ) : (
                                <Link
                                    to={primaryCTA.href}
                                    className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300"
                                >
                                    {primaryCTA.label}
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            )}

                            {secondaryCTA.href.startsWith('http') ? (
                                <a
                                    href={secondaryCTA.href}
                                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-border text-primary font-semibold hover:border-accent-primary hover:text-accent-primary transition-all duration-300"
                                >
                                    {secondaryCTA.label}
                                </a>
                            ) : (
                                <Link
                                    to={secondaryCTA.href}
                                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-border text-primary font-semibold hover:border-accent-primary hover:text-accent-primary transition-all duration-300"
                                >
                                    {secondaryCTA.label}
                                </Link>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
