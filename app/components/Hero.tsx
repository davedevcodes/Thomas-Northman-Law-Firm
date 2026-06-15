"use client";
import { motion } from "framer-motion";
import { Icon } from "@/lib/icons";
import { fadeUp, fadeLeft, fadeRight, stagger } from "@/lib/animations";

const tags = ["International Taxation", "Tax Disputes", "Tax Planning", "Tax Compliance", "Consultations"];

const floatingCards = [
  { icon: "trophy" as const, label: "15+ Years", sub: "Experience", delay: 0, pos: "top-8 left-2 lg:left-4" },
  { icon: "star" as const, label: "500+", sub: "Cases Resolved", delay: 0.4, pos: "top-1/3 -right-2 lg:right-0" },
  { icon: "shield" as const, label: "98%", sub: "Success Rate", delay: 0.8, pos: "bottom-20 left-0 lg:-left-2" },
];

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen bg-white pt-[72px] flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* LEFT */}
          <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 max-w-xl">
            <motion.div variants={fadeLeft}>
              <span className="text-xs font-semibold tracking-[0.25em] text-text-body uppercase">Tax Lawyer</span>
            </motion.div>

            <motion.h1 variants={fadeLeft} className="text-5xl lg:text-[56px] xl:text-6xl font-black leading-[1.08] tracking-tight text-text-main">
              Guiding You<br />Through <span className="text-primary">Tax</span><br />Complexity
            </motion.h1>

            <motion.p variants={fadeUp} className="text-text-body text-base lg:text-[17px] leading-relaxed max-w-md">
              We simplify tax complexities with tailored strategies, resolving disputes and ensuring compliance for local and international needs.
            </motion.p>

            <motion.div variants={fadeUp} className="flex items-center gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3.5 bg-primary text-white font-semibold rounded-full text-sm hover:bg-primary-dark transition-all shadow-green hover:shadow-green-lg"
              >
                Start Consultation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04, x: 4 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 text-sm font-semibold text-text-main hover:text-primary transition-colors group"
              >
                Learn More
                <Icon name="arrowRight" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>

            <motion.div variants={stagger} className="flex flex-wrap gap-2.5 pt-4">
              {tags.map((tag) => (
                <motion.span
                  key={tag}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05, borderColor: "#0D8F68" }}
                  className="px-4 py-2 border border-gray-200 rounded-full text-xs font-medium text-text-body cursor-default hover:text-primary transition-all"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT */}
          <motion.div variants={fadeRight} initial="hidden" animate="visible" className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] aspect-square">

              {/* Green rounded background blob */}
              <motion.div
                animate={{ scale: [1, 1.015, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-8 rounded-[40px] overflow-hidden"
                style={{ background: "linear-gradient(145deg, #0D8F68, #065B47)" }}
              >
                {/* Subtle stripe pattern from reference */}
                <div className="absolute inset-0 opacity-[0.07]">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="absolute top-0 bottom-0 w-[2px] bg-white rounded-full" style={{ left: `${(i + 1) * 10}%` }} />
                  ))}
                </div>
              </motion.div>

              {/* Justice statue SVG */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 flex items-end justify-center z-10 pb-4"
              >
                <svg viewBox="0 0 280 420" fill="none" xmlns="http://www.w3.org/2000/svg"
                  className="w-[70%] h-auto drop-shadow-2xl"
                  style={{ filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.35))" }}
                >
                  {/* Robe / body */}
                  <path d="M95 200 Q105 170 140 162 Q175 170 185 200 L200 420 H80 Z" fill="#E8E0D5" />
                  {/* Fabric drape details */}
                  <path d="M115 215 Q118 300 112 380" stroke="#D4CCB8" strokeWidth="2.5" fill="none" opacity="0.6"/>
                  <path d="M140 210 Q142 310 138 395" stroke="#D4CCB8" strokeWidth="2" fill="none" opacity="0.5"/>
                  <path d="M165 215 Q163 305 167 382" stroke="#D4CCB8" strokeWidth="2.5" fill="none" opacity="0.6"/>
                  {/* Torso */}
                  <ellipse cx="140" cy="210" rx="42" ry="50" fill="#EAE2D6"/>
                  {/* Shoulder drape left */}
                  <path d="M98 195 Q78 182 65 165 Q58 155 62 145 Q68 135 80 140 Q95 148 105 168" fill="#DDD5C8"/>
                  {/* Shoulder drape right */}
                  <path d="M182 195 Q200 188 208 175" stroke="#DDD5C8" strokeWidth="18" strokeLinecap="round" fill="none"/>
                  {/* Neck */}
                  <rect x="130" y="155" width="20" height="25" rx="10" fill="#E0D8CC"/>
                  {/* Head */}
                  <ellipse cx="140" cy="132" rx="30" ry="34" fill="#EAE2D6"/>
                  {/* Hair — swept back */}
                  <path d="M112 125 Q113 88 140 85 Q167 88 168 125 Q172 105 164 92 Q155 76 140 74 Q125 76 116 92 Q108 105 112 125Z" fill="#C4B49A"/>
                  <path d="M168 120 Q178 135 175 158 Q170 175 160 180" stroke="#C4B49A" strokeWidth="8" strokeLinecap="round" fill="none"/>
                  {/* Blindfold */}
                  <rect x="112" y="124" width="56" height="13" rx="6.5" fill="#D4A840" opacity="0.9"/>
                  <path d="M112 130 Q140 137 168 130" stroke="#B8902C" strokeWidth="1" fill="none" opacity="0.5"/>
                  {/* Lips */}
                  <path d="M133 155 Q140 159 147 155" stroke="#C0A898" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                  {/* Left arm — raised, holding scales staff */}
                  <path d="M100 185 Q72 162 44 118" stroke="#E0D8CC" strokeWidth="22" strokeLinecap="round" fill="none"/>
                  <path d="M100 185 Q78 168 60 148" stroke="#D4CCC0" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.5"/>
                  {/* Hand holding staff */}
                  <circle cx="44" cy="118" r="8" fill="#E0D8CC"/>
                  {/* Scales staff */}
                  <line x1="44" y1="112" x2="44" y2="28" stroke="#C8A870" strokeWidth="3" strokeLinecap="round"/>
                  {/* Crossbar */}
                  <line x1="14" y1="56" x2="74" y2="56" stroke="#C8A870" strokeWidth="2.5" strokeLinecap="round"/>
                  {/* Top ornament */}
                  <circle cx="44" cy="24" r="7" fill="#D4B478"/>
                  <circle cx="44" cy="24" r="4" fill="#C8A460"/>
                  {/* Scale chains left */}
                  <line x1="14" y1="56" x2="10" y2="86" stroke="#C8A870" strokeWidth="1.5"/>
                  <line x1="10" y1="86" x2="6" y2="86" stroke="#C8A870" strokeWidth="1.5"/>
                  {/* Scale pan left */}
                  <path d="M2 86 Q10 93 18 86" stroke="#C8A870" strokeWidth="2" fill="#D4B870" fillOpacity="0.8"/>
                  {/* Scale chains right */}
                  <line x1="74" y1="56" x2="78" y2="80" stroke="#C8A870" strokeWidth="1.5"/>
                  {/* Scale pan right (slightly lower for realism) */}
                  <path d="M70 80 Q78 87 86 80" stroke="#C8A870" strokeWidth="2" fill="#D4B870" fillOpacity="0.8"/>
                  {/* Right arm down */}
                  <path d="M182 200 Q205 235 198 275" stroke="#E0D8CC" strokeWidth="20" strokeLinecap="round" fill="none"/>
                </svg>
              </motion.div>

              {/* Leaves — bottom right */}
              <motion.div
                animate={{ rotate: [0, 3, 0, -2, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-0 right-0 z-20 pointer-events-none"
              >
                <svg width="200" height="220" viewBox="0 0 200 220" fill="none">
                  <ellipse cx="155" cy="175" rx="52" ry="28" fill="#3D9B50" transform="rotate(-28 155 175)" opacity="0.95"/>
                  <ellipse cx="120" cy="165" rx="58" ry="26" fill="#4CAF60" transform="rotate(-55 120 165)" opacity="0.95"/>
                  <ellipse cx="170" cy="135" rx="42" ry="22" fill="#2E8B40" transform="rotate(-8 170 135)" opacity="0.9"/>
                  <ellipse cx="100" cy="185" rx="60" ry="24" fill="#56C46A" transform="rotate(-68 100 185)" opacity="0.9"/>
                  <ellipse cx="145" cy="195" rx="45" ry="21" fill="#388E3C" transform="rotate(-22 145 195)" opacity="0.9"/>
                  <ellipse cx="180" cy="158" rx="34" ry="18" fill="#4CAF60" transform="rotate(8 180 158)" opacity="0.85"/>
                  <ellipse cx="90" cy="175" rx="35" ry="16" fill="#43A047" transform="rotate(-75 90 175)" opacity="0.8"/>
                  {/* Veins */}
                  <line x1="125" y1="163" x2="112" y2="150" stroke="#2A7A38" strokeWidth="1.2" opacity="0.4"/>
                  <line x1="105" y1="182" x2="88" y2="168" stroke="#2A7A38" strokeWidth="1.2" opacity="0.4"/>
                </svg>
              </motion.div>

              {/* Leaves — top right */}
              <motion.div
                animate={{ rotate: [0, -4, 0, 3, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-2 right-2 z-20 pointer-events-none"
              >
                <svg width="110" height="130" viewBox="0 0 110 130" fill="none">
                  <ellipse cx="78" cy="42" rx="40" ry="20" fill="#4CAF60" transform="rotate(22 78 42)" opacity="0.9"/>
                  <ellipse cx="88" cy="75" rx="36" ry="18" fill="#3D9B50" transform="rotate(42 88 75)" opacity="0.9"/>
                  <ellipse cx="60" cy="58" rx="44" ry="19" fill="#56C46A" transform="rotate(12 60 58)" opacity="0.85"/>
                  <ellipse cx="92" cy="48" rx="28" ry="14" fill="#2E8B40" transform="rotate(-5 92 48)" opacity="0.8"/>
                </svg>
              </motion.div>
            </div>

            {/* Floating stat cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -10 + i * 3, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: card.delay }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`absolute ${card.pos} z-30 glass rounded-2xl px-4 py-3 shadow-card flex items-center gap-3 min-w-[148px]`}
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon name={card.icon} className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-black text-sm text-text-main">{card.label}</p>
                  <p className="text-[11px] text-text-body">{card.sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
