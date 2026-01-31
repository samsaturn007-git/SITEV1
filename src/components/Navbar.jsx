import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Sparkles, Target, BarChart3, Zap, Store, Stars } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImage from '../assets/eq_image.jpeg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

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
                { label: 'AI Matching', href: '#features', icon: Target },
                { label: 'Analytics', href: '#features', icon: BarChart3 },
                { label: 'Automation', href: '#features', icon: Zap },
            ]
        },
        { 
            label: 'Solutions', 
            hasDropdown: true,
            items: [
                { label: 'For Brands', href: '#how-it-works', icon: Store },
                { label: 'For Creators', href: '#how-it-works', icon: Stars },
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
                            ? 'liquid-glass-nav rounded-2xl shadow-xl px-5 py-2.5' 
                            : 'bg-transparent px-2 py-2'
                    }`}
                    style={{
                        willChange: scrolled ? 'auto' : 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    {/* Logo */}
                    <a 
                        href="#hero" 
                        className="flex items-center group"
                    >
                        <div className="relative">
                            <img 
                                src={logoImage} 
                                alt="Equator" 
                                className="h-14 w-14 rounded-2xl object-cover shadow-lg ring-2 ring-accent-primary/20 group-hover:ring-accent-primary/40 transition-all"
                            />
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navItems.map((item, idx) => (
                            <div 
                                key={item.label}
                                className="relative"
                                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                            >
                                <a
                                    href={item.href || '#'}
                                    className="relative flex items-center gap-1.5 px-4 py-2.5 text-secondary hover:text-primary transition-colors text-[15px] font-medium group"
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
                                </a>
                                
                                {/* Dropdown Menu - Enhanced */}
                                <AnimatePresence>
                                    {item.hasDropdown && activeDropdown === item.label && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                            className="absolute top-full left-0 pt-3"
                                        >
                                            <motion.div 
                                                className="bg-surface/95 backdrop-blur-xl rounded-2xl border border-border/50 shadow-2xl shadow-black/10 py-3 min-w-[220px] overflow-hidden"
                                                layoutId={`dropdown-${item.label}`}
                                            >
                                                {/* Gradient accent line */}
                                                <motion.div 
                                                    className="absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-accent-primary via-purple to-teal rounded-full"
                                                    initial={{ scaleX: 0 }}
                                                    animate={{ scaleX: 1 }}
                                                    transition={{ delay: 0.1, duration: 0.3 }}
                                                />
                                                
                                                {item.items.map((subItem, subIdx) => (
                                                    <a
                                                        key={subItem.label}
                                                        href={subItem.href}
                                                        className="flex items-center gap-3 px-4 py-3 text-sm text-secondary hover:text-primary hover:bg-accent-primary/5 transition-all"
                                                    >
                                                        <subItem.icon size={16} className="text-accent-primary" />
                                                        <span className="font-medium">{subItem.label}</span>
                                                    </a>
                                                ))}
                                            </motion.div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-2">
                        {/* Log in */}
                        <a
                            href="#demo"
                            className="hidden md:block px-4 py-2.5 text-[15px] font-medium text-secondary hover:text-primary transition-colors"
                        >
                            Book Demo
                        </a>

                        {/* Get Started - Primary CTA */}
                        <a
                            href="#pricing"
                            className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-accent-primary to-purple text-white rounded-xl text-[15px] font-semibold shadow-lg shadow-accent-primary/25 hover:shadow-xl hover:shadow-accent-primary/30 transition-all"
                        >
                            <Sparkles size={16} />
                            Get Started Free
                        </a>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="lg:hidden p-2.5 rounded-xl text-primary bg-surface/80 border border-border/50"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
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
                                                        <subItem.icon size={16} className="text-accent-primary" />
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
