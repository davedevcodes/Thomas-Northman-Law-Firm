"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeUp, stagger } from "@/lib/animations";

const faqs = [
  { q: "How do tax consultations work?", a: "Our consultations begin with a detailed intake form to understand your situation. You'll then meet with a qualified tax attorney (in-person or virtually) for a structured session where we review your circumstances, identify key issues, and outline a clear action plan. You'll receive a written summary within 48 hours." },
  { q: "Do you handle international taxation?", a: "Yes — international taxation is one of our core practice areas. We advise on cross-border transactions, transfer pricing, tax treaty applications, foreign investment structures, CFC rules, FATCA compliance, and more across 25+ jurisdictions." },
  { q: "What industries do you serve?", a: "We serve clients across technology, financial services, real estate, private equity, healthcare, manufacturing, media, and retail. Our team has deep sector-specific knowledge that allows us to provide nuanced, context-aware tax advice." },
  { q: "How are fees calculated?", a: "Fees depend on the scope and complexity of the matter. We offer fixed-fee packages for defined engagements, monthly retainer arrangements for ongoing advisory, and hourly billing for discrete litigation matters. All fees are agreed upfront with no hidden charges." },
  { q: "How long do tax disputes typically take to resolve?", a: "The timeline varies depending on the nature and complexity of the dispute and the relevant tax authority. Simple audit responses can be resolved in weeks; complex litigation may take 12–36 months. We'll give you a realistic estimate during your initial consultation." },
  { q: "Can you represent me during an IRS or HMRC audit?", a: "Absolutely. We manage all correspondence with tax authorities, attend interviews on your behalf, prepare supporting documentation, and negotiate settlements where appropriate — protecting your rights at every stage." },
];

function FAQItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div variants={fadeUp} className={`border rounded-2xl overflow-hidden transition-all duration-300 bg-white ${open ? "border-primary/30 shadow-[0_4px_24px_rgba(13,143,104,0.08)]" : "border-gray-100 hover:border-gray-200"}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-5 text-left group" aria-expanded={open}>
        <span className={`font-semibold text-sm lg:text-base pr-4 transition-colors ${open ? "text-primary" : "text-text-main group-hover:text-primary"}`}>
          <span className="text-primary font-black mr-3 text-xs">{String(index + 1).padStart(2, "0")}</span>
          {item.q}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}
          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${open ? "bg-primary text-white" : "bg-gray-100 text-text-body group-hover:bg-primary-light group-hover:text-primary"}`}>
          <Icon name={open ? "minus" : "plus"} className="w-3 h-3"/>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="px-6 pb-6 pt-1">
              <div className="w-full h-px bg-gray-100 mb-4"/>
              <p className="text-sm text-text-body leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-bg-main">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
          <motion.span variants={fadeUp} className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Got Questions?</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-black text-text-main mt-3 mb-4">Frequently Asked Questions</motion.h2>
          <motion.p variants={fadeUp} className="text-text-body">
            Can&apos;t find what you&apos;re looking for?{" "}
            <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="text-primary font-semibold hover:underline">Reach out directly</button>
            {" "}and we&apos;ll respond within 24 hours.
          </motion.p>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
          {faqs.map((faq, i) => <FAQItem key={i} item={faq} index={i}/>)}
        </motion.div>
      </div>
    </section>
  );
}
