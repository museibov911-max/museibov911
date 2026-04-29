import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "EcoSphere Platform",
    category: "SaaS / Fintech",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    description: "A comprehensive sustainability tracking dashboard for Fortune 500 companies.",
    result: "+240% User Engagement"
  },
  {
    title: "Aura Mobile App",
    category: "iOS / Android",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200",
    description: "Next-gen wellness application leveraging biometric data and personalized AI coaching.",
    result: "4.9/5 App Store Rating"
  },
  {
    title: "Quantum Logistics",
    category: "Internal Tooling",
    image: "https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=1200",
    description: "Real-time supply chain management system with predictive inventory optimization.",
    result: "-30% Operational Overhead"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-accent font-bold tracking-widest text-sm uppercase mb-4 block underline underline-offset-8">Selected Works</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Case Studies of <span className="italic">Excellence.</span>
            </h2>
          </div>
          <button className="px-8 py-4 border border-gray-200 rounded-full font-bold hover:bg-gray-50 transition-all">
            View Case Studies
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 shadow-xl shadow-brand-primary/5">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="w-12 h-12 rounded-full bg-white text-brand-primary flex items-center justify-center">
                    <ExternalLink size={20} />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-brand-primary shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-display font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-500 mb-4 line-clamp-2">{project.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-brand-accent font-black font-display whitespace-nowrap">{project.result}</p>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Metrics Achieved</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
