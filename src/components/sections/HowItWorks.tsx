"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { HOW_IT_WORKS } from "@/lib/constants";
import Badge from "@/components/ui/Badge";

const stepIcons: Record<string, React.ReactNode> = {
  phone: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  ),
  camera: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
    </svg>
  ),
  code: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
  rocket: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
  ),
};

/* Step card variant with sequential stagger */
const stepVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: i * 0.25 },
  }),
};

/* Shimmer animation for the connecting line */
const shimmerLine = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, delay: 0.3 },
  },
};

export default function HowItWorks() {
  return (
    <section className="py-8 lg:py-12">
      <div className="bg-deck-hero rounded-[32px] mx-4 lg:mx-8 py-20 lg:py-28 relative overflow-hidden grain-overlay">
        {/* Decorative warm blur */}
        <div className="deck-blur-circle w-[250px] h-[250px] bg-primary/8 top-[-60px] left-[-60px]" />
        <div className="deck-blur-circle w-[200px] h-[200px] bg-gold/15 bottom-[-40px] right-[-40px]" />

        {/* Shimmer keyframes */}
        <style jsx>{`
          @keyframes timeline-shimmer {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          @keyframes timeline-shimmer-vertical {
            0% { background-position: center -200%; }
            100% { background-position: center 200%; }
          }
        `}</style>

        <div className="section-container relative z-10">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-20"
          >
            <Badge variant="wine" className="mb-4">Comment &ccedil;a marche</Badge>
            <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark">
              4 &eacute;tapes simples
            </h2>
            <p className="mt-4 text-base text-deck-gray-700 max-w-lg mx-auto">
              De votre appel &agrave; votre site en ligne, en 48h chrono
            </p>
          </motion.div>

          {/* ===== DESKTOP HORIZONTAL TIMELINE (md+) ===== */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="hidden md:block relative"
          >
            {/* Horizontal connecting line with shimmer */}
            <motion.div
              variants={shimmerLine}
              className="absolute top-[28px] left-[16.67%] right-[16.67%] h-[2px] z-0"
            >
              {/* Fork trail dotted pattern */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, transparent, transparent 6px, rgba(212,165,116,0.18) 6px, rgba(212,165,116,0.18) 8px)",
                }}
              />
              {/* Animated shimmer dashed line */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, transparent 0%, #D4A574 25%, #8B2252 50%, #D4A574 75%, transparent 100%)",
                  backgroundSize: "200% 100%",
                  maskImage:
                    "repeating-linear-gradient(to right, transparent, transparent 4px, black 4px, black 12px)",
                  WebkitMaskImage:
                    "repeating-linear-gradient(to right, transparent, transparent 4px, black 4px, black 12px)",
                  animation: "timeline-shimmer 4s linear infinite",
                  opacity: 0.5,
                }}
              />
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 perspective-container">
              {HOW_IT_WORKS.map((step, i) => (
                <motion.div
                  key={step.step}
                  custom={i}
                  variants={stepVariant}
                  whileHover={{ y: -6, rotateY: -3, transition: { duration: 0.4 } }}
                  className="text-center relative"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Numbered circle with gradient */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-gold flex items-center justify-center mx-auto mb-5 relative z-10 shadow-deck-glow ring-4 ring-white/80">
                    <span className="text-white font-heading font-bold text-lg">{step.step}</span>
                  </div>

                  {/* Icon below circle */}
                  <div className="w-12 h-12 rounded-xl bg-white/60 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 text-primary/80">
                    {stepIcons[step.icon]}
                  </div>

                  {/* Outlined decorative number */}
                  <div
                    className="text-[80px] lg:text-[96px] font-heading font-black leading-none mb-4 select-none"
                    style={{
                      WebkitTextStroke: "2px #D4A574",
                      WebkitTextFillColor: "transparent",
                      opacity: 0.1,
                    }}
                  >
                    {String(step.step).padStart(2, "0")}
                  </div>

                  <h3 className="text-xl font-heading font-bold text-dark mb-3">{step.title}</h3>
                  <p className="text-deck-gray-700 text-sm leading-relaxed max-w-[300px] mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ===== MOBILE VERTICAL TIMELINE ===== */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="md:hidden relative"
          >
            {/* Vertical connecting line on the left */}
            <motion.div
              variants={shimmerLine}
              className="absolute left-[27px] top-[28px] bottom-[28px] w-[2px] z-0"
            >
              {/* Fork trail dotted pattern */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, transparent, transparent 6px, rgba(212,165,116,0.18) 6px, rgba(212,165,116,0.18) 8px)",
                }}
              />
              {/* Animated shimmer dashed line */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, transparent 0%, #D4A574 25%, #8B2252 50%, #D4A574 75%, transparent 100%)",
                  backgroundSize: "100% 200%",
                  maskImage:
                    "repeating-linear-gradient(to bottom, transparent, transparent 4px, black 4px, black 12px)",
                  WebkitMaskImage:
                    "repeating-linear-gradient(to bottom, transparent, transparent 4px, black 4px, black 12px)",
                  animation: "timeline-shimmer-vertical 4s linear infinite",
                  opacity: 0.5,
                }}
              />
            </motion.div>

            <div className="flex flex-col gap-12">
              {HOW_IT_WORKS.map((step, i) => (
                <motion.div
                  key={step.step}
                  custom={i}
                  variants={stepVariant}
                  className="flex items-start gap-5 relative"
                >
                  {/* Left: numbered circle */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-gold flex items-center justify-center relative z-10 shadow-deck-glow ring-4 ring-white/80">
                    <span className="text-white font-heading font-bold text-lg">{step.step}</span>
                  </div>

                  {/* Right: content */}
                  <div
                    className="flex-1 pt-1"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-lg bg-white/60 backdrop-blur-sm flex items-center justify-center mb-3 text-primary/80">
                      {stepIcons[step.icon]}
                    </div>

                    <h3 className="text-lg font-heading font-bold text-dark mb-2">{step.title}</h3>
                    <p className="text-deck-gray-700 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
