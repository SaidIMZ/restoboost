"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { COMPARISON } from "@/lib/constants";
import Badge from "@/components/ui/Badge";

export default function Comparison() {
  return (
    <section className="py-24 bg-white">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <Badge variant="wine" className="mb-4">Comparaison</Badge>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark">
            Pourquoi RestoBoost et pas une autre solution ?
          </h2>
          <p className="mt-6 text-3xl md:text-4xl font-heading font-extrabold bg-gradient-to-r from-primary via-primary-dark to-primary bg-clip-text text-transparent leading-tight">
            Vous &eacute;conomisez jusqu&apos;&agrave; 4 000&euro;
          </p>
        </motion.div>

        {/* Desktop table */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="hidden md:block rounded-2xl border border-deck-gray-300"
        >
          <motion.table variants={fadeUp} className="w-full">
            <thead>
              <tr>
                <th className="text-left py-5 px-6 text-deck-gray-500 font-medium text-sm bg-cream-dark border-b border-deck-gray-300" />
                {COMPARISON.columns.map((col) => (
                  <th
                    key={col.name}
                    className={`py-5 px-4 text-center border-b border-deck-gray-300 relative ${
                      col.highlight ? "bg-primary/5" : "bg-cream-dark"
                    }`}
                  >
                    {col.highlight && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-gold rounded-t-2xl" />
                    )}
                    <div className={`font-heading font-bold text-base ${col.highlight ? "text-primary" : "text-dark"}`}>
                      {col.name}
                    </div>
                    <div className={`text-xs mt-1 font-normal ${col.highlight ? "text-primary/60" : "text-deck-gray-500"}`}>
                      {col.price}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.features.map((feature, idx) => (
                <tr key={feature} className="border-b border-deck-gray-300/50 last:border-0">
                  <td className="py-5 px-6 text-dark text-sm font-medium">{feature}</td>
                  {COMPARISON.columns.map((col) => (
                    <td key={`${col.name}-${feature}`} className={`py-5 px-4 text-center ${col.highlight ? "bg-primary/[0.03]" : ""}`}>
                      {col.values[idx] ? (
                        <div className="w-7 h-7 rounded-full bg-accent-green/10 flex items-center justify-center mx-auto">
                          <svg className="w-4 h-4 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-deck-gray-100 flex items-center justify-center mx-auto">
                          <svg className="w-4 h-4 text-deck-gray-500/40" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </motion.table>
        </motion.div>

        {/* Mobile cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="md:hidden space-y-4"
        >
          {COMPARISON.columns.map((col) => (
            <motion.div
              key={col.name}
              variants={fadeUp}
              className={`rounded-2xl p-6 border ${
                col.highlight
                  ? "border-primary/20 bg-primary/5 shadow-deck"
                  : "border-deck-gray-300 bg-white"
              } relative overflow-hidden`}
            >
              {col.highlight && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-gold" />
              )}
              <div className="flex items-center justify-between mb-4">
                <div className={`font-heading font-bold text-lg ${col.highlight ? "text-primary" : "text-dark"}`}>
                  {col.name}
                </div>
                <div className={`text-sm font-medium ${col.highlight ? "text-primary/70" : "text-deck-gray-500"}`}>
                  {col.price}
                </div>
              </div>
              <ul className="space-y-3">
                {COMPARISON.features.map((feature, idx) => (
                  <li key={feature} className="flex items-center gap-3">
                    {col.values[idx] ? (
                      <div className="w-6 h-6 rounded-full bg-accent-green/10 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3.5 h-3.5 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-deck-gray-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3.5 h-3.5 text-deck-gray-500/40" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                    <span className={`text-sm ${col.values[idx] ? "text-dark" : "text-deck-gray-400"}`}>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
