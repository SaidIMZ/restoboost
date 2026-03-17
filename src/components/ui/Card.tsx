"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
  gradient = false,
}: CardProps) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={hover ? { y: -4, transition: { duration: 0.3 } } : undefined}
      className={`rounded-xl border border-deck-gray-200 p-8 transition-all duration-300 ${
        gradient ? "bg-deck-card" : "bg-white"
      } ${hover ? "hover:shadow-deck" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
