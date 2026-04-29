import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We deep-dive into your business model, identifying key growth levers and technical bottlenecks."
  },
  {
    number: "02",
    title: "Solution Architecture",
    description: "Our experts design a custom blueprint that balances aesthetic prestige with structural integrity."
  },
  {
    number: "03",
    title: "Rapid Implementation",
    description: "Deploying high-performance code and features using our optimized agile development cycle."
  },
  {
    number: "04",
    title: "Growth & Optimization",
    description: "Post-launch scaling fueled by real-time analytics and continuous conversion tracking."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/3">
            <div className="sticky top-24">
              <span className="text-brand-accent font-bold tracking-widest text-sm uppercase mb-4 block">The Workflow</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">How We Bring Your Vision to Life.</h2>
              <p className="text-gray-500 text-lg mb-8">
                A transparent, structured approach to digital transformation. No guesswork, just results.
              </p>
              <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm font-bold text-brand-primary mb-2 italic">Working with us means...</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                    Weekly Syncs & Updates
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                    Direct Developer Access
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                    Scalable Codebase Ownership
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="md:w-2/3 space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative flex gap-8 group"
              >
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="text-4xl md:text-5xl font-display font-black text-gray-200 group-hover:text-brand-accent/20 transition-colors">
                    {step.number}
                  </div>
                  {idx !== steps.length - 1 && (
                    <div className="w-0.5 grow bg-gray-200 my-4 group-hover:bg-brand-accent/10 transition-colors" />
                  )}
                </div>
                <div className="pb-12">
                  <h3 className="text-2xl font-display font-bold mb-4 group-hover:translate-x-2 transition-transform">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
