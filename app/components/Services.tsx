"use client";
import { motion } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeUp, stagger, scaleIn } from "@/lib/animations";

const services = [
  { icon: "chartLine" as const, title: "Tax Planning", desc: "Strategic tax minimisation plans tailored to your financial goals, ensuring compliance while maximising your after-tax income.", color: "from-emerald-50 to-teal-50" },
  { icon: "fileContract" as const, title: "Tax Compliance", desc: "End-to-end compliance services covering filings, reporting obligations, and regulatory requirements across multiple jurisdictions.", color: "from-blue-50 to-indigo-50" },
  { icon: "globe" as const, title: "International Taxation", desc: "Expert guidance on cross-border transactions, transfer pricing, tax treaties, and foreign investment structures for global businesses.", color: "from-violet-50 to-purple-50" },
  { icon: "gavel" as const, title: "Tax Litigation", desc: "Robust representation in tax disputes, audits, appeals, and court proceedings before tax tribunals and regulatory bodies.", color: "from-orange-50 to-amber-50" },
  { icon: "briefcase" as const, title: "Corporate Advisory", desc: "Comprehensive M&A tax structuring, due diligence, restructuring advice, and ongoing strategic counsel for corporations.", color: "from-rose-50 to-pink-50" },
  { icon: "shield" as const, title: "Risk Management", desc: "Proactive identification and mitigation of tax risks, including regulatory changes, penalties, and enforcement exposure.", color: "from-cyan-50 to-sky-50" },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-16">
          <motion.span variants={fadeUp} className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">What We Do</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-black text-text-main mt-3 mb-4">Legal Services</motion.h2>
          <motion.p variants={fadeUp} className="text-text-body">Comprehensive tax and legal solutions crafted for your unique situation — from individual filings to complex multinational structures.</motion.p>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <motion.div key={s.title} variants={scaleIn} whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(13,143,104,0.12)" }}
              className="group bg-bg-main rounded-3xl p-7 border border-gray-100 cursor-default transition-all duration-300">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={s.icon} className="w-6 h-6 text-primary"/>
              </div>
              <h3 className="font-bold text-lg text-text-main mb-2">{s.title}</h3>
              <p className="text-sm text-text-body leading-relaxed mb-5">{s.desc}</p>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-1.5 text-sm font-semibold text-primary group/link hover:gap-2.5 transition-all">
                Learn More
                <Icon name="arrowRight" className="w-3 h-3 group-hover/link:translate-x-1 transition-transform"/>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
