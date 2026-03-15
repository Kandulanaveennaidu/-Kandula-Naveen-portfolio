import { motion } from "framer-motion";

import TelecomScene from "../components/Scene/TelecomScene";
import useScrollAnimation from "../hooks/useScrollAnimation";
import CTA from "../ui/CTA";
import Footer from "../ui/Footer";
import Navbar from "../ui/Navbar";
import { fadeInUp, stagger } from "../utils/animations";

const sections = [
  {
    title: "Next Generation VoIP Communication",
    description: "Global cloud calling powered by advanced telecom infrastructure.",
    bullets: ["Floating globe with live network lines", "Orbiting satellites and packet pulses", "Glassmorphism interface panels"],
  },
  {
    title: "3D VoIP Phone Showcase",
    description: "A premium VoIP desk-phone experience with glow-based incoming call states and exploded components on click.",
    bullets: ["HD Voice", "SIP Protocol", "Global Connectivity", "Smart Routing"],
  },
  {
    title: "Cloud PBX Visualization",
    description: "Distributed cloud nodes visualize enterprise call flows and resilient infrastructure.",
    bullets: ["Packet animations", "Server pulse logic", "Neon telecom pathways"],
  },
  {
    title: "Interactive Global Calling Map",
    description: "Watch telecom routes animate between countries in a cinematic dark-space environment.",
    bullets: ["Calls per minute: 12,860", "Active users: 487,250", "Connected countries: 124"],
  },
  {
    title: "3D Business Dashboard",
    description: "Live call analytics, quality metrics and routing confidence with holographic data cards.",
    bullets: ["Performance metrics", "Usage statistics", "Service reliability"],
  },
  {
    title: "Product Feature Holograms",
    description: "Floating, interactive feature panels with subtle parallax and neon emissive glow.",
    bullets: ["AI Call Routing", "Auto Attendant", "Call Recording", "CRM Integration", "Mobile Softphone"],
  },
  {
    title: "Telecom Infrastructure",
    description: "Server-room-inspired neon topology with data pulses and always-on signal behavior.",
    bullets: ["Router arrays", "LED flicker simulation", "Cooling and traffic loops"],
  },
  {
    title: "3D Pricing Layer",
    description: "Starter, Business and Enterprise cards float in depth with micro-rotation for premium feel.",
    bullets: ["Starter", "Business", "Enterprise"],
  },
  {
    title: "Holographic Testimonials",
    description: "Floating identity cards and speech bubbles highlight trust from modern telecom teams.",
    bullets: ["Global support", "99.99% uptime", "Fast onboarding"],
  },
  {
    title: "Signal Grid Footer",
    description: "A subtle animated grid closes the experience with ambient network motion.",
    bullets: ["Glowing nodes", "Connected lines", "Persistent low-motion depth"],
  },
];

const Home = () => {
  const progress = useScrollAnimation();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#020617] text-white">
      <Navbar />

      <div className="fixed inset-0 z-0">
        <TelecomScene progress={progress} />
      </div>

      <main className="relative z-20">
        <section className="mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl rounded-3xl border border-white/10 bg-slate-900/40 p-8 backdrop-blur-xl">
            <motion.p variants={fadeInUp} className="text-sm uppercase tracking-[0.25em] text-cyan-300">Premium Telecom Infrastructure</motion.p>
            <motion.h1 variants={fadeInUp} className="mt-4 text-4xl font-bold leading-tight md:text-6xl">Next Generation VoIP Communication</motion.h1>
            <motion.p variants={fadeInUp} className="mt-4 text-slate-200">Global cloud calling powered by advanced telecom infrastructure.</motion.p>
            <CTA />
          </motion.div>
        </section>

        {sections.slice(1).map((section) => (
          <section key={section.title} className="mx-auto flex min-h-[88vh] max-w-7xl items-center px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.35 }}
              className="max-w-2xl rounded-3xl border border-cyan-200/10 bg-slate-900/35 p-8 backdrop-blur-xl"
            >
              <h2 className="text-3xl font-semibold text-cyan-100 md:text-5xl">{section.title}</h2>
              <p className="mt-4 text-slate-200">{section.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {section.bullets.map((bullet) => (
                  <span key={bullet} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cyan-200">{bullet}</span>
                ))}
              </div>
            </motion.div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
};

export default Home;
