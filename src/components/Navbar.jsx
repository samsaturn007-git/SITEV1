import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ChevronDown, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import logoImage from '../assets/eq_image.jpeg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const { isDark, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { 
            label: 'Product', 
            hasDropdown: true,
            items: [
                { label: 'AI Matching', href: '#features', icon: '🎯' },
                { label: 'Analytics', href: '#features', icon: '📊' },
                { label: 'Automation', href: '#features', icon: '⚡' },
            ]
        },
        { 
            label: 'Solutions', 
            hasDropdown: true,
            items: [
                { label: 'For Brands', href: '#how-it-works', icon: '🏪' },
                { label: 'For Creators', href: '#how-it-works', icon: '✨' },
            ]
        },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Resources', href: '#faq' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
                scrolled 
                    ? 'py-2' 
                    : 'py-4'
            }`}
            onMouseLeave={() => setActiveDropdown(null)}
        >
            {/* Navbar Container with Glass Effect */}
            <div className={`max-w-7xl mx-auto transition-all duration-300 ease-out ${
                scrolled ? 'px-4' : 'px-6'
            }`}>
                <div 
                    className={`flex justify-between items-center transition-all duration-300 ease-out ${
                        scrolled 
                            ? 'bg-surface/90 backdrop-blur-2xl border border-border/40 rounded-2xl shadow-xl shadow-black/5 px-5 py-2.5' 
                            : 'bg-transparent px-2 py-2'
                    }`}
                    style={{
                        willChange: scrolled ? 'auto' : 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    {/* Logo */}
                    <motion.a 
                        href="#" 
                        className="flex items-center group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <motion.div 
                            className="relative"
                            whileHover={{ rotate: [0, -5, 5, 0] }}
                            transition={{ duration: 0.5 }}
                        >
                            <img 
                                src={logoImage} 
                                alt="Equator" 
                                className="h-14 w-14 rounded-2xl object-cover shadow-lg ring-2 ring-accent-primary/20 group-hover:ring-accent-primary/40 group-hover:shadow-xl group-hover:shadow-accent-primary/10 transition-all"
                            />
                            <motion.div 
                                className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-accent-primary to-purple opacity-0 group-hover:opacity-20 blur-md transition-opacity"
                            />
                        </motion.div>
                    </motion.a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navItems.map((item, idx) => (
                            <div 
                                key={item.label}
                                className="relative"
                                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                            >
                                <motion.a
                                    href={item.href || '#'}
                                    className="relative flex items-center gap-1.5 px-4 py-2.5 text-secondary hover:text-primary transition-colors text-[15px] font-medium group"
                                    whileHover={{ y: -1 }}
                                >
                                    {item.label}
                                    {item.hasDropdown && (
                                        <motion.div
                                            animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ChevronDown size={14} />
                                        </motion.div>
                                    )}
                                    {/* Hover underline */}
                                    <motion.span 
                                        className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-accent-primary to-purple rounded-full origin-left"
                                        initial={{ scaleX: 0 }}
                                        whileHover={{ scaleX: 1 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </motion.a>
                                
                                {/* Dropdown Menu - Enhanced */}
                                <AnimatePresence>
                                    {item.hasDropdown && activeDropdown === item.label && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                            className="absolute top-full left-0 pt-3"
                                        >
                                            <div className="bg-surface/95 backdrop-blur-xl rounded-2xl border border-border/50 shadow-2xl shadow-black/10 py-3 min-w-[220px] overflow-hidden">
                                                {/* Gradient accent line */}
                                                <div className="absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-accent-primary via-purple to-teal rounded-full" />
                                                
                                                {item.items.map((subItem, subIdx) => (
                                                    <motion.a
                                                        key={subItem.label}
                                                        href={subItem.href}
                                                        className="flex items-center gap-3 px-4 py-3 text-sm text-secondary hover:text-primary hover:bg-accent-primary/5 transition-all group"
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: subIdx * 0.05 }}
                                                    >
                                                        <span className="text-lg">{subItem.icon}</span>
                                                        <span className="font-medium">{subItem.label}</span>
                                                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-accent-primary" />
                                                    </motion.a>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-2">
                        {/* Theme Toggle - Enhanced */}
                        <motion.button
                            onClick={toggleTheme}
                            className="relative p-2.5 rounded-xl text-secondary hover:text-primary transition-all overflow-hidden group"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Toggle theme"
                        >
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-purple/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"
                            />
                            <motion.div
                                key={isDark ? 'dark' : 'light'}
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                {isDark ? <Sun size={18} /> : <Moon size={18} />}
                            </motion.div>
                        </motion.button>

                        {/* Log in - Enhanced */}
                        <motion.a
                            href="#"
                            className="hidden md:block px-4 py-2.5 text-[15px] font-medium text-secondary hover:text-primary transition-colors"
                            whileHover={{ y: -1 }}
                        >
                            Log in
                        </motion.a>

                        {/* Get a demo - Primary CTA Enhanced */}
                        <motion.a
                            href="#"
                            className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-accent-primary to-purple text-white rounded-xl text-[15px] font-semibold shadow-lg shadow-accent-primary/25 hover:shadow-xl hover:shadow-accent-primary/30 transition-all group"
                            whileHover={{ scale: 1.02, y: -1 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Sparkles size={16} className="group-hover:rotate-12 transition-transform" />
                            Start free trial
                        </motion.a>

                        {/* Mobile Menu Toggle - Enhanced */}
                        <motion.button
                            className="lg:hidden p-2.5 rounded-xl text-primary bg-surface/80 border border-border/50"
                            onClick={() => setIsOpen(!isOpen)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={isOpen ? 'close' : 'menu'}
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                                </motion.div>
                            </AnimatePresence>
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu - Enhanced */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:hidden overflow-hidden"
                    >
                        <div className="mx-4 mt-2 bg-surface/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl">
                            <div className="p-4 space-y-1">
                                {navItems.map((item, idx) => (
                                    <motion.div 
                                        key={item.label}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                    >
                                        <a
                                            href={item.href || '#'}
                                            className="flex items-center justify-between px-4 py-3.5 text-secondary hover:text-primary hover:bg-accent-primary/5 rounded-xl transition-all font-medium"
                                            onClick={() => !item.hasDropdown && setIsOpen(false)}
                                        >
                                            {item.label}
                                            {item.hasDropdown && <ChevronDown size={16} />}
                                        </a>
                                        {item.hasDropdown && (
                                            <div className="pl-4 space-y-1 mt-1">
                                                {item.items.map((subItem) => (
                                                    <a
                                                        key={subItem.label}
                                                        href={subItem.href}
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-primary hover:bg-accent-primary/5 rounded-lg transition-all"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        <span>{subItem.icon}</span>
                                                        {subItem.label}
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                                
                                {/* Mobile CTA Section */}
                                <motion.div 
                                    className="pt-4 mt-4 border-t border-border/50 space-y-3"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <a
                                        href="#"
                                        className="block text-center py-3 text-secondary font-medium hover:text-primary transition-colors"
                                    >
                                        Log in
                                    </a>
                                    <a
                                        href="#"
                                        className="flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-accent-primary to-purple text-white rounded-xl font-semibold shadow-lg"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <Sparkles size={16} />
                                        Start free trial
                                    </a>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
