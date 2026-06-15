"use client";
import { motion } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeUp, stagger, scaleIn } from "@/lib/animations";

const plans = [
  { name: "Starter", subtitle: "Consultation", price: "$299", period: "/ session", featured: false, cta: "Book Session",
    desc: "Perfect for individuals and small businesses needing initial tax advice.",
    features: ["60-minute consultation", "Tax situation review", "Compliance check", "Written summary report", "1 follow-up email"] },
  { name: "Business", subtitle: "Advisory", price: "$1,499", period: "/ month", featured: true, cta: "Get Started",
    desc: "Comprehensive ongoing advisory for growing businesses with active tax needs.",
    features: ["Monthly strategy sessions", "Full compliance management", "International tax advice", "Dedicated account manager", "Priority response within 4hrs", "Quarterly tax planning reviews", "Unlimited email support"] },
  { name: "Enterprise", subtitle: "Retainer", price: "$4,999", period: "/ month", featured: false, cta: "Contact Us",
    desc: "Full-service legal retainer for corporations and high-net-worth individuals.",
    features: ["Unlimited consultations", "Full litigation support", "Multi-jurisdiction coverage", "C-suite tax advisory", "24/7 emergency line", "Annual tax optimisation plan", "Regulatory monitoring", "In-person meetings"] },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-bg-main">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-xl mx-auto mb-16">
          <motion.span variants={fadeUp} className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Pricing</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-black text-text-main mt-3 mb-4">Transparent Pricing</motion.h2>
          <motion.p variants={fadeUp} className="text-text-body">No surprises. Choose the plan that fits your needs, with the flexibility to scale as your situation evolves.</motion.p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((p) => (
            <motion.div key={p.name} variants={scaleIn}
              whileHover={p.featured ? { scale: 1.02, boxShadow: "0 24px 64px rgba(13,143,104,0.4)" } : { y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}
              className={`relative rounded-3xl p-7 transition-all duration-300 ${p.featured ? "bg-primary text-white shadow-green-lg" : "bg-white border border-gray-100 shadow-card"}`}>
              {p.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1.5 px-4 py-1.5 bg-white text-primary text-xs font-bold rounded-full shadow-md">
                    <Icon name="star" className="w-3 h-3 text-amber-400"/> Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <p className={`text-xs font-semibold tracking-widest uppercase ${p.featured ? "text-white/60" : "text-text-body"}`}>{p.subtitle}</p>
                <h3 className={`text-xl font-black mt-1 ${p.featured ? "text-white" : "text-text-main"}`}>{p.name}</h3>
              </div>
              <div className="mb-4">
                <span className={`text-4xl font-black ${p.featured ? "text-white" : "text-text-main"}`}>{p.price}</span>
                <span className={`text-sm ml-1 ${p.featured ? "text-white/60" : "text-text-body"}`}>{p.period}</span>
              </div>
              <p className={`text-sm mb-6 ${p.featured ? "text-white/70" : "text-text-body"}`}>{p.desc}</p>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${p.featured ? "bg-white/20" : "bg-primary/10"}`}>
                      <Icon name="check" className={`w-2.5 h-2.5 ${p.featured ? "text-white" : "text-primary"}`}/>
                    </div>
                    <span className={`text-sm ${p.featured ? "text-white/80" : "text-text-body"}`}>{f}</span>
                  </li>
                ))}
              </ul>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className={`w-full py-3 rounded-2xl text-sm font-semibold transition-all ${p.featured ? "bg-white text-primary hover:bg-gray-50 shadow-sm" : "bg-primary text-white hover:bg-primary-dark shadow-green"}`}>
                {p.cta}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
