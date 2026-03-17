"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Small delay so it doesn't flash on load
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "all");
    setVisible(false);
  };

  const acceptEssential = () => {
    localStorage.setItem("cookie-consent", "essential");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-[420px] z-[200]"
        >
          <div className="bg-white rounded-2xl shadow-deck-3d border border-deck-gray-200 p-5 relative overflow-hidden">
            {/* Top gradient accent */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-gold to-primary-dark rounded-t-2xl" />

            <div className="flex items-start gap-3 mb-4">
              <span className="text-2xl shrink-0">🍪</span>
              <div>
                <p className="font-heading font-bold text-dark text-sm mb-1">
                  Ce site utilise des cookies
                </p>
                <p className="text-xs text-deck-gray-600 leading-relaxed">
                  Nous utilisons des cookies pour améliorer votre expérience et analyser notre trafic. Vous pouvez choisir d&apos;accepter tous les cookies ou uniquement les essentiels.
                </p>
              </div>
            </div>

            <AnimatePresence>
              {showDetails && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mb-4 overflow-hidden"
                >
                  <div className="space-y-2 border border-deck-gray-200 rounded-xl p-3 bg-cream text-xs">
                    <div className="flex items-start gap-2">
                      <span className="text-accent-green font-bold mt-0.5">✓</span>
                      <div>
                        <p className="font-semibold text-dark">Cookies essentiels</p>
                        <p className="text-deck-gray-500">Fonctionnement du site (toujours actifs)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-gold font-bold mt-0.5">○</span>
                      <div>
                        <p className="font-semibold text-dark">Cookies analytiques</p>
                        <p className="text-deck-gray-500">Mesure d&apos;audience anonyme (Plausible)</p>
                      </div>
                    </div>
                    <p className="text-deck-gray-400 pt-1">
                      Voir notre{" "}
                      <a href="/confidentialite" className="underline hover:text-primary">politique de confidentialité</a>.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-2">
              <button
                onClick={accept}
                className="flex-1 bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-semibold py-2.5 rounded-xl hover:opacity-90 transition-opacity"
              >
                Tout accepter
              </button>
              <button
                onClick={acceptEssential}
                className="flex-1 bg-cream-dark text-dark text-sm font-semibold py-2.5 rounded-xl border border-deck-gray-300 hover:border-deck-gray-500/30 transition-colors"
              >
                Essentiels seulement
              </button>
            </div>

            <button
              onClick={() => setShowDetails(!showDetails)}
              className="mt-3 w-full text-xs text-deck-gray-400 hover:text-primary transition-colors text-center"
            >
              {showDetails ? "Masquer les détails ▲" : "Personnaliser ▼"}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
