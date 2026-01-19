import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-[1200px] z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'
                }`}
            style={{ transform: 'translateX(-50%)' }} // Keep this centered
        >
            <div className="glass-panel rounded-full px-8 py-4 flex justify-between items-center relative overflow-hidden">
                {/* Shine effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] animate-shine pointer-events-none" />

                <div className="text-xl font-bold tracking-tight z-10">
                    AETHER<span className="text-accent-cyan">.</span>ai
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {['Capabilities', 'Live Demo', 'Enterprise'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                            className="text-secondary hover:text-white transition-colors text-sm font-medium"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <button className="hidden md:block px-5 py-2 rounded-full border border-white/10 text-sm hover:border-accent-cyan hover:shadow-[0_0_15px_rgba(0,242,255,0.2)] transition-all duration-300 relative overflow-hidden group">
                    <span className="relative z-10">Console Login</span>
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="absolute top-full left-0 w-full mt-2 glass-panel rounded-2xl p-6 flex flex-col gap-4 md:hidden"
                    >
                        {['Capabilities', 'Live Demo', 'Enterprise'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '-')}`}
                                className="text-secondary hover:text-white text-lg py-2 border-b border-white/5"
                                onClick={() => setIsOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                        <button className="mt-2 w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                            Console Login
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
