"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Badge from "@/components/ui/Badge";

const GUARANTEES = [
  {
    title: "Satisfait ou remboursé 30 jours",
    description:
      "Si votre site ne vous convient pas, nous vous remboursons intégralement dans les 30 premiers jours. Sans condition.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Livraison garantie en 48h",
    description:
      "Votre site est prêt en deux jours ouvrés maximum. Si nous dépassons ce délai, le premier mois est offert.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Support 7j/7 par téléphone",
    description:
      "Une question, un besoin ? Notre équipe est disponible tous les jours pour vous accompagner par téléphone ou par chat.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
      </svg>
    ),
  },
  {
    title: "Hébergement offert 1 an",
    description:
      "Votre hébergement, votre nom de domaine et les mises à jour de sécurité sont inclus pendant 12 mois.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 17.25v-.228a4.5 4.5 0 00-.12-1.03l-2.268-9.64a3.375 3.375 0 00-3.285-2.602H7.923a3.375 3.375 0 00-3.285 2.602l-2.268 9.64a4.5 4.5 0 00-.12 1.03v.228m19.5 0a3 3 0 01-3 3H5.25a3 3 0 01-3-3m19.5 0a3 3 0 00-3-3H5.25a3 3 0 00-3 3m16.5 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
];

export default function Guarantees() {
  return (
    <section id="garanties" className="py-28 lg:py-32 bg-white relative overflow-hidden">
      {/* Decorative gold line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-gold to-gold-light rounded-full" />

      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-20"
        >
          <Badge variant="wine" className="mb-5">Nos garanties</Badge>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-heading font-bold text-dark leading-tight">
            Zéro risque, que des <br className="hidden md:block" />
            résultats concrets
          </h2>
          <p className="mt-5 text-deck-gray-700 text-lg max-w-2xl mx-auto leading-relaxed">
            Nous nous engageons à vos côtés avec des garanties claires et sans ambiguïté.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {GUARANTEES.map((guarantee) => (
            <motion.div
              key={guarantee.title}
              variants={fadeUp}
              whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
              className="group bg-white border border-deck-gray-300 rounded-2xl p-7 text-center transition-all duration-300 hover:shadow-deck-lg hover:border-primary/20"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-gold flex items-center justify-center text-white mx-auto mb-6 transition-transform duration-300 group-hover:scale-110">
                {guarantee.icon}
              </div>
              <h3 className="text-base font-heading font-bold text-dark mb-3 leading-snug">
                {guarantee.title}
              </h3>
              <p className="text-deck-gray-700 text-sm leading-relaxed">
                {guarantee.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
