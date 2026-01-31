import { motion } from 'framer-motion';
import { Users, Zap, Shield, Clock, TrendingUp, MessageSquare, Target, Award } from 'lucide-react';

export default function SocialProof() {
  // Platform capabilities - what we're launching with
  const platformStats = [
    { value: "2,000+", label: "Creators in Network", icon: Users, description: "Pre-vetted Mumbai fashion creators ready to collaborate" },
    { value: "24/7", label: "AI Availability", icon: Clock, description: "Your AI sales assistant never sleeps" },
    { value: "80%", label: "Cost Savings", icon: TrendingUp, description: "vs traditional agency retainers" }
  ];

  // What makes Equator different
  const differentiators = [
    {
      icon: Target,
      title: "Conversion-Based Matching",
      description: "Our AI doesn't just count followers. It predicts which creators will actually drive sales for your specific products."
    },
    {
      icon: MessageSquare,
      title: "Hindi-English AI",
      description: "Built for Indian customers. Understands code-mixing, regional context, and local buying behavior naturally."
    },
    {
      icon: Shield,
      title: "Pay for Results",
      description: "No upfront agency fees. You only pay commission on actual sales. Zero risk, pure performance."
    },
    {
      icon: Zap,
      title: "Launch in Minutes",
      description: "Upload your catalog, set preferences, and let AI handle the rest. No technical skills needed."
    }
  ];

  // Early adopter benefits
  const earlyAdopterPerks = [
    "First month completely free",
    "Priority onboarding support",
    "Lock in launch pricing forever",
    "Direct access to founding team"
  ];

  return (
    <section className="section bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto">
        {/* Platform Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {platformStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="text-center p-8 liquid-glass-card group cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon size={20} className="text-accent-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <p className="text-primary font-medium mb-1">{stat.label}</p>
                <p className="text-sm text-secondary">{stat.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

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
            Why Equator
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-heading">
            Built different for <span className="hero-title-accent gradient-text-animated">fashion SMBs</span>
          </h2>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            We're not another generic influencer platform. Equator is purpose-built for Indian fashion businesses.
          </p>
        </motion.div>

        {/* Differentiators Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {differentiators.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="liquid-glass-card p-6 flex gap-4 group cursor-default hover:shadow-lg hover:shadow-accent-primary/10 transition-shadow"
              >
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-primary to-purple flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Icon size={24} className="text-white" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-accent-primary transition-colors">{item.title}</h3>
                  <p className="text-secondary text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Early Adopter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="liquid-glass liquid-glass-glow-pink p-8 md:p-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-primary/15 rounded-full text-accent-primary text-sm font-medium mb-6">
            <Award size={14} />
            Early Adopter Benefits
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-6 font-heading">
            Be among the first to transform your fashion business
          </h3>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {earlyAdopterPerks.map((perk, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-sm text-secondary">{perk}</span>
              </div>
            ))}
          </div>
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-primary to-purple text-white rounded-xl font-semibold shadow-lg shadow-accent-primary/25 hover:shadow-xl hover:shadow-accent-primary/30 transition-all"
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap size={18} />
            </motion.div>
            Start Free Trial
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
