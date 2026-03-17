"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 27, suffix: "", label: "restaurants livr\u00e9s" },
  { value: 48, suffix: "h", label: "de d\u00e9lai moyen" },
  { value: 100, suffix: "%", label: "de satisfaction" },
];

export default function SocialProof() {
  return (
    <section className="py-10 bg-white border-y border-deck-gray-200">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="section-container"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center divide-y sm:divide-y-0 sm:divide-x divide-deck-gray-300">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-8 lg:px-14 py-3 sm:py-0">
              <div className="text-3xl md:text-4xl font-heading font-extrabold bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-deck-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
