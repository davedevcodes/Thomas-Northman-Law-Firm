"use client";
import { motion } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeUp, fadeLeft, fadeRight, stagger, scaleIn } from "@/lib/animations";

const features = [
  { icon: "award" as const, title: "Industry Expertise", desc: "Decades of specialised experience in tax law across sectors including finance, tech, real estate, and manufacturing.", metric: "15+", metricLabel: "Years in Practice" },
  { icon: "handshake" as const, title: "Transparent Pricing", desc: "Clear, upfront fee structures with no hidden costs. You always know exactly what you're paying for and why.", metric: "0", metricLabel: "Hidden Fees" },
  { icon: "earth" as const, title: "Global Reach", desc: "Extensive international network spanning 25+ countries, enabling seamless cross-border tax advisory and compliance.", metric: "25+", metricLabel: "Countries" },
  { icon: "bullseye" as const, title: "Proven Results", desc: "A track record of landmark case wins, significant tax savings, and consistently high client satisfaction ratings.", metric: "98%", metricLabel: "Success Rate" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-padding bg-bg-main">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-5">
            <motion.span variants={fadeLeft} className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Our Advantage</motion.span>
            <motion.h2 variants={fadeLeft} className="text-4xl lg:text-5xl font-black text-text-main leading-[1.1]">
              Why Clients <span className="text-primary">Choose</span> Our Firm
            </motion.h2>
            <motion.p variants={fadeLeft} className="text-text-body leading-relaxed max-w-md">
              We combine deep legal expertise with genuine client care. Our multidisciplinary team brings together tax lawyers, accountants, and business advisors to deliver holistic, results-oriented counsel.
            </motion.p>
            <motion.div variants={scaleIn} className="inline-flex items-center gap-4 bg-primary rounded-3xl px-8 py-6 mt-4">
              <div className="text-center">
                <p className="text-4xl font-black text-white">$120M+</p>
                <p className="text-green-200 text-sm mt-1">Client Tax Savings</p>
              </div>
              <div className="w-px h-12 bg-white/20"/>
              <div className="text-center">
                <p className="text-4xl font-black text-white">500+</p>
                <p className="text-green-200 text-sm mt-1">Cases Resolved</p>
              </div>
            </motion.div>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <motion.div key={f.title} variants={i % 2 === 0 ? fadeRight : fadeUp}
                whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(13,143,104,0.1)" }}
                className="bg-white rounded-3xl p-6 border border-gray-100 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon name={f.icon} className="w-5 h-5 text-primary group-hover:text-white transition-colors"/>
                </div>
                <p className="text-2xl font-black text-primary mb-0.5">{f.metric}</p>
                <p className="text-[11px] font-semibold text-text-body uppercase tracking-wide mb-3">{f.metricLabel}</p>
                <h3 className="font-bold text-text-main mb-2">{f.title}</h3>
                <p className="text-xs text-text-body leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
