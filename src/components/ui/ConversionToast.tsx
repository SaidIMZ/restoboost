"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NOTIFICATIONS = [
  {
    emoji: "🍽️",
    text: "Le Petit Bistrot (Paris) vient de commander son site",
    time: "il y a 3 min",
  },
  {
    emoji: "⭐",
    text: "Restaurant Chez Marie (Lyon) — site livré",
    time: "il y a 2h",
  },
  {
    emoji: "🎉",
    text: "La Brasserie du Parc (Bordeaux) vient de recevoir son devis",
    time: "il y a 8 min",
  },
  {
    emoji: "🍷",
    text: "L'Auberge Provençale (Marseille) a lancé son site",
    time: "il y a 12 min",
  },
  {
    emoji: "🔥",
    text: "Trattoria Bella (Nice) vient de souscrire au forfait Pro",
    time: "il y a 5 min",
  },
  {
    emoji: "✨",
    text: "Le Comptoir Gourmand (Toulouse) — site mis en ligne",
    time: "il y a 1h",
  },
];

export default function ConversionToast() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissedPermanently, setIsDismissedPermanently] = useState(false);

  const showNext = useCallback(() => {
    if (isDismissedPermanently) return;
    setIsVisible(true);

    const hideTimeout = setTimeout(() => {
      setIsVisible(false);
      setCurrentIndex((prev) => (prev + 1) % NOTIFICATIONS.length);
    }, 4000);

    return () => clearTimeout(hideTimeout);
  }, [isDismissedPermanently]);

  useEffect(() => {
    if (isDismissedPermanently) return;

    // Initial delay of 8 seconds
    const initialTimeout = setTimeout(() => {
      showNext();
    }, 8000);

    return () => clearTimeout(initialTimeout);
  }, [isDismissedPermanently, showNext]);

  useEffect(() => {
    if (isDismissedPermanently || isVisible) return;

    // Wait 15-20 seconds between toasts
    const delay = 15000 + Math.random() * 5000;
    const nextTimeout = setTimeout(() => {
      showNext();
    }, delay);

    return () => clearTimeout(nextTimeout);
  }, [isVisible, isDismissedPermanently, showNext]);

  if (isDismissedPermanently) return null;

  const notification = NOTIFICATIONS[currentIndex];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed bottom-20 md:bottom-24 left-4 md:left-6 z-50 max-w-xs md:max-w-sm"
        >
          <div className="bg-white/90 backdrop-blur-xl border border-deck-gray-300 rounded-xl shadow-deck-lg p-4 pr-10 relative">
            <button
              onClick={() => {
                setIsVisible(false);
                setIsDismissedPermanently(true);
              }}
              className="absolute top-2 right-2 p-1 rounded-md text-deck-gray-500 hover:text-dark hover:bg-deck-gray-100 transition-colors"
              aria-label="Fermer les notifications"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0" aria-hidden="true">
                {notification.emoji}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-dark leading-snug">
                  {notification.text}
                </p>
                <p className="text-xs text-deck-gray-500 mt-1">
                  {notification.time}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
