"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeUp, stagger, scaleIn } from "@/lib/animations";

const metrics = [
  { icon: "dollar" as const, value: 120, suffix: "M+", label: "Tax Savings Secured", prefix: "$" },
  { icon: "trophy" as const, value: 500, suffix: "+", label: "Cases Won", prefix: "" },
  { icon: "thumbsUp" as const, value: 98, suffix: "%", label: "Client Satisfaction", prefix: "" },
  { icon: "globe" as const, value: 25, suffix: "", label: "Countries Served", prefix: "" },
];

const timeline = [
  { year: "2009", event: "Firm Founded in New York" },
  { year: "2013", event: "Expanded to International Tax Practice" },
  { year: "2017", event: "Opened London & Singapore Offices" },
  { year: "2020", event: "$50M landmark tax recovery case" },
  { year: "2023", event: "Named Top Tax Law Firm – Legal 500" },
  { year: "2024", event: "Crossed 500+ client milestone" },
];

function AnimatedNumber({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = value / (2000 / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);
  return <span ref={ref} className="text-4xl lg:text-5xl font-black text-white">{prefix}{count}{suffix}</span>;
}

export default function CaseResults() {
  return (
    <section id="case-results" className="section-padding bg-primary-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="absolute rounded-full border border-white"
            style={{ width: `${(i+1)*90}px`, height: `${(i+1)*90}px`, top:"50%", left:"50%", transform:"translate(-50%,-50%)" }}/>
        ))}
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.span variants={fadeUp} className="text-xs font-semibold tracking-[0.2em] text-green-300 uppercase opacity-70">Track Record</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-black text-white mt-3 mb-4">Proven Results</motion.h2>
          <motion.p variants={fadeUp} className="text-white/60 max-w-xl mx-auto">Our numbers speak for themselves — decades of delivering exceptional outcomes for clients around the world.</motion.p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {metrics.map((m) => (
            <motion.div key={m.label} variants={scaleIn} whileHover={{ scale: 1.04 }}
              className="rounded-3xl p-6 text-center border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                <Icon name={m.icon} className="w-5 h-5 text-white/80"/>
              </div>
              <AnimatedNumber value={m.value} prefix={m.prefix} suffix={m.suffix}/>
              <p className="text-white/50 text-sm mt-2">{m.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="text-white/40 text-xs font-semibold uppercase tracking-widest text-center mb-10">Our Journey</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {timeline.map((t, i) => (
              <motion.div key={t.year} variants={fadeUp}
                className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
                  <span className="text-xs font-black text-white">{t.year}</span>
                </div>
                <p className="text-white/70 font-medium text-sm">{t.event}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
