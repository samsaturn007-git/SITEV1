import { motion } from 'framer-motion';
import { Upload, Zap, MessageSquare, TrendingUp, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Upload Products",
      description: "AI learns your brand DNA in minutes. Share your product catalog and Equator understands your style, audience, and goals.",
      icon: Upload,
      color: "from-accent-primary to-purple"
    },
    {
      number: "02",
      title: "Auto-Match Creators",
      description: "AI finds perfect influencer fits based on conversion probability. No more guessing—data-driven matching.",
      icon: Zap,
      color: "from-purple to-teal"
    },
    {
      number: "03",
      title: "AI Handles Everything",
      description: "Content briefs, customer conversations, optimization. Your AI team works 24/7 so you don't have to.",
      icon: MessageSquare,
      color: "from-teal to-green"
    },
    {
      number: "04",
      title: "Watch Revenue Grow",
      description: "Transparent tracking, continuous improvement. Real-time analytics show exactly what's working.",
      icon: TrendingUp,
      color: "from-green to-accent-primary"
    }
  ];

  return (
    <section id="how-it-works" className="section bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span 
            className="badge mb-6"
            whileHover={{ scale: 1.05 }}
          >
            How It Works
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            Meet Your <span className="hero-title-accent gradient-text-animated">AI Growth Team</span>
          </h2>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light">
            Four simple steps to transform your fashion business from DIY chaos to AI-powered growth.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="bg-background rounded-2xl p-6 border border-border hover:border-accent-primary/30 hover:shadow-lg transition-all h-full">
                  {/* Step number */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl font-bold text-border">{step.number}</span>
                  </div>
                  
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-semibold text-primary mb-2">{step.title}</h3>
                  <p className="text-sm text-secondary leading-relaxed">{step.description}</p>
                </div>
                
                {/* Arrow connector (except last) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight size={20} className="text-border" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="#" className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-dark font-semibold transition-colors">
            See detailed walkthrough
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
