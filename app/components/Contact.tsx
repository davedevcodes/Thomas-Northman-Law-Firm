"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeLeft, fadeRight, fadeUp, stagger } from "@/lib/animations";

const contactInfo = [
  { icon: "location" as const, label: "Office Address", value: "350 Fifth Avenue, Suite 4200\nNew York, NY 10118, USA" },
  { icon: "phone" as const, label: "Phone Number", value: "+1 (212) 555-0192" },
  { icon: "envelope" as const, label: "Email Address", value: "contact@northmantax.com" },
];

const socials = [
  { icon: "linkedin" as const, label: "LinkedIn", href: "#" },
  { icon: "twitter" as const, label: "Twitter / X", href: "#" },
  { icon: "facebook" as const, label: "Facebook", href: "#" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-xl mx-auto mb-16">
          <motion.span variants={fadeUp} className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Get In Touch</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-black text-text-main mt-3 mb-4">Start Your Consultation</motion.h2>
          <motion.p variants={fadeUp} className="text-text-body">Fill in the form and a member of our team will be in touch within one business day.</motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left info */}
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-2 space-y-8">
            <div className="space-y-5">
              {contactInfo.map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon name={c.icon} className="w-4 h-4 text-primary"/>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-text-body uppercase tracking-wide mb-1">{c.label}</p>
                    <p className="text-sm font-semibold text-text-main whitespace-pre-line">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-text-body uppercase tracking-wide mb-4">Follow Us</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <motion.a key={s.label} href={s.href} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl bg-bg-main border border-gray-100 flex items-center justify-center text-text-body hover:bg-primary hover:text-white hover:border-primary transition-all" aria-label={s.label}>
                    <Icon name={s.icon} className="w-4 h-4"/>
                  </motion.a>
                ))}
              </div>
            </div>
            <motion.div whileHover={{ y: -4 }} className="bg-primary rounded-3xl p-6 text-white">
              <p className="font-black text-lg mb-2">Free Initial Review</p>
              <p className="text-white/70 text-sm mb-4">Send us a brief overview and we&apos;ll provide a free 15-minute call to assess your needs.</p>
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Icon name="phone" className="w-3.5 h-3.5"/> +1 (212) 555-0192
              </div>
            </motion.div>
          </motion.div>

          {/* Right form */}
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-3">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20 bg-bg-main rounded-3xl border border-gray-100">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                  <Icon name="check" className="w-7 h-7 text-primary"/>
                </div>
                <h3 className="text-2xl font-black text-text-main mb-2">Message Sent!</h3>
                <p className="text-text-body max-w-xs">Thank you for reaching out. A member of our team will contact you within one business day.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name:"", email:"", company:"", phone:"", message:"" }); }}
                  className="mt-6 px-5 py-2.5 text-sm font-semibold text-primary border border-primary rounded-full hover:bg-primary hover:text-white transition-all">
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-bg-main rounded-3xl p-7 lg:p-9 border border-gray-100 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { name: "name", label: "Full Name", placeholder: "John Smith", type: "text", required: true },
                    { name: "email", label: "Email Address", placeholder: "john@company.com", type: "email", required: true },
                    { name: "company", label: "Company Name", placeholder: "Acme Corp (optional)", type: "text", required: false },
                    { name: "phone", label: "Phone Number", placeholder: "+1 (555) 000-0000", type: "tel", required: true },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-xs font-semibold text-text-body uppercase tracking-wide mb-2">{field.label}</label>
                      <input type={field.type} name={field.name} value={form[field.name as keyof typeof form]}
                        onChange={handleChange} placeholder={field.placeholder} required={field.required}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-text-main placeholder:text-gray-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"/>
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-body uppercase tracking-wide mb-2">Your Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    placeholder="Briefly describe your tax situation or what you need help with..." required rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-text-main placeholder:text-gray-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"/>
                </div>
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} disabled={loading}
                  className="w-full py-4 bg-primary text-white font-semibold text-sm rounded-2xl hover:bg-primary-dark transition-all shadow-green disabled:opacity-70 flex items-center justify-center gap-2">
                  {loading ? (
                    <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"/> Sending...</>
                  ) : (
                    <><Icon name="send" className="w-4 h-4"/> Send Message</>
                  )}
                </motion.button>
                <p className="text-xs text-text-body text-center">We respect your privacy. Your information is never shared with third parties.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
