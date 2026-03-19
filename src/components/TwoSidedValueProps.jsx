import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Users, Wallet, Smartphone, Users2, BarChart3, Zap, TrendingUp, Banknote, Star, FileText, CheckCircle, Target, Palette, ArrowRight } from 'lucide-react';
import { getAppLoginUrl } from '../lib/app-url';

export default function TwoSidedValueProps() {
  const [activeTab, setActiveTab] = useState('business');
  const appLoginUrl = getAppLoginUrl();

  const businessValue = [
    {
      title: "80% Cheaper Than Agencies",
      description: "₹5K/month + commission on actual sales. No ad budget needed. No retainer that drains cash while you wait for unclear results.",
      icon: Wallet
    },
    {
      title: "Every DM Answered, 24/7",
      description: "AI handles WhatsApp & Instagram inquiries around the clock—products, pricing, COD, delivery. No customer left waiting.",
      icon: Smartphone
    },
    {
      title: "Authentic Creator Relationships",
      description: "Build a network of creators who genuinely align with your brand. Real endorsements convert better than any ad copy.",
      icon: Users2
    },
    {
      title: "Per-Creator Revenue Attribution",
      description: "Track every sale back to the creator who drove it. See conversion rates, CPA, and true ROI—not vanity metrics.",
      icon: BarChart3
    },
    {
      title: "Live in 48 Hours",
      description: "Upload your catalog, set preferences, and your first creator matches are ready. No onboarding calls, no technical setup.",
      icon: Zap
    },
    {
      title: "First Month Free",
      description: "Full access, zero risk. No credit card required. See real results before you pay a single rupee.",
      icon: TrendingUp
    }
  ];

  const creatorValue = [
    {
      title: "Get Paid for What You Already Do",
      description: "Turn your content into a revenue stream. Earn real commissions on every sale your content drives—not just flat fees.",
      icon: Banknote
    },
    {
      title: "1K+ Followers Is Enough",
      description: "No 10K gatekeeping. Micro-creators with engaged audiences consistently outperform bigger accounts on conversion rate.",
      icon: Star
    },
    {
      title: "Know Exactly What to Create",
      description: "AI-generated briefs with content angles, posting times, and brand guidelines. No more guessing what the brand wants.",
      icon: FileText
    },
    {
      title: "See Every Rupee You Earn",
      description: "8-12% commission on every sale. Real-time earnings dashboard. Automatic payouts on the 5th—no chasing invoices.",
      icon: CheckCircle
    },
    {
      title: "Data That Grows Your Brand",
      description: "See which content types convert, what posting times work, and how your audience responds. Use Equator data to level up everywhere.",
      icon: Target
    },
    {
      title: "Choose Who You Work With",
      description: "Decline brands that don't fit your style. The AI learns your preferences and only sends you relevant opportunities.",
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
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="badge mb-4 md:mb-6">
            Built for Both Sides
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-heading px-2">
            One platform. <span className="hero-title-accent gradient-text-animated">Two sides winning.</span>
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-secondary max-w-2xl mx-auto font-light px-4">
            Brands get sales-driven creators. Creators get brands that pay fairly. AI handles everything in between.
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
              <a href={appLoginUrl} className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-dark font-semibold transition-colors">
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
