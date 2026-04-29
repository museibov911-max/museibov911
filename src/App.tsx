/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import SocialProof from "./components/SocialProof";
import Process from "./components/Process";
import Portfolio from "./components/Portfolio";
import CTASection from "./components/CTASection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-accent/30 selection:text-brand-primary">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <SocialProof />
        <Process />
        <Portfolio />
        <CTASection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
