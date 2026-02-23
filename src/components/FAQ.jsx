import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Shield, Lock, CheckCircle, MapPin } from 'lucide-react';

export default function FAQ() {
  const [expandedIdx, setExpandedIdx] = useState(null);

  const faqs = [
    {
      q: "How is Equator different from running paid ads or using an ad platform?",
      a: "Ad platforms help you spend money on impressions and clicks. Equator helps you build a creator-driven sales channel where real people promote your products to their engaged audiences. You don't pay for impressions—you pay commission on actual sales. Creator content also has a longer shelf life than ads: a single Instagram reel can drive sales for weeks, while an ad stops the moment your budget runs out."
    },
    {
      q: "How does the AI customer assistant actually work? Is it safe?",
      a: "Equator's AI handles every WhatsApp and Instagram DM your brand receives—product questions, pricing, COD availability, delivery status. It speaks Hindi-English natively (code-switching included), responds in under 10 seconds, and can escalate complex queries to your human team. You maintain full control: review conversations, set guardrails, and override any response. All data is encrypted end-to-end."
    },
    {
      q: "What if creators produce bad content?",
      a: "Every piece goes through your approval before posting. The AI also learns what content performs for your brand over time—matching you with higher-quality creators and generating sharper briefs with each campaign. Poor performers naturally get filtered out by the conversion-based ranking system."
    },
    {
      q: "How do you track which sales came from which creator?",
      a: "Every creator gets a unique tracking link and discount code. When a customer purchases through that link or uses that code, the sale is attributed to that specific creator in real time. You see revenue, conversion rate, cost per acquisition, and true ROI for every creator partnership—no guesswork."
    },
    {
      q: "Do I need 10K followers to join as a creator?",
      a: "No. We accept creators with 1K+ followers. Our data shows micro-creators with authentic, engaged audiences consistently outperform larger accounts on conversion rate. We rank creators by sales generated, not follower count."
    },
    {
      q: "How much can creators actually earn?",
      a: "Typically ₹15,000-₹40,000 monthly, depending on audience quality and engagement rate. You earn 8-12% of every sale you drive. Payments are transparent, tracked in real time, and paid automatically on the 5th of each month."
    },
    {
      q: "How long does it take to see results?",
      a: "Most businesses see first creator-driven sales within 2-3 weeks. The AI improves with every collaboration—optimizing creator selection, brief quality, and posting strategy. By month 3-4, brands typically see 2-3x growth compared to month 1."
    },
    {
      q: "Why not just hire an agency or use an ad automation tool?",
      a: "Agencies charge ₹50K-₹75K/month with vague ROI reports. Ad tools automate your spend but still require you to create content, write copy, and manage budgets. Equator replaces both: AI handles creator discovery, outreach, content briefs, customer conversations, and sales attribution—for ₹5K/month plus commission on results. You pay for outcomes, not promises."
    },
    {
      q: "What if I want to cancel?",
      a: "Cancel anytime. No long-term contracts, no cancellation fees. You only pay commission on sales that actually happened, so there's zero risk."
    },
    {
      q: "Is my data private?",
      a: "Yes. All data is encrypted in transit and at rest. We comply with India's DPDP Act. You own your data—export it anytime, and we'll delete everything within 30 days if you leave."
    }
  ];

  return (
    <section id="faq" className="section relative overflow-hidden bg-gradient-to-br from-neutral-900 via-black to-[#1a0510]">
      {/* Static Background Pattern with Multiple Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-accent-primary/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-purple/25 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-purple/15 via-accent-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-bl from-teal/15 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-gradient-to-tr from-orange/12 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-2/3 right-1/4 w-[350px] h-[350px] bg-gradient-to-tl from-accent-secondary/15 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="badge mb-4 md:mb-6">
            <HelpCircle size={14} className="mr-2" />
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 font-heading px-2">
            <span className="gradient-text-animated">Frequently</span> Asked Questions
          </h2>
          <p className="body-lg px-4">
            Everything you need to know about Equator
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-2 sm:space-y-3">
          {faqs.map((item, idx) => {
            const isExpanded = expandedIdx === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                className="liquid-glass-card overflow-hidden group"
              >
                <button
                  onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between hover:bg-white/5 transition-all duration-200 text-left"
                >
                  <span className={`font-semibold pr-3 sm:pr-4 text-sm sm:text-base transition-colors duration-200 ${isExpanded ? 'text-accent-primary' : 'text-primary'}`}>
                    {item.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex-shrink-0 ${isExpanded ? 'text-accent-primary' : 'text-muted'}`}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="px-6 pb-5 text-secondary leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Help CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          className="text-center mt-12 liquid-glass liquid-glass-glow-pink p-8"
        >
          <p className="text-primary font-semibold mb-2">Still have questions?</p>
          <p className="text-secondary text-sm mb-4">Can't find the answer you're looking for? Reach out to our team.</p>
          <a href="mailto:equator735@gmail.com" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-surface rounded-full font-semibold text-sm hover:bg-secondary transition-colors">
            Contact support
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Shield, title: "Data Security", desc: "End-to-end encryption" },
            { icon: Lock, title: "Privacy First", desc: "Your data stays yours" },
            { icon: CheckCircle, title: "Verified Creators", desc: "Quality guaranteed" },
            { icon: MapPin, title: "Starting in Mumbai", desc: "Expanding across India" }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-accent-primary/10 flex items-center justify-center border border-accent-primary/20">
                  <Icon size={20} className="text-accent-primary" />
                </div>
                <h4 className="text-sm font-semibold text-primary mb-1">{item.title}</h4>
                <p className="text-xs text-muted">{item.desc}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
