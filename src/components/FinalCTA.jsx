import { motion } from 'framer-motion';
import { ArrowRight, Shield, CreditCard, Rocket } from 'lucide-react';
import logoImage from '../assets/eq_image.jpeg';

export default function FinalCTA() {
  return (
    <section className="section relative overflow-hidden bg-primary">
      {/* Background glow */}
      <div className="glow-pink top-[-20%] left-[30%] absolute opacity-30" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Logo */}
          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            src={logoImage}
            alt="Equator"
            className="h-20 w-auto mx-auto mb-8 logo-glow"
          />

          <h2 className="heading-xl text-surface mb-6">
            Stop Losing Sales.
            <br />
            <span className="text-accent-primary">
              Start Growing.
            </span>
          </h2>
          <p className="body-lg text-surface/70 max-w-2xl mx-auto mb-10">
            Join 500+ Mumbai fashion businesses using AI to grow beyond their neighborhood. Your competitors are already here.
          </p>

          {/* Email Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-md mx-auto mb-8"
          >
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 rounded-xl bg-surface/10 border border-surface/20 text-surface placeholder-surface/50 focus:outline-none focus:border-accent-primary transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-accent whitespace-nowrap flex items-center gap-2"
              >
                Get Early Access <Rocket size={16} />
              </motion.button>
            </div>
          </motion.div>

          {/* Trust Elements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-6 text-sm text-surface/60"
          >
            <div className="flex items-center gap-2">
              <CreditCard size={16} className="text-accent-primary" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-accent-primary" />
              <span>First month free</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span>Live in Mumbai</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-3 gap-4"
        >
          {[
            { number: "₹12 Cr+", label: "Sales Generated" },
            { number: "500+", label: "Active Businesses" },
            { number: "2,000+", label: "Creators Earning" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="rounded-xl p-6 text-center bg-surface/10 border border-surface/20 hover:border-accent-primary/50 transition-all"
            >
              <div className="text-2xl md:text-3xl font-bold text-accent-primary mb-1">{stat.number}</div>
              <div className="text-xs text-surface/60">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
