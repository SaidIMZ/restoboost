"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { BENEFITS } from "@/lib/constants";
import Badge from "@/components/ui/Badge";
import TextReveal from "@/components/ui/TextReveal";

const icons: Record<string, React.ReactNode> = {
  calendar: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  ),
  shield: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  search: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
};

export default function Benefits() {
  return (
    <section id="avantages" className="py-28 lg:py-32 bg-white">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-20"
        >
          <Badge variant="wine" className="mb-5">Avantages</Badge>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
          <TextReveal
            as="h2"
            className="text-3xl md:text-4xl lg:text-[42px] font-heading font-bold text-dark leading-tight"
          >
            Pourquoi les restaurateurs choisissent RestoBoost
          </TextReveal>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-8 perspective-container"
        >
          {BENEFITS.map((benefit) => (
            <motion.div
              key={benefit.icon}
              variants={fadeUp}
              whileHover={{ y: -8, rotateX: 2, rotateY: -2, transition: { duration: 0.4, ease: "easeOut" } }}
              className="group bg-gradient-to-b from-white to-cream border border-deck-gray-300 rounded-2xl p-8 transition-all duration-300 hover:shadow-deck-3d hover:border-primary/20 card-3d shimmer-hover"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary-soft flex items-center justify-center text-primary mb-6 transition-all duration-300 group-hover:shadow-deck-glow group-hover:scale-110"
                style={{ transform: "translateZ(20px)" }}
              >
                {icons[benefit.icon]}
              </div>
              <h3 className="text-lg font-heading font-bold text-dark mb-3 leading-snug">
                {benefit.title}
              </h3>
              <p className="text-deck-gray-700 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
