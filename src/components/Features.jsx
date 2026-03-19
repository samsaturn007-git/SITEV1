import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Users2, Zap, BarChart3, MessageSquare, Sparkles, Check, ArrowRight, Upload, TrendingUp, Star, ShoppingBag, Heart } from 'lucide-react';
import { getAppLoginUrl } from '../lib/app-url';

// Quick process steps
const STEPS = [
    { number: "01", title: "Upload Your Catalog", description: "AI maps your brand DNA, products, and audience", icon: Upload },
    { number: "02", title: "AI Finds Your Creators", description: "Matched by conversion data, not vanity metrics", icon: Users2 },
    { number: "03", title: "Autopilot Activates", description: "Briefs sent, DMs answered, campaigns live", icon: MessageSquare },
    { number: "04", title: "Track Every Rupee", description: "Per-creator sales attribution in real time", icon: TrendingUp }
];

const FEATURES = [
    {
        id: 'matching',
        badge: "AI Matching",
        title: "Matched by Conversions, Not Followers",
        description: "Most platforms rank creators by reach. Ours ranks by revenue generated. Our algorithm scores 2,000+ verified creators on actual sales performance, audience overlap, and brand fit.",
        bullets: [
            "Conversion-first scoring algorithm",
            "Micro-creators (1K+) outperform macro on ROI",
            "Brand DNA analysis for authentic partnerships"
        ],
        icon: Brain,
        color: "from-accent-primary to-purple"
    },
    {
        id: 'assistant',
        badge: "24/7 AI Assistant",
        title: "Every DM Answered. Every Sale Captured.",
        description: "Your customers message at midnight. On Sundays. During festivals. Equator's AI handles every WhatsApp and Instagram inquiry instantly—product questions, pricing, COD, delivery—in the language your customers actually speak.",
        bullets: [
            "Sub-10-second response time",
            "Native Hindi-English code-switching",
            "Smart escalation to your team when needed"
        ],
        icon: MessageSquare,
        color: "from-purple to-accent-secondary"
    },
    {
        id: 'briefs',
        badge: "Smart Briefs",
        title: "Creators Get a Script, Not a Guessing Game",
        description: "No more back-and-forth. AI generates detailed content briefs with predicted engagement, optimal posting times, and brand-safe talking points—so creators know exactly what to make and when to post.",
        bullets: [
            "Engagement-predicted content angles",
            "Posting time optimization by audience",
            "Brand voice guardrails built in"
        ],
        icon: Zap,
        color: "from-accent-secondary to-accent-primary"
    },
    {
        id: 'analytics',
        badge: "Revenue Attribution",
        title: "Every Sale Traced to the Creator Who Earned It",
        description: "No guesswork. No vanity dashboards. See which creator drove which sale, their conversion rate, cost per acquisition, and true ROI—all in real time. The AI uses this data to get smarter every week.",
        bullets: [
            "Per-creator revenue tracking",
            "Cost per acquisition by campaign",
            "Self-optimizing creator recommendations"
        ],
        icon: BarChart3,
        color: "from-accent-primary to-purple"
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
        { type: 'customer', text: "Hi, is this product available for delivery?" },
        { type: 'ai', text: "Yes! We deliver across the city. Free delivery on orders above ₹500. What area are you in?" },
        { type: 'customer', text: "What about COD?" },
        { type: 'ai', text: "COD available! ₹49 extra. I can place the order now - just confirm your address." }
    ];

    useEffect(() => {
        if (isActive) {
            setMessages([]);
            const timers = [];
            conversation.forEach((msg, idx) => {
                const timer = setTimeout(() => {
                    setMessages(prev => [...prev, msg]);
                }, (idx + 1) * 800);
                timers.push(timer);
            });
            return () => {
                timers.forEach(timer => clearTimeout(timer));
            };
        }
    }, [isActive]);

    return (
        <div className="space-y-3">
            {/* Chat header */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-border">
                <div className="w-8 h-8 rounded-full bg-accent-primary flex items-center justify-center">
                    <MessageSquare size={14} className="text-white" />
                </div>
                <div className="flex-1">
                    <div className="text-sm font-medium text-primary">Equator AI</div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse" />
                        <span className="text-xs text-accent-secondary">Always online</span>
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
                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.type === 'ai'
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
                <span className="text-sm text-secondary">Artisan Coffee Blend - ₹899</span>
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
                        <h4 className="text-sm font-semibold text-primary mb-2">"Morning Routine with Premium Coffee"</h4>
                        <ul className="space-y-2 text-xs text-secondary">
                            <motion.li
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex items-start gap-2"
                            >
                                <Check size={12} className="text-accent-primary mt-0.5" />
                                <span>Show brewing process & aroma</span>
                            </motion.li>
                            <motion.li
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                                className="flex items-start gap-2"
                            >
                                <Check size={12} className="text-accent-primary mt-0.5" />
                                <span>Highlight local sourcing story</span>
                            </motion.li>
                            <motion.li
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 }}
                                className="flex items-start gap-2"
                            >
                                <Check size={12} className="text-accent-primary mt-0.5" />
                                <span>Emphasize quality + value</span>
                            </motion.li>
                        </ul>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between"
                        >
                            <span className="text-xs text-muted">Best posting time: 7-9 AM</span>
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
                    { label: "Revenue", value: `₹${(animatedValues.sales / 1000).toFixed(1)}K`, color: "text-accent-primary" },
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
                    <span className="text-xs text-accent-primary flex items-center gap-1">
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
    const appLoginUrl = getAppLoginUrl();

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
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                    className="text-center mb-8 md:mb-12"
                >
                    <span className="badge mb-4 md:mb-6">
                        <Sparkles size={14} className="mr-2" />
                        How It Works
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-heading px-2">
                        Your AI <span className="gradient-text-animated">creator ops team</span>
                    </h2>
                    <p className="text-lg md:text-xl lg:text-2xl text-secondary max-w-2xl mx-auto font-light px-4">
                        From discovery to revenue—four steps, fully automated.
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
                                viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                                className="relative group"
                            >
                                <div className="p-5 rounded-xl border border-border bg-surface/50 hover:border-accent-primary/30 transition-colors h-full">
                                    <span className="text-2xl font-bold text-white/80 block mb-3">{step.number}</span>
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
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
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
                                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 relative overflow-hidden ${isActive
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
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${isActive
                                            ? `bg-gradient-to-br ${feature.color} shadow-lg`
                                            : 'bg-white/5 border border-border'
                                            }`}>
                                            <Icon size={22} className={isActive ? 'text-white' : 'text-muted'} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <span className={`text-xs font-semibold uppercase tracking-wider mb-1 block ${isActive ? 'text-accent-primary' : 'text-muted'
                                                }`}>
                                                {feature.badge}
                                            </span>
                                            <h3 className={`font-semibold mb-2 transition-colors ${isActive ? 'text-primary' : 'text-secondary'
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
                                                                    <Check size={14} className="text-accent-primary" />
                                                                    {bullet}
                                                                </motion.li>
                                                            ))}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                        <ArrowRight size={16} className={`flex-shrink-0 transition-all ${isActive ? 'text-accent-primary rotate-0' : 'text-border -rotate-45'
                                            }`} />
                                    </div>
                                </motion.button>
                            );
                        })}

                        {/* CTA */}
                        <motion.a
                            href={appLoginUrl}
                            className="flex items-center justify-center gap-2 w-full p-4 mt-4 rounded-full font-semibold btn-galactic"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Get Started Now
                            <ArrowRight size={18} />
                        </motion.a>
                    </div>

                    {/* Interactive Preview */}
                    <div className="lg:sticky lg:top-24">
                        <motion.div
                            className="p-6 rounded-2xl bg-surface border border-border relative overflow-hidden"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                        >
                            {/* Window header */}
                            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-amber-400" />
                                <div className="w-3 h-3 rounded-full bg-accent-primary" />
                                <span className="ml-3 text-xs text-muted font-mono">equator-dashboard</span>
                            </div>

                            {/* Active feature indicator */}
                            <div className="flex items-center gap-2 mb-4">
                                {FEATURES.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleFeatureClick(idx)}
                                        className={`h-1 rounded-full transition-all ${activeFeature === idx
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
