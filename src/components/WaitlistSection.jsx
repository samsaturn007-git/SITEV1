import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles, Users, Zap, Gift, Clock, Mail } from 'lucide-react';

export default function WaitlistSection() {
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState('business');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call - replace with actual waitlist API
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitted(true);
    setIsLoading(false);
  };

  const benefits = {
    business: [
      { icon: Gift, text: "First 2 months completely FREE" },
      { icon: Zap, text: "Priority onboarding & setup" },
      { icon: Users, text: "Exclusive founder community access" },
      { icon: Clock, text: "Lock in early-bird pricing forever" }
    ],
    creator: [
      { icon: Gift, text: "Priority brand matching from day 1" },
      { icon: Zap, text: "Featured creator spotlight" },
      { icon: Users, text: "Early access to premium brands" },
      { icon: Clock, text: "Founding creator badge & perks" }
    ]
  };

  return (
    <section id="waitlist" className="section relative overflow-hidden bg-gradient-to-b from-background via-accent-soft/30 to-background">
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

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-soft rounded-full text-sm text-accent-primary mb-6 border border-accent-primary/20"
          >
            <Sparkles size={14} className="animate-spin" style={{ animationDuration: '4s' }} />
            <span className="font-medium">Launching Q1 2026</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            Get <span className="hero-title-accent gradient-text-animated">Early Access</span>
          </h2>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light">
            Join 250+ fashion businesses and creators already on the waitlist. Be first to experience AI-powered growth.
          </p>
        </motion.div>

        {/* Waitlist Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="bg-surface border border-border rounded-3xl p-8 md:p-12 shadow-xl"
        >
          {!isSubmitted ? (
            <>
              {/* User Type Toggle */}
              <div className="flex justify-center gap-2 mb-8 p-1.5 bg-background border border-border rounded-full w-fit mx-auto">
                <button
                  onClick={() => setUserType('business')}
                  className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                    userType === 'business'
                      ? 'bg-primary text-surface shadow-lg'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  I'm a Business
                </button>
                <button
                  onClick={() => setUserType('creator')}
                  className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                    userType === 'creator'
                      ? 'bg-primary text-surface shadow-lg'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  I'm a Creator
                </button>
              </div>

              {/* Benefits */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {benefits[userType].map((benefit, idx) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-background/50"
                    >
                      <div className="w-10 h-10 rounded-full bg-accent-soft flex items-center justify-center">
                        <Icon size={18} className="text-accent-primary" />
                      </div>
                      <span className="text-sm font-medium text-primary">{benefit.text}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Email Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-background border border-border focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 outline-none transition-all text-primary placeholder:text-muted"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-cta text-white rounded-xl font-semibold text-lg shadow-lg shadow-cta/30 hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      Join the Waitlist
                      <ArrowRight size={18} />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Trust Elements */}
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-green" />
                  <span>No spam, ever</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-green" />
                  <span>Unsubscribe anytime</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-green" />
                  <span>250+ already joined</span>
                </div>
              </div>
            </>
          ) : (
            /* Success State */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-green/10 flex items-center justify-center"
              >
                <Check size={40} className="text-green" />
              </motion.div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
                You're on the list!
              </h3>
              <p className="text-secondary mb-6 max-w-md mx-auto">
                Thanks for joining! We'll notify you the moment Equator launches. 
                You're now #{Math.floor(Math.random() * 50) + 251} on the waitlist.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-soft rounded-full text-accent-primary text-sm font-medium">
                <Sparkles size={14} />
                Early access benefits secured
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-3 gap-6 text-center"
        >
          <div>
            <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">250+</div>
            <div className="text-sm text-secondary">On Waitlist</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">50+</div>
            <div className="text-sm text-secondary">Pilot Partners</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">Q1 '26</div>
            <div className="text-sm text-secondary">Launch Date</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
