"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PROBLEM } from "@/lib/constants";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function Problem() {
  return (
    <section className="py-6 lg:py-8">
      <div
        className="mx-4 lg:mx-8 rounded-[32px] relative overflow-hidden grain-overlay"
        style={{
          background: "linear-gradient(152deg, #1C1210 0%, #2A1520 40%, #4A1E3A 70%, #2A1520 100%)",
        }}
      >
        {/* Warm decorative blur circles */}
        <div className="absolute w-[400px] h-[400px] rounded-full bg-primary/15 blur-[120px] -top-[100px] -right-[100px] pointer-events-none" />
        <div className="absolute w-[300px] h-[300px] rounded-full bg-gold/10 blur-[100px] -bottom-[80px] -left-[80px] pointer-events-none" />

        {/* Subtle fork pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 400 200" fill="white">
            <path d="M50 20v60M45 20v24c0 6 2 10 5 10s5-4 5-10V20" strokeWidth="0.5" stroke="white" fill="none" />
            <path d="M150 30v60M145 30v24c0 6 2 10 5 10s5-4 5-10V30" strokeWidth="0.5" stroke="white" fill="none" />
            <path d="M250 15v60M245 15v24c0 6 2 10 5 10s5-4 5-10V15" strokeWidth="0.5" stroke="white" fill="none" />
            <path d="M350 25v60M345 25v24c0 6 2 10 5 10s5-4 5-10V25" strokeWidth="0.5" stroke="white" fill="none" />
          </svg>
        </div>

        <div className="section-container relative py-24 lg:py-32 z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            {/* Gold decorative line */}
            <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-heading font-bold text-white leading-tight">
              {PROBLEM.title}
            </h2>
            <p className="mt-5 text-base text-white/60 max-w-2xl mx-auto leading-relaxed">
              {PROBLEM.subtitle}
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-container"
          >
            {PROBLEM.stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                whileHover={{ y: -6, rotateX: 2, transition: { duration: 0.3 } }}
                className="text-center bg-white/[0.07] backdrop-blur-sm rounded-xl p-6 border border-white/[0.08] transition-all duration-300 hover:bg-white/[0.1] hover:border-gold/20"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-b from-white to-gold-light bg-clip-text text-transparent mb-3">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-white/50 text-sm leading-relaxed">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
