import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Bespoke Digital Transformation Strategies",
  "Award-Winning UX/UI Design Philosophy",
  "High-Performance Technical Infrastructure",
  "Transparent & Data-Driven Decision Making"
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50/50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                alt="Creative Collaboration" 
                className="w-full h-full object-cover aspect-square md:aspect-video lg:aspect-square"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/40 to-transparent" />
            </div>
            {/* Background Accent */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-accent/20 rounded-full blur-2xl -z-0" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-secondary/20 rounded-full blur-2xl -z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-accent font-bold tracking-widest text-sm uppercase mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Crafting Digital Excellence Since Inception.
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              At Museibov’s Company, we believe that technology should be an enabler, not a barrier. 
              Our mission is to bridge the gap between complex technical possibilities and intuitive human experiences. 
              We don't just build websites; we build growth engines.
            </p>
            
            <div className="space-y-4 mb-10">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-display font-bold text-brand-primary">100+</p>
                <p className="text-sm text-gray-500 font-medium">Successful Projects</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-brand-primary">95%</p>
                <p className="text-sm text-gray-500 font-medium">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
