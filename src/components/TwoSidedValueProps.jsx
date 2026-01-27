import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Users, Wallet, Smartphone, Users2, BarChart3, Zap, TrendingUp, Banknote, Star, FileText, CheckCircle, Target, Palette } from 'lucide-react';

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
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Designed for Both Sides
          </h2>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Equator creates real value for both businesses and creators. That's how networks grow.
          </p>
        </motion.div>

        {/* Tab Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <motion.button
            onClick={() => setActiveTab('business')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'business'
                ? 'bg-accent-primary text-black shadow-lg shadow-accent-primary/50'
                : 'glass-panel border-white/10 text-secondary hover:border-white/30'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingBag className="inline mr-2" size={20} />
            For Businesses
          </motion.button>
          <motion.button
            onClick={() => setActiveTab('creator')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'creator'
                ? 'bg-accent-primary text-black shadow-lg shadow-accent-primary/50'
                : 'glass-panel border-white/10 text-secondary hover:border-white/30'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Users className="inline mr-2" size={20} />
            For Creators
          </motion.button>
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid md:grid-cols-3 gap-6">
            {(activeTab === 'business' ? businessValue : creatorValue).map((value, idx) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`glass-panel rounded-2xl p-8 border-white/10 hover:border-white/30 transition-all group bg-gradient-to-br ${
                    activeTab === 'business'
                      ? 'from-accent-primary/10 to-accent-secondary/10'
                      : 'from-accent-rose/10 to-pink-500/10'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-accent-primary/10 flex items-center justify-center mb-4">
                    <IconComponent size={24} className="text-accent-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{value.title}</h3>
                  <p className="text-secondary text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-secondary mb-6">
            {activeTab === 'business' 
              ? "Ready to transform your fashion business?" 
              : "Ready to earn consistently while creating?"}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-lg bg-accent-primary text-black font-semibold shadow-lg shadow-accent-primary/50 hover:shadow-xl hover:shadow-accent-primary/60 transition-all"
          >
            {activeTab === 'business' ? 'Start Free Trial' : 'Join as Creator'}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
