"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, scaleIn } from "@/lib/animations";
import Badge from "@/components/ui/Badge";

export default function VideoTestimonial() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-container">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <Badge variant="gold" className="mb-4">T&eacute;moignage vid&eacute;o</Badge>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark">
            D&eacute;couvrez l&rsquo;histoire de La&nbsp;Table&nbsp;d&rsquo;Or
          </h2>
          <p className="mt-4 text-base text-deck-gray-700 max-w-xl mx-auto">
            Comment ce restaurant lyonnais a doubl&eacute; ses r&eacute;servations en 3&nbsp;mois
          </p>
        </motion.div>

        {/* Video mockup */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-deck-lg grain-overlay">
            {/* Gradient background simulating thumbnail */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-amber-950 to-dark" />

            {/* Subtle warm overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-dark/30" />

            {/* Restaurant info overlay */}
            <div className="absolute top-6 left-6 z-10">
              <p className="text-gold font-heading font-bold text-lg md:text-xl">La Table d&rsquo;Or</p>
              <p className="text-white/60 text-sm">Lyon, France</p>
            </div>

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative cursor-pointer"
              >
                {/* Pulse ring */}
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full bg-white/20"
                />
                {/* Button circle */}
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl">
                  {/* Triangle play icon */}
                  <svg
                    className="w-8 h-8 md:w-10 md:h-10 text-primary ml-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                </div>
              </motion.div>
            </div>

            {/* Bottom bar */}
            <div className="absolute bottom-0 left-0 right-0 z-10 px-6 py-4 bg-gradient-to-t from-dark/80 to-transparent flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Fake progress bar */}
                <div className="w-32 md:w-48 h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="w-0 h-full bg-gold rounded-full" />
                </div>
                <span className="text-white/70 text-xs font-mono">02:34</span>
              </div>
              <span className="text-white/60 text-xs hidden sm:inline">
                Voir le t&eacute;moignage complet
              </span>
            </div>
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.blockquote variants={fadeUp} className="relative">
            {/* Decorative quote mark */}
            <span
              className="absolute -top-6 -left-2 text-6xl font-heading text-gold/20 select-none leading-none"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <p className="text-lg md:text-xl text-dark font-medium leading-relaxed italic">
              Depuis notre nouveau site, les r&eacute;servations ont explos&eacute;.
              On re&ccedil;oit des demandes m&ecirc;me le dimanche matin&nbsp;!
            </p>
          </motion.blockquote>

          <motion.div variants={fadeUp} className="mt-6">
            <p className="text-sm text-deck-gray-600">
              &mdash; Chef Jean-Pierre Dumont, La&nbsp;Table&nbsp;d&rsquo;Or, Lyon
            </p>

            {/* Gold stars */}
            <div className="flex items-center justify-center gap-1 mt-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-gold"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
