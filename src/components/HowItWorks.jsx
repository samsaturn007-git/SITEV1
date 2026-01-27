import { motion } from 'framer-motion';
import { Upload, Zap, MessageSquare, TrendingUp } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Upload Products",
      description: "Share your product catalog with AI. Equator learns your brand, style, and customer profile.",
      icon: Upload,
      details: [
        "Supports all fashion categories",
        "Automatic brand analysis",
        "Customer demographic learning"
      ]
    },
    {
      number: "02",
      title: "AI-Matched Creators",
      description: "Equator analyzes 10,000+ creators and finds the perfect fit for each product.",
      icon: Zap,
      details: [
        "Personality & audience alignment",
        "Predicted conversion rates",
        "Historical performance data"
      ]
    },
    {
      number: "03",
      title: "AI Handles Everything",
      description: "Automated briefs, customer chats in Hindi/English, collaboration management.",
      icon: MessageSquare,
      details: [
        "Content brief generation",
        "24/7 customer support",
        "Performance optimization"
      ]
    },
    {
      number: "04",
      title: "Watch Revenue Grow",
      description: "Real-time tracking of sales, ROI, and insights. Equator improves every month.",
      icon: TrendingUp,
      details: [
        "Attribution tracking",
        "Real-time analytics",
        "Continuous learning"
      ]
    }
  ];

  return (
    <section id="how-it-works" className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How Equator Works
          </h2>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Four simple steps to transform your fashion business from DIY chaos to AI-powered growth.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`grid md:grid-cols-2 gap-12 items-center ${isEven ? '' : 'md:grid-cols-reverse'}`}>
                  {/* Content */}
                  <div className={isEven ? 'order-1' : 'order-2 md:order-2'}>
                    <div className="flex items-start gap-4 mb-6">
                      <div className="flex-shrink-0">
                        <span className="text-5xl font-bold text-accent-primary/20">{step.number}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-bold mb-3">{step.title}</h3>
                        <p className="text-secondary mb-6">{step.description}</p>
                        <div className="space-y-2">
                          {step.details.map((detail, didx) => (
                            <div key={didx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary"></span>
                              <span className="text-sm text-secondary">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Visual */}
                  <div className={isEven ? 'order-2' : 'order-1 md:order-1'}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: idx * 0.1 + 0.2 }}
                      viewport={{ once: true }}
                      className="glass-panel rounded-2xl p-12 flex items-center justify-center min-h-[300px] border-accent-primary/20 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10"
                    >
                      <div className="text-center">
                        <Icon size={64} className="mx-auto mb-4 text-accent-primary opacity-80" />
                        <p className="text-sm text-secondary">Step {idx + 1}</p>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Connector Line */}
                {idx < steps.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: 100 }}
                    transition={{ duration: 0.6, delay: idx * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                    className="w-0.5 h-20 bg-gradient-to-b from-accent-primary to-transparent mx-auto my-4 hidden md:block"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
