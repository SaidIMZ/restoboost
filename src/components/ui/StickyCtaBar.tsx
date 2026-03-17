"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function StickyCtaBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isFinalCtaVisible, setIsFinalCtaVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const finalCtaEl = document.getElementById("final-cta");
    if (!finalCtaEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFinalCtaVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(finalCtaEl);
    return () => observer.disconnect();
  }, []);

  const shouldShow = isVisible && !isDismissed && !isFinalCtaVisible;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-40"
        >
          <div className="bg-white/80 backdrop-blur-xl border-t border-deck-gray-300 shadow-deck-lg">
            <div className="max-w-7xl mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-4">
              <p className="text-dark font-heading font-semibold text-sm md:text-base hidden sm:block">
                Votre site pro en 48h
              </p>
              <p className="text-dark font-heading font-semibold text-sm sm:hidden">
                Site pro en 48h
              </p>

              <div className="flex items-center gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center font-heading font-semibold rounded-xl transition-all duration-300 gap-2 bg-gradient-to-r from-primary to-primary-dark text-white shadow-deck-glow hover:shadow-lg hover:scale-[1.02] px-5 py-2.5 text-sm md:px-6 md:py-3"
                >
                  Créer mon site
                  <span aria-hidden="true">&rarr;</span>
                </a>

                <button
                  onClick={() => setIsDismissed(true)}
                  className="p-1.5 rounded-lg text-deck-gray-500 hover:text-dark hover:bg-deck-gray-100 transition-colors"
                  aria-label="Fermer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
