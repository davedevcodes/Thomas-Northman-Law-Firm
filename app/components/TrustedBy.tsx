"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const logos = [
  { name: "Goldman Sachs", abbr: "GS" }, { name: "Deloitte", abbr: "DLT" },
  { name: "KPMG", abbr: "KPMG" }, { name: "PwC", abbr: "PwC" },
  { name: "EY Global", abbr: "EY" }, { name: "BlackRock", abbr: "BLK" },
  { name: "Vanguard", abbr: "VGD" }, { name: "Morgan Stanley", abbr: "MS" },
  { name: "JP Morgan", abbr: "JPM" }, { name: "Citi Group", abbr: "CITI" },
];

export default function TrustedBy() {
  const doubled = [...logos, ...logos];
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center text-sm font-semibold tracking-[0.15em] text-text-body uppercase mb-10">
          Trusted By Businesses Worldwide
        </motion.p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"/>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"/>
          <div className="flex animate-marquee gap-6">
            {doubled.map((logo, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05, y: -2 }}
                className="flex-shrink-0 h-14 px-6 rounded-2xl border border-gray-100 bg-bg-main hover:border-primary/20 hover:shadow-card transition-all flex items-center gap-3 cursor-default group">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                  <span className="text-[9px] font-black text-primary tracking-tight">{logo.abbr}</span>
                </div>
                <span className="text-sm font-semibold text-text-body whitespace-nowrap group-hover:text-text-main transition-colors">{logo.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
