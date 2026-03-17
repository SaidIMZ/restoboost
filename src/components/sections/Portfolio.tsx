"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Badge from "@/components/ui/Badge";

interface MockupData {
  name: string;
  type: string;
  city: string;
  rating: string;
  heroImage: string;
  btnText: string;
  tag: string;
  demoUrl: string;
  domain: string;
}

const mockups: MockupData[] = [
  {
    name: "La Table d\u2019Or",
    type: "Restaurant gastronomique",
    city: "Lyon",
    rating: "4.9",
    heroImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    btnText: "R\u00e9server",
    tag: "Gastronomique",
    demoUrl: "/demo/la-table-dor",
    domain: "latabledorr.fr",
  },
  {
    name: "Le Petit Bistrot",
    type: "Bistrot parisien",
    city: "Paris 11e",
    rating: "4.8",
    heroImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    btnText: "R\u00e9server",
    tag: "Bistrot",
    demoUrl: "/demo/le-petit-bistrot",
    domain: "lepetitbistrot.fr",
  },
  {
    name: "Pizzeria Roma",
    type: "Pizzeria artisanale",
    city: "Marseille",
    rating: "4.8",
    heroImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    btnText: "Commander",
    tag: "Pizzeria",
    demoUrl: "/demo/pizzeria-roma",
    domain: "pizzeriaroma.fr",
  },
];

function SiteMockup({ data }: { data: MockupData }) {
  return (
    <a
      href={data.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white rounded-2xl shadow-deck border border-deck-gray-200 overflow-hidden transition-all duration-300 hover:shadow-deck-3d group cursor-pointer"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-cream-dark border-b border-deck-gray-200">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-3">
          <div className="bg-white rounded px-2 py-0.5 text-[9px] text-deck-gray-500 border border-deck-gray-200 text-center truncate flex items-center justify-center gap-1">
            <svg className="w-2 h-2 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2z" clipRule="evenodd" />
            </svg>
            {data.domain}
          </div>
        </div>
      </div>

      {/* Hero image preview */}
      <div className="relative h-44 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={data.heroImage}
          alt={data.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-white/60 text-[9px] tracking-[0.15em] uppercase">{data.type}</p>
          <h4 className="text-white font-heading font-bold text-xl mt-1">{data.name}</h4>
          <div className="flex items-center gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-3 h-3 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-white/70 text-[10px] ml-1">{data.rating}</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-5 py-4 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <span className="text-[10px] text-dark font-medium">Menu</span>
            <span className="text-[10px] text-deck-gray-500">Avis</span>
            <span className="text-[10px] text-deck-gray-500">Contact</span>
          </div>
          <div className="bg-gradient-to-r from-primary to-primary-dark text-white text-[9px] font-semibold px-3 py-1.5 rounded-lg">
            {data.btnText} &rarr;
          </div>
        </div>
      </div>
    </a>
  );
}

function PhoneMockup({ data }: { data: MockupData }) {
  return (
    <div className="relative mx-auto w-[180px] h-[360px]">
      {/* iPhone frame */}
      <div className="absolute inset-0 bg-dark rounded-[32px] shadow-deck-3d p-[6px]">
        <div className="w-full h-full bg-white rounded-[26px] overflow-hidden relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-dark rounded-b-2xl z-10" />
          {/* Status bar */}
          <div className="h-8 bg-dark flex items-end justify-between px-5 pb-0.5">
            <span className="text-white text-[7px] font-medium">9:41</span>
            <div className="flex items-center gap-1">
              <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.076 13.308-5.076 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          {/* Content */}
          <div className="relative h-[calc(100%-32px)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.heroImage} alt={data.name} className="w-full h-40 object-cover" />
            <div className="absolute top-24 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent h-16" />
            <div className="absolute top-28 left-3 right-3">
              <p className="text-white text-[8px] font-bold">{data.name}</p>
              <p className="text-white/60 text-[6px]">{data.type} &bull; {data.city}</p>
            </div>
            <div className="p-3 space-y-2">
              <div className="flex gap-2">
                <div className="flex-1 bg-gradient-to-r from-primary to-primary-dark text-white text-[7px] font-semibold py-1.5 rounded-lg text-center">
                  {data.btnText}
                </div>
                <div className="flex-1 border border-deck-gray-200 text-dark text-[7px] font-medium py-1.5 rounded-lg text-center">
                  Menu
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 bg-deck-gray-200 rounded-full w-full" />
                <div className="h-1.5 bg-deck-gray-200 rounded-full w-4/5" />
                <div className="h-1.5 bg-deck-gray-200 rounded-full w-3/5" />
              </div>
              <div className="flex gap-1.5 mt-2">
                <div className="w-12 h-10 bg-deck-gray-200 rounded-lg" />
                <div className="w-12 h-10 bg-deck-gray-200 rounded-lg" />
                <div className="w-12 h-10 bg-deck-gray-200 rounded-lg" />
              </div>
            </div>
          </div>
          {/* Home indicator */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-16 h-1 bg-dark/30 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section className="py-28 lg:py-32 bg-white">
      <div className="section-container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center mb-20">
          <Badge variant="wine" className="mb-5">Nos r&eacute;alisations</Badge>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-heading font-bold text-dark leading-tight">
            Des sites qui donnent faim
          </h2>
          <p className="mt-4 text-base text-deck-gray-700 max-w-lg mx-auto">
            D&eacute;couvrez quelques-uns des sites que nous avons cr&eacute;&eacute;s pour nos restaurateurs
          </p>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-8 perspective-container"
        >
          {mockups.map((data) => (
            <motion.div key={data.name} variants={fadeUp}
              whileHover={{ y: -8, rotateX: 2, rotateY: -2, transition: { duration: 0.4, ease: "easeOut" } }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <SiteMockup data={data} />
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="text-xs text-deck-gray-500 bg-cream-dark px-3 py-1 rounded-full">{data.tag}</span>
                <a
                  href={data.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Voir le site
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile-First showcase */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-accent-green/10 text-accent-green text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            100% Mobile-First
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-dark mb-3">
            Parfaits sur smartphone
          </h3>
          <p className="text-sm text-deck-gray-600 max-w-md mx-auto mb-12">
            70% de vos clients vous cherchent sur mobile. Nos sites sont con&ccedil;us mobile-first pour une exp&eacute;rience parfaite.
          </p>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-wrap justify-center gap-8 md:gap-12"
          >
            {mockups.map((data) => (
              <motion.div key={`phone-${data.name}`} variants={fadeUp}>
                <PhoneMockup data={data} />
                <p className="text-xs text-deck-gray-600 font-medium mt-4">{data.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
