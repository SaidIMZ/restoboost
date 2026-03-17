"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PRICING_CREATION, PRICING_MAINTENANCE } from "@/lib/constants";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import TextReveal from "@/components/ui/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}

const annualPrices: Record<string, number> = { Basique: 23, Confort: 47, VIP: 79 };

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="tarifs" className="py-6 lg:py-8">
      <div className="bg-deck-hero rounded-[32px] mx-4 lg:mx-8 py-24 relative overflow-hidden grain-overlay">
        <div className="deck-blur-circle w-[500px] h-[500px] bg-primary/8 -top-40 -left-40" />
        <div className="deck-blur-circle w-[400px] h-[400px] bg-gold/10 -bottom-32 -right-32" />

        <div className="section-container relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center mb-16">
            <Badge variant="gold" className="mb-4">Offre de lancement</Badge>
            <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
            <TextReveal as="h2" className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark">
              Des tarifs transparents, sans surprise
            </TextReveal>
            <p className="mt-4 text-base text-deck-gray-700 max-w-lg mx-auto">
              Cr&eacute;ation de votre site &mdash; paiement unique
            </p>
          </motion.div>

          {/* Creation plans with 3D hover */}
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-24 items-start max-w-5xl mx-auto perspective-container"
          >
            {PRICING_CREATION.map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                whileHover={{ y: -8, rotateX: 2, rotateY: plan.popular ? 0 : -2, transition: { duration: 0.4 } }}
                className={`relative rounded-2xl p-8 transition-all duration-300 shimmer-hover ${
                  plan.popular
                    ? "bg-gradient-to-b from-dark to-[#2A1520] text-white scale-[1.02] shadow-deck-3d"
                    : "bg-white border border-deck-gray-300 hover:shadow-deck-3d"
                }`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-gold-dark via-gold to-gold-light text-white px-5 py-1.5 rounded-full text-xs font-bold shadow-deck-gold whitespace-nowrap animate-shimmer"
                      style={{ backgroundSize: "200% auto" }}
                    >
                      Le + populaire
                    </span>
                  </div>
                )}
                <h3 className={`text-xl font-heading font-bold ${plan.popular ? "text-white" : "text-dark"}`}>{plan.name}</h3>
                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-base line-through text-accent-red/70 font-medium">{plan.originalPrice}&euro;</span>
                  <span className={`text-5xl font-extrabold tracking-tight ${plan.popular ? "text-white" : "text-dark"}`}>{plan.price}&euro;</span>
                </div>
                <p className={`mt-1.5 text-xs ${plan.popular ? "text-white/50" : "text-deck-gray-500"}`}>Paiement unique</p>
                <div className={`my-8 h-px ${plan.popular ? "bg-white/10" : "bg-deck-gray-300"}`} />
                <ul className="space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckIcon className="w-4 h-4 flex-shrink-0 mt-0.5 text-accent-green" />
                      <span className={`text-sm leading-snug ${plan.popular ? "text-white/80" : "text-deck-gray-700"}`}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  {plan.popular ? (
                    <MagneticButton strength={0.3} radius={100}>
                      <Button variant="gold" size="lg" className="w-full">
                        Choisir {plan.name}
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Button>
                    </MagneticButton>
                  ) : (
                    <Button variant="secondary" size="lg" className="w-full">Choisir {plan.name}</Button>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Maintenance */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center mb-8">
            <Badge variant="warm" className="mb-4">Optionnel</Badge>
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-dark">H&eacute;bergement &amp; maintenance</h3>
            <p className="mt-3 text-sm text-deck-gray-700 max-w-md mx-auto">
              Les tarifs ci-dessus couvrent la <strong>cr&eacute;ation</strong> de votre site (paiement unique). Les plans ci-dessous concernent uniquement l&rsquo;h&eacute;bergement et la maintenance technique &mdash; sans engagement, r&eacute;siliable &agrave; tout moment.
            </p>
          </motion.div>

          {/* Toggle */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="flex justify-center mb-10">
            <div className="inline-flex items-center bg-cream-dark rounded-full p-1 border border-deck-gray-300">
              <button onClick={() => setIsAnnual(false)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${!isAnnual ? "bg-primary text-white shadow-deck-glow" : "text-deck-gray-700 hover:text-dark"}`}
              >Mensuel</button>
              <button onClick={() => setIsAnnual(true)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${isAnnual ? "bg-primary text-white shadow-deck-glow" : "text-deck-gray-700 hover:text-dark"}`}
              >Annuel <span className="ml-1.5 text-xs font-medium text-accent-green">-20%</span></button>
            </div>
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto"
          >
            {PRICING_MAINTENANCE.map((plan) => {
              const displayPrice = isAnnual ? annualPrices[plan.name] : plan.price;
              return (
                <motion.div key={plan.name} variants={fadeUp}
                  whileHover={{ y: -4, transition: { duration: 0.3 } }}
                  className="rounded-xl p-6 bg-white border border-deck-gray-300 hover:shadow-deck transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-heading font-bold text-dark">{plan.name}</h4>
                    <div className="flex items-baseline gap-0.5">
                      <motion.span key={displayPrice} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                        className="text-2xl font-extrabold text-dark"
                      >{displayPrice}&euro;</motion.span>
                      <span className="text-deck-gray-500 text-xs">/mois</span>
                    </div>
                  </div>
                  {isAnnual && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="text-[11px] text-accent-green font-medium mt-1 text-right">
                      Factur&eacute; annuellement ({displayPrice * 12}&euro;/an)
                    </motion.p>
                  )}
                  <div className="mt-5 h-px bg-deck-gray-300" />
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckIcon className="w-3.5 h-3.5 text-accent-green flex-shrink-0 mt-0.5" />
                        <span className="text-deck-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
