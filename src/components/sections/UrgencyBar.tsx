"use client";

import { motion } from "framer-motion";
import { URGENCY } from "@/lib/constants";

export default function UrgencyBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-40 overflow-hidden">
      <div className="bg-gradient-to-r from-dark via-[#2A1520] to-primary-dark py-3 px-4">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <div className="section-container flex items-center justify-center gap-3 flex-wrap">
          <span className="relative inline-flex">
            <span className="inline-block w-2 h-2 bg-gold rounded-full animate-blink" />
            <span className="absolute inset-0 w-2 h-2 bg-gold rounded-full animate-blink opacity-40 blur-[3px]" />
          </span>

          <span className="text-white/70 text-sm">
            {URGENCY.text}{" "}
            <strong className="text-white">{URGENCY.textBold}</strong>
          </span>

          <span className="text-white/20">|</span>

          <motion.span
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="font-heading font-bold text-sm bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent"
          >
            {URGENCY.spotsRemaining} places restantes
          </motion.span>
        </div>
      </div>
    </div>
  );
}
