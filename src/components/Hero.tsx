import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-secondary/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-accent/10 text-brand-accent text-sm font-medium mb-8 border border-brand-accent/20"
          >
            <Sparkles size={16} />
            <span>Elevating Success through Innovation</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8"
          >
            Strategic Solutions for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-secondary italic">Modern Enterprise</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Museibov’s Company delivers premium tech-led strategies that transform businesses. 
            We blend high-end design with conversion-focused engineering to propel your vision forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white rounded-xl font-semibold hover:bg-brand-primary/90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-brand-primary/10 hover:shadow-brand-primary/20 hover:-translate-y-0.5">
              Get Started
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-brand-primary border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-all hover:-translate-y-0.5">
              View Our Work
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-20 pt-12 border-t border-gray-100"
          >
            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-8">Trusted by Global Leaders</p>
            <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-40 hover:grayscale-0 transition-all duration-700">
              {/* Using text-based placeholders for logos as per standard SaaS style */}
              <div className="text-2xl font-black font-display tracking-tighter">FORBES</div>
              <div className="text-2xl font-black font-display tracking-tighter">TECHRUNCH</div>
              <div className="text-2xl font-black font-display tracking-tighter">STRIPE</div>
              <div className="text-2xl font-black font-display tracking-tighter">VERCEL</div>
              <div className="text-2xl font-black font-display tracking-tighter">GHOST</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
