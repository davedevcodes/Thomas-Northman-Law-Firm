"use client";
import { motion } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeUp, stagger } from "@/lib/animations";

const quickLinks = [
  { label: "About Us", href: "#about" }, { label: "Services", href: "#services" },
  { label: "Case Results", href: "#case-results" }, { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" }, { label: "Contact", href: "#contact" },
];
const services = ["Tax Planning","Tax Compliance","International Taxation","Tax Litigation","Corporate Advisory","Risk Management"];
const socials = [
  { icon: "linkedin" as const, href: "#", label: "LinkedIn" },
  { icon: "twitter" as const, href: "#", label: "Twitter" },
  { icon: "facebook" as const, href: "#", label: "Facebook" },
  { icon: "instagram" as const, href: "#", label: "Instagram" },
];

export default function Footer() {
  const scrollTo = (href: string) => document.getElementById(href.replace("#",""))?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16">
          {/* Brand */}
          <motion.div variants={fadeUp} className="lg:col-span-1 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <Icon name="scale" className="w-5 h-5 text-white"/>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black text-[13px] tracking-widest text-white uppercase">Thomas</span>
                <span className="font-black text-[13px] tracking-widest text-primary uppercase">Northman</span>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">Premier tax law and legal consultancy firm serving individuals and businesses across 25+ countries since 2009.</p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a key={s.label} href={s.href} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.9 }} aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <Icon name={s.icon} className="w-3.5 h-3.5"/>
                </motion.a>
              ))}
            </div>
          </motion.div>
          {/* Quick Links */}
          <motion.div variants={fadeUp}>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Quick Links</p>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <button onClick={() => scrollTo(l.href)} className="text-sm text-white/60 hover:text-primary transition-colors">{l.label}</button>
                </li>
              ))}
            </ul>
          </motion.div>
          {/* Services */}
          <motion.div variants={fadeUp}>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Our Services</p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <button onClick={() => scrollTo("#services")} className="text-sm text-white/60 hover:text-primary transition-colors">{s}</button>
                </li>
              ))}
            </ul>
          </motion.div>
          {/* Contact */}
          <motion.div variants={fadeUp}>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Contact Us</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Icon name="location" className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"/>
                <span className="text-sm text-white/60 leading-relaxed">350 Fifth Avenue, Suite 4200<br/>New York, NY 10118</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="phone" className="w-4 h-4 text-primary flex-shrink-0"/>
                <a href="tel:+12125550192" className="text-sm text-white/60 hover:text-primary transition-colors">+1 (212) 555-0192</a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="envelope" className="w-4 h-4 text-primary flex-shrink-0"/>
                <a href="mailto:contact@northmantax.com" className="text-sm text-white/60 hover:text-primary transition-colors">contact@northmantax.com</a>
              </li>
            </ul>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => scrollTo("#contact")}
              className="mt-6 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark transition-all shadow-green w-full">
              Book Consultation
            </motion.button>
          </motion.div>
        </motion.div>
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">© 2025 Thomas Northman. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            {["Privacy Policy","Terms of Service","Cookie Policy"].map((l) => (
              <button key={l} className="text-xs text-white/30 hover:text-white/60 transition-colors">{l}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
