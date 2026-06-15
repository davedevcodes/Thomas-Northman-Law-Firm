"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeUp, stagger } from "@/lib/animations";

const testimonials = [
  { name: "Sarah Mitchell", company: "Mitchell Capital Group", role: "CFO", avatar: "SM", rating: 5, color: "bg-blue-500",
    text: "Thomas Northman's team completely transformed our international tax structure. We saved over $2.3M in the first year alone. Their expertise in cross-border taxation is unmatched — they made a complex process feel seamless." },
  { name: "James Okonkwo", company: "Okonkwo Ventures", role: "CEO", avatar: "JO", rating: 5, color: "bg-purple-500",
    text: "When the IRS audited our company, I was terrified. The team at Northman handled everything professionally, communicating clearly at every step. The audit was resolved with zero penalties. I can't recommend them highly enough." },
  { name: "Elena Petrova", company: "Petrova Holdings", role: "Managing Director", avatar: "EP", rating: 5, color: "bg-rose-500",
    text: "Exceptional service from start to finish. Their knowledge of EU tax directives and transfer pricing saved us significant exposure. The proactive advice we received prevented issues before they ever arose." },
  { name: "David Chen", company: "TechScale Inc.", role: "Founder", avatar: "DC", rating: 5, color: "bg-amber-500",
    text: "As a tech startup scaling internationally, we needed sophisticated tax advice. Northman's team provided clear, actionable strategies that grew with us. They feel less like consultants and more like part of our team." },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  const next = () => { setDir(1); setActive((a) => (a + 1) % testimonials.length); };
  const prev = () => { setDir(-1); setActive((a) => (a - 1 + testimonials.length) % testimonials.length); };
  const t = testimonials[active];

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-xl mx-auto mb-16">
          <motion.span variants={fadeUp} className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Client Stories</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-black text-text-main mt-3">What Our Clients Say</motion.h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-bg-main rounded-[32px] p-8 lg:p-12 overflow-hidden min-h-[280px]">
            <div className="absolute top-8 right-8 opacity-10">
              <Icon name="quote" className="w-16 h-16 text-primary"/>
            </div>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div key={active} custom={dir}
                initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="relative z-10">
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => <Icon key={i} name="star" className="w-4 h-4 text-amber-400"/>)}
                </div>
                <p className="text-lg lg:text-xl text-text-main font-medium leading-relaxed mb-8 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>{t.avatar}</div>
                  <div>
                    <p className="font-bold text-text-main">{t.name}</p>
                    <p className="text-sm text-text-body">{t.role}, {t.company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => { setDir(i > active ? 1 : -1); setActive(i); }}
                  className={`transition-all duration-300 rounded-full ${i === active ? "w-8 h-2.5 bg-primary" : "w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300"}`}/>
              ))}
            </div>
            <div className="flex gap-3">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={prev}
                className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-text-body hover:border-primary hover:text-primary hover:bg-primary-light transition-all">
                <Icon name="chevronLeft" className="w-4 h-4"/>
              </motion.button>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={next}
                className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-dark transition-all">
                <Icon name="chevronRight" className="w-4 h-4"/>
              </motion.button>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-10">
          {testimonials.map((t2, i) => (
            <motion.button key={i} whileHover={{ scale: 1.1 }} onClick={() => { setDir(i > active ? 1 : -1); setActive(i); }}
              className={`w-12 h-12 rounded-full ${t2.color} flex items-center justify-center text-white font-bold text-xs transition-all ${i === active ? "ring-2 ring-offset-2 ring-primary scale-110" : "opacity-50"}`}>
              {t2.avatar}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
