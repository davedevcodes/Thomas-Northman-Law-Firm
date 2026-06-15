"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeLeft, fadeRight, fadeUp, stagger } from "@/lib/animations";

const stats = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Clients Worldwide" },
  { value: 25, suffix: "", label: "Countries Served" },
];
const highlights = [
  "Specialised in complex cross-border tax matters",
  "Certified tax law practitioners with global expertise",
  "Transparent fee structures, no hidden costs",
  "24/7 client support and case tracking",
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = target / (1800 / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref} className="font-black text-4xl text-primary">{count}{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className="section-padding bg-bg-main">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left image */}
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/4.5] bg-gradient-to-br from-primary/5 to-primary/15">
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 400 450" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect width="400" height="450" fill="#EEF5F2"/>
                  <rect x="40" y="40" width="320" height="220" rx="12" fill="#D4EAE0"/>
                  <rect x="50" y="50" width="145" height="200" rx="6" fill="#C0DDD0"/>
                  <rect x="205" y="50" width="145" height="200" rx="6" fill="#C0DDD0"/>
                  <rect x="30" y="300" width="340" height="20" rx="6" fill="#8B7355"/>
                  <rect x="50" y="318" width="16" height="90" fill="#7A6347"/>
                  <rect x="334" y="318" width="16" height="90" fill="#7A6347"/>
                  <rect x="60" y="260" width="14" height="42" rx="2" fill="#0D8F68"/>
                  <rect x="76" y="265" width="12" height="37" rx="2" fill="#065B47"/>
                  <rect x="90" y="258" width="16" height="44" rx="2" fill="#1A7A5E"/>
                  <rect x="108" y="263" width="12" height="39" rx="2" fill="#0D8F68"/>
                  <rect x="160" y="265" width="110" height="70" rx="6" fill="#2D2D2D"/>
                  <rect x="165" y="270" width="100" height="60" rx="4" fill="#1A1A2E"/>
                  <rect x="170" y="335" width="90" height="6" rx="3" fill="#3D3D3D"/>
                  <rect x="168" y="273" width="94" height="54" rx="3" fill="#0D3A28" opacity="0.8"/>
                  <rect x="174" y="278" width="40" height="4" rx="2" fill="#0D8F68" opacity="0.7"/>
                  <rect x="174" y="285" width="60" height="3" rx="1.5" fill="#3EC99B" opacity="0.5"/>
                  <rect x="174" y="291" width="50" height="3" rx="1.5" fill="#3EC99B" opacity="0.4"/>
                  <rect x="310" y="230" width="18" height="70" rx="4" fill="#8B7355"/>
                  <ellipse cx="319" cy="210" rx="28" ry="30" fill="#2E7D32"/>
                  <ellipse cx="299" cy="225" rx="18" ry="22" fill="#388E3C"/>
                  <ellipse cx="339" cy="222" rx="18" ry="22" fill="#2E7D32"/>
                  <ellipse cx="319" cy="195" rx="16" ry="20" fill="#43A047"/>
                  <line x1="125" y1="300" x2="125" y2="268" stroke="#C8B490" strokeWidth="2"/>
                  <line x1="110" y1="278" x2="140" y2="278" stroke="#C8B490" strokeWidth="1.5"/>
                  <line x1="110" y1="278" x2="106" y2="290" stroke="#C8B490" strokeWidth="1"/>
                  <line x1="140" y1="278" x2="144" y2="287" stroke="#C8B490" strokeWidth="1"/>
                  <path d="M100 290 Q106 294 112 290" stroke="#C8B490" strokeWidth="1.5" fill="#D4B870"/>
                  <path d="M138 287 Q144 291 150 287" stroke="#C8B490" strokeWidth="1.5" fill="#D4B870"/>
                </svg>
              </div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4 shadow-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <Icon name="check" className="w-4 h-4 text-white"/>
                  </div>
                  <div>
                    <p className="font-bold text-sm text-text-main">Award-Winning Practice</p>
                    <p className="text-xs text-text-body">Best Tax Law Firm 2023 & 2024</p>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 grid grid-cols-4 gap-2 opacity-20 -z-10">
              {[...Array(16)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-primary"/>)}
            </div>
          </motion.div>

          {/* Right content */}
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
            <motion.span variants={fadeUp} className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">About Our Firm</motion.span>
            <motion.h2 variants={fadeRight} className="text-4xl lg:text-5xl font-black leading-[1.1] text-text-main">
              Dedicated To Delivering <span className="text-primary">Strategic</span> Tax Solutions
            </motion.h2>
            <motion.p variants={fadeUp} className="text-text-body leading-relaxed">
              Thomas Northman & Associates is a premier tax law practice with over 15 years of experience guiding individuals, corporations, and multinational entities through the complexities of national and international tax law.
            </motion.p>
            <motion.ul variants={stagger} className="space-y-3">
              {highlights.map((h) => (
                <motion.li key={h} variants={fadeUp} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon name="check" className="w-2.5 h-2.5 text-primary"/>
                  </div>
                  <span className="text-sm text-text-body">{h}</span>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div variants={stagger} className="grid grid-cols-3 gap-6 py-6 border-t border-b border-gray-100">
              {stats.map((s) => (
                <motion.div key={s.label} variants={fadeUp} className="text-center">
                  <CountUp target={s.value} suffix={s.suffix}/>
                  <p className="text-xs text-text-body mt-1 font-medium">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
            <motion.button variants={fadeUp} whileHover={{ scale: 1.03, x: 4 }} whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold text-sm rounded-full hover:bg-primary-dark transition-all shadow-green group">
              Explore Our Services
              <Icon name="arrowRight" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"/>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
