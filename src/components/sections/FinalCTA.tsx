"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { FINAL_CTA, URGENCY, SITE } from "@/lib/constants";
import Button from "@/components/ui/Button";

function validatePhone(val: string) {
  const clean = val.replace(/\s/g, "");
  return /^(\+33|0033|0)[1-9][0-9]{8}$/.test(clean);
}

export default function FinalCTA() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!phone.trim()) { setError("Votre numéro est requis"); return; }
    if (!validatePhone(phone)) { setError("Numéro invalide (ex\u00a0: 06 12 34 56 78)"); return; }
    setError("");
    setSent(true);
  };

  return (
    <>
      <section id="final-cta" className="bg-deck-dark rounded-t-[40px] relative overflow-hidden grain-overlay">
        {/* Warm decorative blur circles */}
        <div className="deck-blur-circle w-[600px] h-[600px] bg-primary/12 -top-60 left-1/2 -translate-x-1/2" />
        <div className="deck-blur-circle w-[350px] h-[350px] bg-gold/8 bottom-20 -left-40" />
        <div className="deck-blur-circle w-[250px] h-[250px] bg-primary/6 top-40 -right-20" />

        {/* Subtle fork pattern */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none z-0">
          <svg className="w-full h-full" viewBox="0 0 400 200" fill="white">
            <path d="M50 20v60M45 20v24c0 6 2 10 5 10s5-4 5-10V20" strokeWidth="0.5" stroke="white" fill="none" />
            <path d="M350 25v60M345 25v24c0 6 2 10 5 10s5-4 5-10V25" strokeWidth="0.5" stroke="white" fill="none" />
          </svg>
        </div>

        <div className="max-w-3xl mx-auto px-6 pt-28 pb-24 relative z-10">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center">
            {/* Urgency badge */}
            <motion.div variants={fadeUp} className="mb-10">
              <span className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md rounded-full px-5 py-2.5 border border-white/10">
                <span className="inline-block w-2 h-2 bg-gold rounded-full animate-blink" />
                <span className="text-sm text-white/80 font-medium">
                  Plus que {URGENCY.spotsRemaining} places &agrave; ce tarif
                </span>
              </span>
            </motion.div>

            {/* Gold decorative line */}
            <motion.div variants={fadeUp}>
              <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-8" />
            </motion.div>

            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl lg:text-[56px] font-heading font-bold text-white leading-[1.1] text-balance">
              {FINAL_CTA.title}
            </motion.h2>

            <motion.p variants={fadeUp} className="mt-6 text-base md:text-lg text-white/60 max-w-xl mx-auto leading-relaxed">
              {FINAL_CTA.subtitle}
            </motion.p>

            {/* Mini form styled as reservation card */}
            <motion.div variants={fadeUp} className="mt-10 max-w-md mx-auto">
              <AnimatePresence mode="wait">
                {!sent ? (
                  <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                    <form className="flex flex-col sm:flex-row gap-3 bg-white/5 backdrop-blur-md rounded-2xl p-2 border border-white/10" onSubmit={handleSubmit}>
                      {/* Honeypot anti-spam */}
                      <div className="absolute opacity-0 -z-10 h-0 overflow-hidden" aria-hidden="true">
                        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => { setPhone(e.target.value); setError(""); }}
                        placeholder="Votre num&eacute;ro de t&eacute;l&eacute;phone"
                        className={`flex-1 px-5 py-3.5 rounded-xl bg-white text-dark placeholder:text-deck-gray-400 outline-none focus:ring-2 text-sm transition-all ${error ? "ring-2 ring-accent-red/50 focus:ring-accent-red/50" : "focus:ring-gold/40"}`}
                      />
                      <Button type="submit" variant="gold" size="lg" className="whitespace-nowrap">
                        {FINAL_CTA.buttonText}
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Button>
                    </form>
                    {error && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-xs text-accent-red/80 flex items-center gap-1.5 justify-center">
                        <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                        {error}
                      </motion.p>
                    )}
                  </motion.div>
                ) : (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                    <div className="inline-flex items-center gap-3 bg-white/10 rounded-2xl px-6 py-4 border border-white/20">
                      <div className="w-8 h-8 rounded-full bg-accent-green/20 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                      </div>
                      <p className="text-white font-semibold text-sm">Reçu&nbsp;! On vous rappelle sous 24h 🎉</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {!sent && (
                <p className="mt-4 text-sm text-white/40">
                  <a href="#calendly" className="hover:text-gold/60 transition-colors">
                    {FINAL_CTA.calendlyText} &rarr;
                  </a>
                </p>
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10">
          <div className="section-container py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
              {/* Brand */}
              <div className="col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M5 17h14M6 17Q6 10 12 8Q18 10 18 17" strokeLinecap="round"/><line x1="12" y1="7" x2="12" y2="3" stroke="#D4A574" strokeWidth="2" strokeLinecap="round"/></svg>
                  </div>
                  <span className="text-white font-heading font-bold text-lg">{SITE.name}</span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed mb-5">
                  Sites web professionnels pour restaurants. Livr&eacute;s en 48h, optimis&eacute;s pour Google.
                </p>
                <div className="flex items-center gap-3">
                  {[
                    { label: "Instagram", path: "M2 2h20v20H2zM12 7a5 5 0 110 10 5 5 0 010-10z" },
                    { label: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                    { label: "LinkedIn", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 110 4 2 2 0 010-4z" },
                  ].map((s) => (
                    <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                      <svg className="w-4 h-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d={s.path} strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Nav */}
              <div>
                <h4 className="text-white font-semibold text-sm mb-4">Navigation</h4>
                <ul className="space-y-2.5">
                  {[["Avantages","#avantages"],["Tarifs","#tarifs"],["FAQ","#faq"],["Cr\u00e9er mon site","#hero-form"]].map(([t,h])=>(
                    <li key={h}><a href={h} className="text-white/50 hover:text-white/80 text-sm transition-colors">{t}</a></li>
                  ))}
                </ul>
              </div>

              {/* Exemples */}
              <div>
                <h4 className="text-white font-semibold text-sm mb-4">Exemples</h4>
                <ul className="space-y-2.5">
                  {[["La Table d\u2019Or","/demo/la-table-dor"],["Le Petit Bistrot","/demo/le-petit-bistrot"],["Pizzeria Roma","/demo/pizzeria-roma"]].map(([t,h])=>(
                    <li key={h}><a href={h} className="text-white/50 hover:text-white/80 text-sm transition-colors">{t}</a></li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
                <ul className="space-y-2.5">
                  <li><a href="tel:+33767857105" className="text-white/50 hover:text-white/80 text-sm transition-colors">07 67 85 71 05</a></li>
                  <li><a href="mailto:contact.restoboost@gmail.com" className="text-white/50 hover:text-white/80 text-sm transition-colors">contact.restoboost@gmail.com</a></li>
                  <li><a href="https://wa.me/33767857105" className="text-white/50 hover:text-white/80 text-sm transition-colors">WhatsApp</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-white/30">&copy; 2026 {SITE.name}. Tous droits r&eacute;serv&eacute;s.</p>
              <div className="flex items-center gap-6">
                <a href="/mentions-legales" className="text-xs text-white/30 hover:text-white/60 transition-colors">Mentions l&eacute;gales</a>
                <a href="/confidentialite" className="text-xs text-white/30 hover:text-white/60 transition-colors">Confidentialit&eacute;</a>
                <a href="/cgv" className="text-xs text-white/30 hover:text-white/60 transition-colors">CGV</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
