"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { TESTIMONIALS } from "@/lib/constants";
import Badge from "@/components/ui/Badge";
import TextReveal from "@/components/ui/TextReveal";
import Tilt3DCard from "@/components/ui/Tilt3DCard";

const avatarPhotos = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="deck-blur-circle w-[350px] h-[350px] bg-primary/5 top-[-100px] right-[-100px]" />
      <div className="deck-blur-circle w-[250px] h-[250px] bg-gold/10 bottom-[-80px] left-[-80px]" />

      <div className="section-container relative">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center mb-16">
          <Badge variant="wine" className="mb-4">T&eacute;moignages</Badge>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
          <TextReveal
            as="h2"
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark"
          >
            Ce que disent nos restaurateurs
          </TextReveal>
          <p className="mt-3 text-sm text-deck-gray-500">Plus de 350 restaurateurs nous font confiance</p>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-8 mb-14 perspective-container"
        >
          {TESTIMONIALS.map((t, idx) => (
            <motion.div key={t.name} variants={fadeUp}>
              <Tilt3DCard intensity={12} className="bg-gradient-to-b from-white to-cream border border-deck-gray-300 rounded-2xl p-8 transition-all duration-300 hover:shadow-deck-3d shimmer-hover">
              {/* Stars - gold */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-dark text-[15px] leading-relaxed mb-8 min-h-[100px]">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Image
                    src={avatarPhotos[idx % avatarPhotos.length]}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover shrink-0 shadow-lg"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-accent-green rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div>
                  <p className="font-bold text-dark text-sm">{t.name}</p>
                  <p className="text-xs text-deck-gray-500">{t.role}, {t.restaurant} &mdash; {t.city}</p>
                </div>
              </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Guarantee badges */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="flex flex-wrap justify-center gap-3">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-green/5 border border-accent-green/20 text-accent-green text-sm font-semibold">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Satisfait ou rembours&eacute; 30 jours
          </span>
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-green/5 border border-accent-green/20 text-accent-green text-sm font-semibold">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            Satisfaction 100%
          </span>
        </motion.div>
      </div>
    </section>
  );
}
