import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Users2, Zap, BarChart3, MessageSquare, Sparkles, Check, ArrowRight, Upload, TrendingUp, Star, ShoppingBag, Heart } from 'lucide-react';

// Quick process steps
const STEPS = [
    { number: "01", title: "Upload Products", description: "Share your catalog, AI learns your brand", icon: Upload },
    { number: "02", title: "AI Matches Creators", description: "Data-driven creator recommendations", icon: Users2 },
    { number: "03", title: "AI Handles Everything", description: "Briefs, conversations, optimization", icon: MessageSquare },
    { number: "04", title: "Watch Revenue Grow", description: "Real-time tracking & insights", icon: TrendingUp }
];

const FEATURES = [
    {
        id: 'matching',
        badge: "AI Matching",
        title: "AI Matches Creators Who Drive Sales",
        description: "Our algorithm analyzes 2,000+ verified creators across content style, audience demographics, and engagement patterns.",
        bullets: [
            "Conversion-based scoring",
            "1K+ followers accepted",
            "Smart brand DNA matching"
        ],
        icon: Brain,
        color: "from-accent-primary to-purple"
    },
    {
        id: 'assistant',
        badge: "24/7 AI Assistant",
        title: "Never Miss a Customer Again",
        description: "AI handles WhatsApp and Instagram inquiries instantly—answering questions about size, price, delivery, and COD.",
        bullets: [
            "Responds in seconds",
            "Hindi-English code-mixing",
            "Context-aware replies"
        ],
        icon: MessageSquare,
        color: "from-purple to-teal"
    },
    {
        id: 'briefs',
        badge: "Smart Briefs",
        title: "AI-Generated Content Direction",
        description: "Get specific content directions like '3 ways to style office kurtis under ₹1,200' based on trending data.",
        bullets: [
            "Data-driven recommendations",
            "Brand-consistent messaging",
            "Clear creator direction"
        ],
        icon: Zap,
        color: "from-teal to-green"
    },
    {
        id: 'analytics',
        badge: "Analytics",
        title: "Know Exactly What's Working",
        description: "Complete transparency on which creator drove which sales. AI learns and optimizes continuously.",
        bullets: [
            "Real-time attribution",
            "Performance insights",
            "Continuous optimization"
        ],
        icon: BarChart3,
        color: "from-green to-accent-primary"
    }
];

// Interactive Creator Matching Preview
const MatchingPreview = ({ isActive }) => {
    const [matchProgress, setMatchProgress] = useState(0);
    const creators = [
        { name: "Priya S.", followers: "45K", match: 94, avatar: "PS" },
        { name: "Ananya M.", followers: "28K", match: 89, avatar: "AM" },
        { name: "Riya K.", followers: "12K", match: 85, avatar: "RK" }
    ];

    useEffect(() => {
        if (isActive) {
            setMatchProgress(0);
            const timer = setInterval(() => {
                setMatchProgress(prev => prev < 100 ? prev + 2 : 100);
            }, 30);
            return () => clearInterval(timer);
        }
    }, [isActive]);

    return (
        <div className="space-y-4">
            {/* Search bar */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-border">
                <Brain size={18} className="text-accent-primary" />
                <div className="flex-1">
                    <div className="text-xs text-muted mb-1">Analyzing your brand...</div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden">
                        <motion.div 
                            className="h-full bg-gradient-to-r from-accent-primary to-purple rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${matchProgress}%` }}
                        />
                    </div>
                </div>
                <span className="text-xs font-mono text-accent-primary">{matchProgress}%</span>
            </div>

            {/* Creator cards */}
            <div className="space-y-2">
                {creators.map((creator, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ 
                            opacity: matchProgress > (idx + 1) * 30 ? 1 : 0.3,
                            x: matchProgress > (idx + 1) * 30 ? 0 : -20
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-border"
                    >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-primary to-purple flex items-center justify-center text-white text-xs font-bold">
                            {creator.avatar}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-primary">{creator.name}</span>
                                <span className="text-xs text-muted">{creator.followers}</span>
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={10} className={i < 4 ? "text-yellow-400 fill-yellow-400" : "text-border"} />
                                ))}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-lg font-bold text-accent-primary">{creator.match}%</div>
                            <div className="text-xs text-muted">match</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

// Interactive Chat Preview
const ChatPreview = ({ isActive }) => {
    const [messages, setMessages] = useState([]);
    const conversation = [
        { type: 'customer', text: "Hi, is this kurta available in M size?" },
        { type: 'ai', text: "Yes! The Indigo Block Print Kurta is available in M. ₹1,299 with free delivery. Want me to share more details?" },
        { type: 'customer', text: "What about COD?" },
        { type: 'ai', text: "COD available! ₹49 extra. I can place the order now - just confirm your address." }
    ];

    useEffect(() => {
        if (isActive) {
            setMessages([]);
            conversation.forEach((msg, idx) => {
                setTimeout(() => {
                    setMessages(prev => [...prev, msg]);
                }, (idx + 1) * 800);
            });
        }
    }, [isActive]);

    return (
        <div className="space-y-3">
            {/* Chat header */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-border">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <MessageSquare size={14} className="text-white" />
                </div>
                <div className="flex-1">
                    <div className="text-sm font-medium text-primary">Equator AI</div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-xs text-green-400">Always online</span>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className="space-y-2 min-h-[180px]">
                <AnimatePresence>
                    {messages.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`flex ${msg.type === 'ai' ? 'justify-start' : 'justify-end'}`}
                        >
                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                                msg.type === 'ai' 
                                    ? 'bg-gradient-to-r from-accent-primary/20 to-purple/20 text-primary rounded-bl-none' 
                                    : 'bg-white/10 text-secondary rounded-br-none'
                            }`}>
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {messages.length < conversation.length && messages.length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                    >
                        <div className="flex gap-1 p-3 bg-white/5 rounded-2xl rounded-bl-none">
                            <div className="w-2 h-2 rounded-full bg-accent-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-2 h-2 rounded-full bg-accent-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-2 h-2 rounded-full bg-accent-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

// Interactive Brief Preview
const BriefPreview = ({ isActive }) => {
    const [showBrief, setShowBrief] = useState(false);
    
    useEffect(() => {
        if (isActive) {
            setShowBrief(false);
            setTimeout(() => setShowBrief(true), 500);
        }
    }, [isActive]);

    return (
        <div className="space-y-3">
            {/* Product input */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-border">
                <ShoppingBag size={18} className="text-purple" />
                <span className="text-sm text-secondary">Block Print Office Kurta - ₹1,299</span>
                <Sparkles size={14} className="text-accent-primary ml-auto" />
            </div>

            {/* Generated brief */}
            <AnimatePresence>
                {showBrief && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-4 rounded-xl bg-gradient-to-br from-accent-primary/10 to-purple/10 border border-accent-primary/20"
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <Zap size={14} className="text-accent-primary" />
                            <span className="text-xs font-semibold text-accent-primary">AI-Generated Brief</span>
                        </div>
                        <h4 className="text-sm font-semibold text-primary mb-2">"3 Ways to Style This Kurta for Office"</h4>
                        <ul className="space-y-2 text-xs text-secondary">
                            <motion.li 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex items-start gap-2"
                            >
                                <Check size={12} className="text-green mt-0.5" />
                                <span>Show morning-to-evening transition</span>
                            </motion.li>
                            <motion.li 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                                className="flex items-start gap-2"
                            >
                                <Check size={12} className="text-green mt-0.5" />
                                <span>Pair with silver oxidized jewelry</span>
                            </motion.li>
                            <motion.li 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 }}
                                className="flex items-start gap-2"
                            >
                                <Check size={12} className="text-green mt-0.5" />
                                <span>Mention comfort + price point</span>
                            </motion.li>
                        </ul>
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between"
                        >
                            <span className="text-xs text-muted">Best posting time: 7-9 PM</span>
                            <span className="text-xs text-accent-primary font-medium">92% predicted engagement</span>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Interactive Analytics Preview
const AnalyticsPreview = ({ isActive }) => {
    const [animatedValues, setAnimatedValues] = useState({ sales: 0, roi: 0, orders: 0 });
    
    useEffect(() => {
        if (isActive) {
            setAnimatedValues({ sales: 0, roi: 0, orders: 0 });
            const timer = setInterval(() => {
                setAnimatedValues(prev => ({
                    sales: prev.sales < 45000 ? prev.sales + 1500 : 45000,
                    roi: prev.roi < 340 ? prev.roi + 12 : 340,
                    orders: prev.orders < 127 ? prev.orders + 4 : 127
                }));
            }, 50);
            return () => clearInterval(timer);
        }
    }, [isActive]);

    return (
        <div className="space-y-3">
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2">
                {[
                    { label: "Revenue", value: `₹${(animatedValues.sales / 1000).toFixed(1)}K`, color: "text-green" },
                    { label: "ROI", value: `${animatedValues.roi}%`, color: "text-accent-primary" },
                    { label: "Orders", value: animatedValues.orders, color: "text-purple" }
                ].map((stat, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/5 border border-border text-center">
                        <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                        <div className="text-xs text-muted">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Mini chart */}
            <div className="p-4 rounded-xl bg-white/5 border border-border">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-secondary">This Week</span>
                    <span className="text-xs text-green flex items-center gap-1">
                        <TrendingUp size={12} /> +24%
                    </span>
                </div>
                <div className="flex items-end gap-1 h-16">
                    {[40, 55, 35, 70, 60, 85, 95].map((height, idx) => (
                        <motion.div
                            key={idx}
                            className="flex-1 bg-gradient-to-t from-accent-primary to-purple rounded-t"
                            initial={{ height: 0 }}
                            animate={{ height: isActive ? `${height}%` : 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        />
                    ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-muted">
                    <span>Mon</span>
                    <span>Sun</span>
                </div>
            </div>

            {/* Top creator */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-accent-primary/10 to-transparent border border-accent-primary/20">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-primary to-purple flex items-center justify-center text-white text-xs font-bold">
                    PS
                </div>
                <div className="flex-1">
                    <div className="text-sm font-medium text-primary">Top Creator: Priya S.</div>
                    <div className="text-xs text-muted">₹18,500 in sales this week</div>
                </div>
                <Heart size={14} className="text-accent-primary" />
            </div>
        </div>
    );
};

// Feature preview component mapping
const FeaturePreview = ({ featureId, isActive }) => {
    switch (featureId) {
        case 'matching': return <MatchingPreview isActive={isActive} />;
        case 'assistant': return <ChatPreview isActive={isActive} />;
        case 'briefs': return <BriefPreview isActive={isActive} />;
        case 'analytics': return <AnalyticsPreview isActive={isActive} />;
        default: return null;
    }
};

export default function Features() {
    const [activeFeature, setActiveFeature] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    // Auto-rotate features
    useEffect(() => {
        if (!isAutoPlaying) return;
        const timer = setInterval(() => {
            setActiveFeature(prev => (prev + 1) % FEATURES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isAutoPlaying]);

    const handleFeatureClick = (idx) => {
        setActiveFeature(idx);
        setIsAutoPlaying(false);
        // Resume auto-play after 10 seconds of inactivity
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    return (
        <section id="features" className="section relative">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8 md:mb-12"
                >
                    <span className="badge mb-4 md:mb-6">
                        <Sparkles size={14} className="mr-2" />
                        How It Works
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-heading px-2">
                        Your AI <span className="gradient-text-animated">growth team</span>
                    </h2>
                    <p className="text-lg md:text-xl lg:text-2xl text-secondary max-w-2xl mx-auto font-light px-4">
                        Four steps to transform your fashion business.
                    </p>
                </motion.div>

                {/* Quick Steps Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12 md:mb-20">
                    {STEPS.map((step, idx) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="relative group"
                            >
                                <div className="p-5 rounded-xl border border-border bg-surface/50 hover:border-accent-primary/30 transition-colors h-full">
                                    <span className="text-2xl font-bold text-border/60 block mb-3">{step.number}</span>
                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-purple flex items-center justify-center mb-3">
                                        <Icon size={16} className="text-white" />
                                    </div>
                                    <h3 className="font-semibold text-primary text-sm mb-1">{step.title}</h3>
                                    <p className="text-xs text-muted">{step.description}</p>
                                </div>
                                {idx < STEPS.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                                        <ArrowRight size={14} className="text-border" />
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Interactive Feature Showcase */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start"
                >
                    {/* Feature Tabs */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="flex-1 h-px bg-border" />
                            <span className="text-xs font-semibold text-muted uppercase tracking-wider">Platform Features</span>
                            <div className="flex-1 h-px bg-border" />
                        </div>

                        {FEATURES.map((feature, idx) => {
                            const Icon = feature.icon;
                            const isActive = activeFeature === idx;
                            
                            return (
                                <motion.button
                                    key={idx}
                                    onClick={() => handleFeatureClick(idx)}
                                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 relative overflow-hidden ${
                                        isActive 
                                            ? 'bg-gradient-to-r from-accent-primary/10 to-purple/5 border border-accent-primary/30' 
                                            : 'border border-border hover:border-accent-primary/20 hover:bg-white/5'
                                    }`}
                                    whileHover={{ x: isActive ? 0 : 5 }}
                                >
                                    {/* Progress bar for active item */}
                                    {isActive && isAutoPlaying && (
                                        <motion.div
                                            className="absolute bottom-0 left-0 h-0.5 bg-accent-primary"
                                            initial={{ width: 0 }}
                                            animate={{ width: '100%' }}
                                            transition={{ duration: 5, ease: 'linear' }}
                                        />
                                    )}

                                    <div className="flex items-start gap-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                                            isActive 
                                                ? `bg-gradient-to-br ${feature.color} shadow-lg` 
                                                : 'bg-white/5 border border-border'
                                        }`}>
                                            <Icon size={22} className={isActive ? 'text-white' : 'text-muted'} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <span className={`text-xs font-semibold uppercase tracking-wider mb-1 block ${
                                                isActive ? 'text-accent-primary' : 'text-muted'
                                            }`}>
                                                {feature.badge}
                                            </span>
                                            <h3 className={`font-semibold mb-2 transition-colors ${
                                                isActive ? 'text-primary' : 'text-secondary'
                                            }`}>
                                                {feature.title}
                                            </h3>
                                            <AnimatePresence>
                                                {isActive && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <p className="text-sm text-secondary mb-3">{feature.description}</p>
                                                        <ul className="space-y-1.5">
                                                            {feature.bullets.map((bullet, i) => (
                                                                <motion.li 
                                                                    key={i}
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: i * 0.1 }}
                                                                    className="flex items-center gap-2 text-sm text-muted"
                                                                >
                                                                    <Check size={14} className="text-green" />
                                                                    {bullet}
                                                                </motion.li>
                                                            ))}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                        <ArrowRight size={16} className={`flex-shrink-0 transition-all ${
                                            isActive ? 'text-accent-primary rotate-0' : 'text-border -rotate-45'
                                        }`} />
                                    </div>
                                </motion.button>
                            );
                        })}

                        {/* CTA */}
                        <motion.a
                            href="#demo"
                            className="flex items-center justify-center gap-2 w-full p-4 mt-4 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-primary/25 transition-all"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Get Started Free
                            <ArrowRight size={18} />
                        </motion.a>
                    </div>

                    {/* Interactive Preview */}
                    <div className="lg:sticky lg:top-24">
                        <motion.div
                            className="p-6 rounded-2xl bg-surface border border-border relative overflow-hidden"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            {/* Window header */}
                            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                                <span className="ml-3 text-xs text-muted font-mono">equator-dashboard</span>
                            </div>

                            {/* Active feature indicator */}
                            <div className="flex items-center gap-2 mb-4">
                                {FEATURES.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleFeatureClick(idx)}
                                        className={`h-1 rounded-full transition-all ${
                                            activeFeature === idx 
                                                ? 'w-8 bg-accent-primary' 
                                                : 'w-4 bg-border hover:bg-accent-primary/50'
                                        }`}
                                    />
                                ))}
                            </div>

                            {/* Preview content */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeFeature}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <FeaturePreview 
                                        featureId={FEATURES[activeFeature].id} 
                                        isActive={true}
                                    />
                                </motion.div>
                            </AnimatePresence>

                            {/* Decorative gradient */}
                            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-accent-primary/20 rounded-full blur-3xl pointer-events-none" />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
