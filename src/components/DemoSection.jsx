import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles, Play, Calendar, MessageSquare, Users, Zap } from 'lucide-react';

export default function DemoSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const demoFeatures = [
    {
      icon: Users,
      title: "AI Creator Matching",
      description: "See how our algorithm finds perfect creator matches for your brand"
    },
    {
      icon: MessageSquare,
      title: "24/7 AI Sales Assistant",
      description: "Watch our AI handle customer inquiries in Hindi-English naturally"
    },
    {
      icon: Zap,
      title: "Smart Content Briefs",
      description: "Experience AI-generated content directions that convert"
    }
  ];

  return (
    <section id="demo" className="section relative overflow-hidden bg-gradient-to-b from-background via-accent-soft/20 to-background">
      {/* Background Elements - CSS animations for performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-primary/10 rounded-full blur-3xl animate-[breathe_12s_ease-in-out_infinite]"
          style={{ willChange: 'transform' }}
        />
        <div 
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple/10 rounded-full blur-3xl animate-[breathe_15s_ease-in-out_infinite_reverse]"
          style={{ willChange: 'transform' }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="badge mb-6">
            <Sparkles size={14} className="mr-2" />
            See It In Action
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            Experience <span className="hero-title-accent gradient-text-animated">Equator AI</span>
          </h2>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light">
            Watch how Equator helps fashion businesses automate growth and connect with creators who drive real sales.
          </p>
        </motion.div>

        {/* Demo Video Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="liquid-glass liquid-glass-glow-pink p-2 mb-12"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-accent-primary/10 via-purple/10 to-teal/10">
            {/* Placeholder for demo video */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-lg flex items-center justify-center shadow-2xl group mb-4"
              >
                <Play size={32} className="text-accent-primary ml-1 group-hover:scale-110 transition-transform" />
              </motion.button>
              <p className="text-secondary text-lg">Watch 2-minute Demo</p>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent-primary/60"></div>
              <div className="w-3 h-3 rounded-full bg-purple/60"></div>
              <div className="w-3 h-3 rounded-full bg-teal/60"></div>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {demoFeatures.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="liquid-glass-card p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-primary/20 to-purple/20 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-accent-primary" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{feature.title}</h3>
                <p className="text-secondary text-sm">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="liquid-glass p-8 md:p-12 inline-block">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 font-heading">Ready to transform your business?</h3>
            <p className="text-secondary mb-6 max-w-xl">
              Start your free trial today. No credit card required. See results in your first week.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#pricing"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-primary to-purple text-white rounded-xl font-semibold shadow-lg shadow-accent-primary/25 hover:shadow-xl transition-all"
              >
                <Sparkles size={18} />
                Start Free Trial
                <ArrowRight size={18} />
              </motion.a>
              
              <motion.a
                href="mailto:hello@equator.ai"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="liquid-glass-btn inline-flex items-center justify-center gap-2 px-8 py-4 text-primary font-semibold"
              >
                <Calendar size={18} />
                Book a Demo Call
              </motion.a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-muted">
              <span className="flex items-center gap-2">
                <Check size={16} className="text-green-500" />
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-green-500" />
                Setup in 5 minutes
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-green-500" />
                Cancel anytime
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
