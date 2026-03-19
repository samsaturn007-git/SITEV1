import { motion } from 'framer-motion';
import { ArrowRight, Shield, Check, Zap, Sparkles } from 'lucide-react';
import { getAppLoginUrl } from '../lib/app-url';

export default function FinalCTA() {
  const appLoginUrl = getAppLoginUrl();

  return (
    <section id="demo" className="section relative overflow-hidden bg-gradient-to-br from-neutral-900 via-black to-[#1a0510]">
      {/* Static Background Pattern with Multiple Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-accent-primary/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-purple/25 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-purple/15 via-accent-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-bl from-teal/15 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-gradient-to-tr from-orange/12 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-2/3 right-1/4 w-[350px] h-[350px] bg-gradient-to-tl from-accent-secondary/15 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          className="text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm rounded-full text-sm text-white mb-8 border border-white/20">
            <Sparkles size={14} />
            <span className="font-medium">Start growing today</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight font-heading px-2">
            Stop paying for <span className="hero-title-accent">impressions.</span>
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>Start paying for sales.
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-8 sm:mb-12 font-light px-4">
            Creators who convert. AI that never sleeps. Attribution you can trust. Your first month is on us.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-10 px-4">
            <a
              href={appLoginUrl}
              className="urgency-pulse w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-base sm:text-lg btn-galactic"
            >
              Get Started Now
              <ArrowRight size={18} />
            </a>
            <a
              href="/contact"
              className="btn-magnetic-enhanced w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-full font-semibold text-base sm:text-lg hover:bg-white/20 transition-all"
            >
              Book a Demo
            </a>
          </div>

          {/* Trust Elements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, margin: "0px 0px 200px 0px" }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-6 text-sm text-white/80 px-4"
          >
            <div className="flex items-center gap-2">
              <Check size={16} className="text-white" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-white" />
              <span>First month free</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-white" />
              <span>Cancel anytime</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Value Props Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          className="mt-16 grid grid-cols-3 gap-4"
        >
          {[Zap, Shield, Sparkles].map((Icon, idx) => {
            const stats = [
              { number: "24/7", label: "AI Customer Support" },
              { number: "80%", label: "Cheaper Than Agencies" },
              { number: "2,000+", label: "Verified Creators" }
            ];
            return (
              <div
                key={idx}
                className="rounded-xl p-6 text-center bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <div className="flex justify-center mb-2">
                  <Icon size={20} className="text-white/80" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stats[idx].number}</div>
                <div className="text-xs text-white/60">{stats[idx].label}</div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
