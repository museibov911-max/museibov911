import { motion } from "motion/react";
import { Laptop, Rocket, Zap, BarChart3, ShieldCheck, Cpu } from "lucide-react";

const services = [
  {
    title: "Digital Transformation",
    description: "Holistic strategies to modernize your operations and customer engagement.",
    icon: Rocket,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Product Engineering",
    description: "Full-stack development of robust, scalable web and mobile applications.",
    icon: Laptop,
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    title: "AI Integration",
    description: "Leveraging state-of-the-art models to automate and optimize workflows.",
    icon: Cpu,
    color: "bg-violet-50 text-violet-600"
  },
  {
    title: "Growth Analytics",
    description: "Data-driven insights to uncover hidden opportunities and maximize ROI.",
    icon: BarChart3,
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    title: "Experience Design",
    description: "Intuitive UI/UX that delights users and drives conversion benchmarks.",
    icon: Zap,
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "Cyber Security",
    description: "Prestige-grade protection for your digital assets and user data.",
    icon: ShieldCheck,
    color: "bg-rose-50 text-rose-600"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-accent font-bold tracking-widest text-sm uppercase mb-4 block underline underline-offset-8 decoration-2">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Innovative Services for Unstoppable Growth.</h2>
          <p className="text-gray-500 text-lg">
            We provide a comprehensive suite of digital solutions designed to tackle the most demanding business challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-2xl hover:shadow-brand-primary/5 transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-display font-bold mb-4 group-hover:text-brand-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <button className="text-brand-primary font-bold text-sm inline-flex items-center gap-2 group/btn">
                Learn More
                <span className="w-0 group-hover/btn:w-4 overflow-hidden transition-all duration-300">→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
