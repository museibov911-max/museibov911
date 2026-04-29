import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "CEO, NexaTech",
    content: "Museibov’s Company transformed our legacy systems into a modern powerhouse. Their attention to detail in UX is unparalleled.",
    image: "https://i.pravatar.cc/150?u=alex"
  },
  {
    name: "Sarah Chen",
    role: "VP Marketing, GrowScale",
    content: "The conversion rate optimization work they did for our landing pages resulted in a 40% increase in lead generation within 2 months.",
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "James Wilson",
    role: "Founder, Zenith AI",
    content: "Professional, efficient, and forward-thinking. They don't just solve today's problems—they anticipate tomorrow's needs.",
    image: "https://i.pravatar.cc/150?u=james"
  }
];

export default function SocialProof() {
  return (
    <section id="testimonials" className="py-24 bg-brand-primary text-white overflow-hidden relative">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand-accent/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-brand-secondary/20 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-accent font-bold tracking-widest text-sm uppercase mb-4 block">Social Proof</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Don't just take our word for it. Hear from our <span className="text-brand-accent">global partners.</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full border-2 border-brand-primary" alt="User" />
              ))}
            </div>
            <div>
              <p className="text-sm font-bold">500+ Reviews</p>
              <div className="flex gap-0.5 text-amber-400">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={12} fill="currentColor" />)}
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group"
            >
              <Quote size={40} className="text-brand-accent mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />
              <p className="text-lg italic mb-8 text-gray-300">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
