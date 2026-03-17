"use client";

import { motion } from "framer-motion";
import { slideInLeft, slideInRight, fadeUp } from "@/lib/animations";
import { BEFORE_AFTER } from "@/lib/constants";
import Badge from "@/components/ui/Badge";

function BadSiteMockup() {
  return (
    <div className="bg-gray-200 rounded-xl border border-gray-300 overflow-hidden mb-6 max-h-[180px]">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-300 border-b border-gray-400">
        <div className="w-2 h-2 rounded-full bg-red-400" />
        <div className="w-2 h-2 rounded-full bg-yellow-400" />
        <div className="w-2 h-2 rounded-full bg-green-400" />
        <div className="flex-1 mx-2">
          <div className="bg-white rounded px-2 py-0.5 text-[8px] text-gray-400 text-center">geocities.com/~chezjean</div>
        </div>
      </div>
      <div className="bg-gray-100 px-4 py-3 text-center">
        <p className="text-gray-800 font-bold text-xs uppercase tracking-wider" style={{ fontFamily: "serif" }}>*** RESTAURANT CHEZ JEAN ***</p>
        <p className="text-[8px] text-red-600 mt-1 italic">OUVERT 7J/7 !!!</p>
        <div className="mt-2 mx-auto w-16 h-px bg-gray-400" />
        <p className="text-[8px] text-gray-500 mt-2 italic">Derni&egrave;re mise &agrave; jour : 2019</p>
        <div className="mt-2 bg-yellow-200 border border-yellow-400 rounded px-2 py-1">
          <p className="text-[7px] text-yellow-800">🚧 Page en construction 🚧</p>
        </div>
      </div>
    </div>
  );
}

function GoodSiteMockup() {
  return (
    <div className="bg-white rounded-xl border border-deck-gray-200 overflow-hidden mb-6 max-h-[180px] shadow-deck">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-cream-dark border-b border-deck-gray-200">
        <div className="w-2 h-2 rounded-full bg-red-400" />
        <div className="w-2 h-2 rounded-full bg-yellow-400" />
        <div className="w-2 h-2 rounded-full bg-green-400" />
        <div className="flex-1 mx-2">
          <div className="bg-white rounded px-2 py-0.5 text-[8px] text-deck-gray-500 border border-deck-gray-200 text-center flex items-center justify-center gap-1">
            <svg className="w-2 h-2 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2z" clipRule="evenodd" />
            </svg>
            chezjean.fr
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-br from-amber-900 via-amber-800 to-orange-700 px-4 py-4 relative">
        <div className="absolute inset-0 bg-black/15" />
        <div className="relative">
          <p className="text-white/60 text-[8px] tracking-[0.15em] uppercase">Cuisine fran&ccedil;aise</p>
          <h4 className="text-white font-heading font-bold text-sm mt-0.5">Chez Jean</h4>
          <div className="flex items-center gap-0.5 mt-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-2 h-2 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-2 bg-white">
        <div className="flex gap-3">
          <span className="text-[8px] text-dark font-medium">Menu</span>
          <span className="text-[8px] text-primary font-semibold">R&eacute;server</span>
        </div>
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white text-[7px] font-semibold px-2 py-1 rounded">R&eacute;server &rarr;</div>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="section-container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center mb-14">
          <Badge variant="wine" className="mb-5">Transformation</Badge>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-heading font-bold text-dark leading-tight">La transformation RestoBoost</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl p-8 border border-deck-gray-300 border-l-4 border-l-accent-red bg-cream-dark"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-red/10 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-accent-red" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-dark">{BEFORE_AFTER.before.title}</h3>
            </div>
            <BadSiteMockup />
            <ul className="space-y-4">
              {BEFORE_AFTER.before.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="w-4 h-4 text-accent-red/50 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  <span className="text-deck-gray-700 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl p-8 border border-primary/10 border-l-4 border-l-accent-green bg-deck-card"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-green/10 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-dark">{BEFORE_AFTER.after.title}</h3>
            </div>
            <GoodSiteMockup />
            <ul className="space-y-4">
              {BEFORE_AFTER.after.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-deck-gray-700 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
          className="bg-white rounded-2xl border border-deck-gray-300 p-8 lg:p-10"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center divide-y sm:divide-y-0 sm:divide-x divide-deck-gray-300">
            {BEFORE_AFTER.results.map((result) => (
              <div key={result.label} className="text-center px-8 lg:px-12 py-4 sm:py-0">
                <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent mb-1">{result.value}</div>
                <p className="text-deck-gray-700 text-sm">{result.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
