import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, Users, MessageSquare, TrendingUp, Camera, FileText, Clock } from 'lucide-react';

export default function InteractiveDemo() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      icon: Upload,
      title: "Upload Your Product",
      description: "Share a product photo and AI extracts style, target audience, and pricing tier."
    },
    {
      id: 1,
      icon: Sparkles,
      title: "AI Analyzes Your Brand",
      description: "Equator learns your aesthetic, customer demographics, and competitive positioning."
    },
    {
      id: 2,
      icon: Users,
      title: "View Matched Creators",
      description: "See AI-recommended creators with predicted engagement and conversion rates."
    },
    {
      id: 3,
      icon: MessageSquare,
      title: "AI-Generated Brief",
      description: "Get a detailed content brief with shots, captions, and posting recommendations."
    },
    {
      id: 4,
      icon: TrendingUp,
      title: "Track Performance",
      description: "Real-time dashboard showing sales, ROI, and creator performance metrics."
    }
  ];

  return (
    <section className="section relative">
      <div className="max-w-6xl mx-auto">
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
            <Sparkles size={14} className="mr-2" />
            Interactive Demo
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            See Equator <span className="hero-title-accent gradient-text-animated">in Action</span>
          </h2>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light">
            Experience how AI transforms your fashion business in 5 simple steps.
          </p>
        </motion.div>

        {/* Interactive Demo */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Steps Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              
              return (
                <motion.button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  whileHover={{ x: 10 }}
                  className={`w-full text-left p-4 rounded-xl transition-all flex items-start gap-4 ${
                    isActive 
                      ? 'liquid-glass liquid-glass-glow-pink' 
                      : 'hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isActive ? 'bg-gradient-to-r from-accent-primary to-purple text-white' : 'bg-white/10'
                  }`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className={`font-semibold mb-1 ${isActive ? 'text-primary' : 'text-secondary'}`}>
                      {step.title}
                    </h3>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-sm text-secondary"
                      >
                        {step.description}
                      </motion.p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Demo Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-panel rounded-2xl p-8 min-h-[400px] border-white/10 bg-gradient-to-br from-accent-primary/5 to-accent-secondary/5"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col items-center justify-center text-center"
              >
                {activeStep === 0 && (
                  <div className="space-y-6">
                    <div className="w-32 h-32 mx-auto border-2 border-dashed border-white/30 rounded-xl flex items-center justify-center hover:border-accent-primary/50 transition-colors cursor-pointer">
                      <Upload size={32} className="text-secondary" />
                    </div>
                    <p className="text-secondary">Drag & drop a product image</p>
                    <div className="flex gap-2 justify-center flex-wrap">
                      {['Kurta', 'Saree', 'Western', 'Accessories'].map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs bg-white/10 rounded-full text-secondary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeStep === 1 && (
                  <div className="space-y-6 w-full">
                    <div className="text-left space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-secondary">Style Detection</span>
                        <span className="text-accent-primary text-sm">Contemporary Ethnic</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '85%' }}
                          transition={{ duration: 1 }}
                          className="h-full bg-accent-primary rounded-full"
                        />
                      </div>
                    </div>
                    <div className="text-left space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-secondary">Target Audience</span>
                        <span className="text-accent-primary text-sm">Women 25-40</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '92%' }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-accent-primary rounded-full"
                        />
                      </div>
                    </div>
                    <div className="text-left space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-secondary">Price Tier</span>
                        <span className="text-accent-primary text-sm">Mid-Premium</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '78%' }}
                          transition={{ duration: 1, delay: 0.4 }}
                          className="h-full bg-accent-primary rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
                
                {activeStep === 2 && (
                  <div className="space-y-4 w-full">
                    {[
                      { name: 'Ananya S.', followers: '12.4K', match: '94%', avatar: 'A' },
                      { name: 'Zara K.', followers: '8.2K', match: '89%', avatar: 'Z' },
                      { name: 'Priya M.', followers: '15.1K', match: '85%', avatar: 'P' }
                    ].map((creator, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-primary font-bold">
                            {creator.avatar}
                          </div>
                          <div className="text-left">
                            <p className="font-semibold text-sm">{creator.name}</p>
                            <p className="text-xs text-secondary">{creator.followers} followers</p>
                          </div>
                        </div>
                        <span className="text-accent-primary font-bold">{creator.match}</span>
                      </motion.div>
                    ))}
                  </div>
                )}
                
                {activeStep === 3 && (
                  <div className="text-left space-y-4 w-full">
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Camera size={14} className="text-accent-primary" /> Shot List</h4>
                      <ul className="text-xs text-secondary space-y-1">
                        <li>• Full-length outfit shot (natural lighting)</li>
                        <li>• Close-up of fabric texture/embroidery</li>
                        <li>• Lifestyle shot in ethnic setting</li>
                      </ul>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><FileText size={14} className="text-accent-primary" /> Caption Template</h4>
                      <p className="text-xs text-secondary">"When tradition meets modern comfort... [Product benefit] #FashionTrends #EthnicWear"</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Clock size={14} className="text-accent-primary" /> Best Posting Time</h4>
                      <p className="text-xs text-secondary">Wednesday 7:30 PM IST (Peak engagement predicted)</p>
                    </div>
                  </div>
                )}
                
                {activeStep === 4 && (
                  <div className="w-full space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-accent-primary">₹47,200</p>
                        <p className="text-xs text-secondary">Revenue This Week</p>
                      </div>
                      <div className="bg-white/5 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-green-400">+34%</p>
                        <p className="text-xs text-secondary">vs Last Week</p>
                      </div>
                    </div>
                    <div className="h-20 flex items-end gap-1">
                      {[30, 45, 60, 40, 80, 65, 90].map((height, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex-1 rounded-t bg-gradient-to-t from-accent-primary to-accent-warm"
                        />
                      ))}
                    </div>
                    <p className="text-xs text-secondary text-center">Daily sales trend (last 7 days)</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
