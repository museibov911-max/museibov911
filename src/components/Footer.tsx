import { motion } from "motion/react";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="text-2xl font-display font-black tracking-tighter mb-6">
              MUSEIBOV’S<span className="text-brand-accent">.</span>
            </div>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Pioneering the intersection of strategic consulting and advanced digital engineering. 
              Elevating the world's most ambitious brands.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-brand-accent hover:border-brand-accent transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-6 text-brand-primary">Capabilities</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-brand-accent transition-colors">Digital Transformation</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-accent transition-colors">Product Strategy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-accent transition-colors">Experience Design</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-accent transition-colors">Growth Analytics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6 text-brand-primary">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-brand-accent transition-colors">About Our Labs</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-accent transition-colors">Open Roles</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-accent transition-colors">Press Office</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-accent transition-colors">Privacy Ethics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6 text-brand-primary">Newsletter</h4>
            <p className="text-gray-500 mb-6 text-sm">Get our quarterly insights on tech trends and business growth.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:border-brand-accent transition-all text-sm"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-brand-primary text-white rounded-lg text-xs font-bold hover:bg-brand-primary/90 transition-all">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm font-medium">
            © {currentYear} Museibov’s Company. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Cookie Strategy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
