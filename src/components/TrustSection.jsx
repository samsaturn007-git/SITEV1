import { motion } from 'framer-motion';
import { Shield, Lock, CheckCircle, MapPin, ShieldCheck, Globe, Briefcase, Headphones } from 'lucide-react';

export default function TrustSection() {
  const trustPoints = [
    {
      icon: Shield,
      title: "Enterprise-Grade Security",
      description: "Your data is encrypted end-to-end. We follow strict privacy protocols."
    },
    {
      icon: Lock,
      title: "Privacy First",
      description: "Your customer data never leaves your control. Full compliance with data protection laws."
    },
    {
      icon: CheckCircle,
      title: "Verified Creators",
      description: "Every creator is verified before joining the platform. Quality assurance guaranteed."
    },
    {
      icon: MapPin,
      title: "Built in Mumbai",
      description: "For Mumbai fashion businesses. We understand your market, your customers, your challenges."
    }
  ];

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-transparent via-accent-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span 
            className="badge mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Shield size={14} className="mr-2" />
            Trust & Security
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            Built on <span className="hero-title-accent gradient-text-animated">Trust</span> & Transparency
          </h2>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light">
            Your business data is sacred. We treat it that way.
          </p>
        </motion.div>

        {/* Trust Points */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPoints.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent-primary/10 flex items-center justify-center border border-accent-primary/20">
                  <Icon size={28} className="text-accent-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{point.title}</h3>
                <p className="text-sm text-secondary">{point.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap justify-center gap-8 items-center"
        >
          <div className="text-center">
            <div className="glass-panel px-6 py-3 rounded-lg border-white/10 flex items-center gap-2">
              <ShieldCheck size={16} className="text-accent-primary" />
              <span className="text-sm text-secondary">SSL Encrypted</span>
            </div>
          </div>
          <div className="text-center">
            <div className="glass-panel px-6 py-3 rounded-lg border-white/10 flex items-center gap-2">
              <Globe size={16} className="text-accent-primary" />
              <span className="text-sm text-secondary">Made in India</span>
            </div>
          </div>
          <div className="text-center">
            <div className="glass-panel px-6 py-3 rounded-lg border-white/10 flex items-center gap-2">
              <Briefcase size={16} className="text-accent-primary" />
              <span className="text-sm text-secondary">500+ Businesses Trust Us</span>
            </div>
          </div>
          <div className="text-center">
            <div className="glass-panel px-6 py-3 rounded-lg border-white/10 flex items-center gap-2">
              <Headphones size={16} className="text-accent-primary" />
              <span className="text-sm text-secondary">24/7 Support</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
