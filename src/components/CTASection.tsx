import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative z-10 p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-brand-primary via-brand-primary to-brand-secondary text-white text-center shadow-2xl shadow-brand-secondary/20"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
              Ready to Build the Future of Your Business?
            </h2>
            <p className="text-xl text-white/70 mb-12 leading-relaxed">
              Join dozens of world-class leaders who have scaled their operations and 
              brand prestige with Museibov’s Company. Your transformation starts with a single conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-brand-primary rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2 shadow-xl hover:-translate-y-1">
                Start My Project
                <ArrowRight size={20} />
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all">
                Schedule a Consultation
              </button>
            </div>
            
            <p className="mt-10 text-sm text-white/50 font-medium">
              ★ Guaranteed response within 24 hours
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
