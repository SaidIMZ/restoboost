"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function RoiCalculator() {
  const [couverts, setCouverts] = useState(60);
  const [ticket, setTicket] = useState(25);
  const [taux, setTaux] = useState(15);

  const monthlyLost = useMemo(
    () => Math.round(couverts * ticket * (taux / 100) * 30),
    [couverts, ticket, taux]
  );

  const yearlyLost = monthlyLost * 12;
  const daysToRoi = Math.max(1, Math.round(299 / (monthlyLost / 30)));

  const handleCta = () => {
    const el = document.getElementById("hero-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <Badge variant="wine" className="mb-4">Simulateur</Badge>
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark">
            Combien de clients perdez-vous chaque mois&nbsp;?
          </h2>
          <p className="mt-4 text-base text-deck-gray-700 max-w-xl mx-auto">
            D&eacute;couvrez l&rsquo;impact d&rsquo;un site web professionnel sur votre chiffre d&rsquo;affaires
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-gradient-to-b from-cream to-white rounded-2xl border border-deck-gray-200 p-6 md:p-8 lg:p-10"
        >
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Sliders */}
            <motion.div variants={fadeUp} className="space-y-8">
              <SliderField
                label="Couverts par jour"
                value={couverts}
                onChange={setCouverts}
                min={20}
                max={200}
                step={5}
                suffix=""
              />
              <SliderField
                label="Ticket moyen"
                value={ticket}
                onChange={setTicket}
                min={10}
                max={80}
                step={5}
                suffix="&euro;"
              />
              <SliderField
                label="Taux de clients web estim&eacute;"
                value={taux}
                onChange={setTaux}
                min={5}
                max={40}
                step={5}
                suffix="%"
              />
            </motion.div>

            {/* Results */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center justify-center text-center"
            >
              <p className="text-sm font-semibold text-deck-gray-600 uppercase tracking-wider mb-3">
                Vous pourriez gagner
              </p>
              <motion.span
                key={monthlyLost}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="block text-5xl md:text-6xl lg:text-7xl font-heading font-black bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent"
              >
                {monthlyLost.toLocaleString("fr-FR")}&euro;
              </motion.span>
              <p className="text-lg text-deck-gray-700 mt-2">de plus par mois</p>

              <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent my-6" />

              <motion.p
                key={yearlyLost}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="text-2xl md:text-3xl font-heading font-bold text-dark"
              >
                Soit{" "}
                <span className="bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
                  {yearlyLost.toLocaleString("fr-FR")}&euro;
                </span>{" "}
                par an
              </motion.p>

              <p className="mt-6 text-sm text-deck-gray-600 max-w-sm">
                Un site RestoBoost &agrave; partir de{" "}
                <span className="font-semibold text-dark">299&euro;</span> &mdash; rentabilis&eacute; en{" "}
                <span className="font-semibold text-primary">{daysToRoi} jour{daysToRoi > 1 ? "s" : ""}</span>
              </p>

              <p className="mt-3 text-[10px] text-deck-gray-500 max-w-sm text-center">
                Calcul bas&eacute; sur une estimation moyenne de 15% d&rsquo;augmentation de visibilit&eacute; locale. Les r&eacute;sultats peuvent varier selon l&rsquo;emplacement.
              </p>

              <Button variant="primary" size="lg" onClick={handleCta} className="mt-8">
                Obtenir mon devis gratuit &rarr;
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

interface SliderFieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  suffix: string;
}

function SliderField({ label, value, onChange, min, max, step, suffix }: SliderFieldProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-dark">{label}</span>
        <span className="text-sm font-bold text-primary tabular-nums">
          {value}
          <span dangerouslySetInnerHTML={{ __html: suffix }} />
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer accent-primary"
        style={{
          background: `linear-gradient(to right, #8B2252 0%, #8B2252 ${pct}%, #E5E0DB ${pct}%, #E5E0DB 100%)`,
        }}
      />
      <div className="flex justify-between mt-1">
        <span className="text-xs text-deck-gray-500">
          {min}
          <span dangerouslySetInnerHTML={{ __html: suffix }} />
        </span>
        <span className="text-xs text-deck-gray-500">
          {max}
          <span dangerouslySetInnerHTML={{ __html: suffix }} />
        </span>
      </div>
    </div>
  );
}
