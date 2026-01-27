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
      title: "Keep Growing",
      description: "AI improves monthly. Month 6 results >> Month 1. Compounding growth.",
      icon: TrendingUp
    }
  ];

  const creatorValue = [
    {
      title: "Consistent Monthly Earnings",
      description: "₹15K-₹40K monthly. No more feast/famine cycles from algorithm changes.",
      icon: Banknote
    },
    {
      title: "1K+ Followers Welcome",
      description: "No gatekeeping. We believe in emerging talent. Authentic beats inflated.",
      icon: Star
    },
    {
      title: "Perfect Brief. Every Time.",
      description: "Detailed content direction based on what actually converts. Feel confident.",
      icon: FileText
    },
    {
      title: "Transparent Payments",
      description: "60-70% commission. See exactly what you earned. Automatic on 5th of month.",
      icon: CheckCircle
    },
    {
      title: "Learn What Converts",
      description: "Real data on what content resonates. Grow your personal brand stronger.",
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
          className="text-center mb-12"
        >
          <motion.span 
            className="badge mb-6"
            whileHover={{ scale: 1.05 }}
          >
            Built for Both Sides
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            Built to power <span className="hero-title-accent gradient-text-animated">revenue heroes</span> like you
          </h2>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light">
            Equator creates real value for both businesses and creators. That's how networks grow.
          </p>
        </motion.div>

        {/* Tab Buttons - Amplemarket style */}
        <div className="flex justify-center gap-2 mb-12 p-1.5 bg-background border border-border rounded-full w-fit mx-auto">
          <motion.button
            onClick={() => setActiveTab('business')}
            className={`px-6 py-3 rounded-full font-semibold text-sm transition-all flex items-center gap-2 ${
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
            className={`px-6 py-3 rounded-full font-semibold text-sm transition-all flex items-center gap-2 ${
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(activeTab === 'business' ? businessValue : creatorValue).map((value, idx) => {
                const IconComponent = value.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="p-6 rounded-2xl bg-surface border border-border hover:border-accent-primary/30 hover:shadow-lg transition-all group"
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
              <a href="#" className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-dark font-semibold transition-colors">
                Explore {activeTab === 'business' ? 'Seller' : 'Creator'} solutions
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
