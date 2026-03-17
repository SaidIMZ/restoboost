"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, slideInLeft, staggerContainer } from "@/lib/animations";
import { FAQ_ITEMS } from "@/lib/constants";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${
      isOpen ? "border-primary/20 shadow-deck bg-gradient-to-b from-white to-cream" : "border-deck-gray-300 bg-white hover:border-deck-gray-500/30"
    }`}>
      <button onClick={onToggle} className="w-full flex items-center justify-between p-5 text-left" aria-expanded={isOpen}>
        <span className="font-heading font-semibold text-dark pr-4 text-sm leading-snug">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
            isOpen ? "bg-primary text-white" : "bg-cream-dark border border-deck-gray-300 text-dark"
          }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}>
            <div className="px-5 pb-5 text-deck-gray-700 text-sm leading-relaxed">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="section-container">
        <div className="grid lg:grid-cols-[1fr,1.2fr] gap-16 lg:gap-20 items-start">
          <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="lg:sticky lg:top-32">
            <Badge variant="wine" className="mb-4">FAQ</Badge>
            <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mb-6" />
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-heading font-bold text-dark leading-tight">
              Questions fr&eacute;quentes
            </h2>
            <p className="mt-4 text-base text-deck-gray-700 leading-relaxed max-w-md">
              Tout ce que vous devez savoir avant de nous confier votre site. Une question en plus ? Contactez-nous directement.
            </p>
            {/* Decorative fork icon */}
            <div className="mt-8 opacity-10">
              <svg className="w-24 h-24 text-primary" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth={0.8}>
                <path d="M20 5v20M15 5v8c0 3 2 5 5 5s5-2 5-5V5M20 25v30" />
                <path d="M40 5c0 8-3 12-5 14v36M35 5v14" />
              </svg>
            </div>
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="space-y-3 max-w-2xl">
            {FAQ_ITEMS.map((item, idx) => (
              <motion.div key={item.question} variants={fadeUp}>
                <FAQItem question={item.question} answer={item.answer} isOpen={openIndex === idx} onToggle={() => setOpenIndex(openIndex === idx ? null : idx)} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA after FAQ */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 text-center bg-gradient-to-br from-cream to-cream-dark rounded-2xl border border-deck-gray-300 p-10"
        >
          <p className="text-lg font-heading font-bold text-dark mb-2">
            Encore des questions ?
          </p>
          <p className="text-sm text-deck-gray-600 mb-6">
            Notre &eacute;quipe est disponible pour vous r&eacute;pondre en moins de 24h.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => {
                document.getElementById("hero-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            >
              Cr&eacute;er mon site maintenant
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Button>
            <a
              href="tel:+33767857105"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Ou appelez-nous : 07 67 85 71 05
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
