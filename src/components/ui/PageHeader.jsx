import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ title, subtitle, breadcrumbs = [] }) {
    return (
        <section className="relative pt-32 pb-20 px-6 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-accent-primary/10 via-purple/10 to-transparent blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-teal/10 via-transparent to-transparent blur-3xl" />

            <div className="max-w-5xl mx-auto relative">
                {/* Breadcrumbs */}
                {breadcrumbs.length > 0 && (
                    <motion.nav
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-2 text-sm text-muted mb-8"
                    >
                        {breadcrumbs.map((crumb, index) => (
                            <span key={crumb.label} className="flex items-center gap-2">
                                {index > 0 && <ChevronRight className="w-4 h-4" />}
                                {index === breadcrumbs.length - 1 ? (
                                    <span className="text-primary font-medium">{crumb.label}</span>
                                ) : (
                                    <Link
                                        to={crumb.href}
                                        className="hover:text-primary transition-colors"
                                    >
                                        {crumb.label}
                                    </Link>
                                )}
                            </span>
                        ))}
                    </motion.nav>
                )}

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-primary mb-6"
                >
                    {title.split(' ').map((word, index) => (
                        <span key={index}>
                            {index === title.split(' ').length - 1 ? (
                                <span className="text-gradient">{word}</span>
                            ) : (
                                word + ' '
                            )}
                        </span>
                    ))}
                </motion.h1>

                {/* Subtitle */}
                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-xl md:text-2xl text-secondary max-w-3xl"
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>
        </section>
    );
}
