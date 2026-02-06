import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center px-6 py-24">
            <div className="max-w-2xl mx-auto text-center">
                {/* Animated 404 */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1 className="text-[10rem] md:text-[14rem] font-bold leading-none text-gradient select-none">
                        404
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                        Page Not Found
                    </h2>
                    <p className="text-lg text-secondary mb-10 max-w-md mx-auto">
                        The page you're looking for doesn't exist or has been moved.
                        Let's get you back on track.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-surface text-primary font-medium hover:border-accent-primary/30 transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Go Back
                    </button>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-medium hover:opacity-90 transition-all"
                    >
                        <Home className="w-4 h-4" />
                        Back to Home
                    </Link>
                </motion.div>

                {/* Helpful links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-16 p-8 rounded-2xl border border-border bg-surface/50"
                >
                    <h3 className="text-lg font-semibold text-primary mb-4">
                        Looking for something specific?
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Solutions', href: '/solutions' },
                            { label: 'Pricing', href: '/pricing' },
                            { label: 'Resources', href: '/resources' },
                            { label: 'Contact', href: '/contact' },
                        ].map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className="px-4 py-3 rounded-xl border border-border hover:border-accent-primary/30 text-secondary hover:text-primary transition-all text-sm font-medium"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
