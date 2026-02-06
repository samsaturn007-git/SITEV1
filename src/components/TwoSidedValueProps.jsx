import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Users, Wallet, Smartphone, Users2, BarChart3, Zap, TrendingUp, Banknote, Star, FileText, CheckCircle, Target, Palette, ArrowRight } from 'lucide-react';

export default function TwoSidedValueProps() {
  const [activeTab, setActiveTab] = useState('business');

  const businessValue = [
    {
      title: "80% Cost Savings",
      description: "Replace ₹75K/month agencies with ₹5K AI + commission. Pay only for results.",
      icon: Wallet
    },
    {
      title: "Never Miss a Customer",
      description: "24/7 AI handles every WhatsApp & Instagram inquiry. No more lost sales.",
      icon: Smartphone
    },
    {
      title: "Build Real Brand Presence",
      description: "Create lasting relationships with authentic creators in your niche.",
      icon: Users2
    },
    {
      title: "Real ROI Transparency",
      description: "Know exactly which creator drove which sale. No guesswork, pure data.",
      icon: BarChart3
    },
    {
      title: "Get Started in Minutes",
      description: "Upload products, set preferences. AI handles the rest. No technical skills needed.",
      icon: Zap
    },
    {
      title: "First Month Free",
      description: "Try everything risk-free. No credit card required to start.",
      icon: TrendingUp
    }
  ];

  const creatorValue = [
    {
      title: "Earn From Your Content",
      description: "Get paid for creating content you're already making. Real commissions on sales.",
      icon: Banknote
    },
    {
      title: "1K+ Followers Welcome",
      description: "No gatekeeping. We believe in emerging talent. Authentic beats inflated.",
      icon: Star
    },
    {
      title: "Perfect Brief. Every Time.",
      description: "Detailed content direction so you know exactly what to create. No guesswork.",
      icon: FileText
    },
    {
      title: "Transparent Payments",
      description: "Earn 8-12% of every sale you drive. See exactly what you earned. Automatic monthly payments.",
      icon: CheckCircle
    },
    {
      title: "Learn What Converts",
      description: "Get real data on what content performs. Grow your personal brand stronger.",
      icon: Target
    },
    {
      title: "Flexibility & Control",
      description: "Decline brands that don't fit you. AI learns your preferences.",
      icon: Palette
    }
  ];

  return (
    <section className="section relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="badge mb-4 md:mb-6">
            Built for Both Sides
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-heading px-2">
            Revolutionizing <span className="hero-title-accent gradient-text-animated">business marketing</span> at scale
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-secondary max-w-2xl mx-auto font-light px-4">
            Empowering brands and businesses to grow through AI-powered creator partnerships.
          </p>
        </motion.div>

        {/* Tab Buttons - Amplemarket style */}
        <div className="flex justify-center gap-1 sm:gap-2 mb-8 md:mb-12 p-1 sm:p-1.5 bg-background border border-border rounded-full w-fit mx-auto">
          <motion.button
            onClick={() => setActiveTab('business')}
            className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5 sm:gap-2 ${
              activeTab === 'business'
                ? 'bg-primary text-surface shadow-lg'
                : 'text-secondary hover:text-primary'
            }`}
            whileHover={{ scale: activeTab === 'business' ? 1 : 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ShoppingBag size={16} />
            Sellers
          </motion.button>
          <motion.button
            onClick={() => setActiveTab('creator')}
            className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5 sm:gap-2 ${
              activeTab === 'creator'
                ? 'bg-primary text-surface shadow-lg'
                : 'text-secondary hover:text-primary'
            }`}
            whileHover={{ scale: activeTab === 'creator' ? 1 : 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Users size={16} />
            Creators
          </motion.button>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {(activeTab === 'business' ? businessValue : creatorValue).map((value, idx) => {
                const IconComponent = value.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="liquid-glass-card p-4 sm:p-6 group"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      activeTab === 'business' 
                        ? 'bg-accent-soft' 
                        : 'bg-purple-soft'
                    }`}>
                      <IconComponent size={24} className={
                        activeTab === 'business' 
                          ? 'text-accent-primary' 
                          : 'text-purple'
                      } />
                    </div>
                    <h3 className="text-lg font-semibold text-primary mb-2">{value.title}</h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
            
            {/* CTA for each tab */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center mt-10"
            >
              <a href="/contact" className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-dark font-semibold transition-colors">
                Get started as {activeTab === 'business' ? 'a Seller' : 'a Creator'}
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
