"use client";

import { motion } from "framer-motion";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "dark" | "gold";
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  onClick,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-heading font-semibold rounded-xl transition-all duration-300 gap-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-primary to-primary-dark text-white shadow-deck-glow hover:shadow-lg hover:scale-[1.02]",
    secondary:
      "bg-white text-dark border border-deck-gray-300 hover:border-primary hover:text-primary hover:shadow-deck",
    outline:
      "bg-transparent text-white border border-white/20 hover:bg-white/10 hover:border-white/40",
    dark: "bg-dark text-white hover:bg-dark/90 shadow-deck hover:shadow-deck-lg",
    gold: "bg-gradient-to-r from-gold-dark via-gold to-gold-light text-white shadow-deck-gold hover:shadow-lg hover:scale-[1.02]",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
