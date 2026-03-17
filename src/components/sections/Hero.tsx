"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, staggerContainer, scaleIn } from "@/lib/animations";
import { HERO } from "@/lib/constants";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import MagneticButton from "@/components/ui/MagneticButton";
import FloatingParticles from "@/components/ui/FloatingParticles";
import Confetti from "@/components/ui/Confetti";

/* ---------- Portfolio preview cards ---------- */
function PortfolioCard({
  site,
  index,
}: {
  site: { name: string; type: string; url: string; image: string };
  index: number;
}) {
  return (
    <motion.a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + index * 0.15, duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative block rounded-2xl overflow-hidden shadow-deck-3d border border-white/20 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        <Image
          src={site.image}
          alt={site.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 33vw, 200px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {/* Browser dots */}
        <div className="absolute top-3 left-3 flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400/90" />
          <div className="w-2 h-2 rounded-full bg-yellow-400/90" />
          <div className="w-2 h-2 rounded-full bg-green-400/90" />
        </div>
        {/* Hover CTA */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-white text-dark text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
            Voir le site →
          </span>
        </div>
      </div>
      {/* Info */}
      <div className="bg-white px-4 py-3">
        <p className="text-sm font-semibold text-dark leading-tight">{site.name}</p>
        <p className="text-xs text-deck-gray-500 mt-0.5">{site.type}</p>
      </div>
    </motion.a>
  );
}

/* ---------- Stat ---------- */
function Stat({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <div className="text-2xl md:text-3xl font-heading font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
        {value}
      </div>
      <div className="text-xs text-deck-gray-600 mt-1">{label}</div>
    </motion.div>
  );
}

function validatePhone(val: string) {
  const clean = val.replace(/\s/g, "");
  return /^(\+33|0033|0)[1-9][0-9]{8}$/.test(clean);
}

export default function Hero() {
  const [submitted, setSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [phone, setPhone] = useState("");
  const [restaurant, setRestaurant] = useState("");
  const [errors, setErrors] = useState<{ phone?: string; restaurant?: string }>({});
  const [honeypot, setHoneypot] = useState("");

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallax1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const parallax2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const parallax3 = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-deck-hero pt-36 pb-16 lg:pt-44 lg:pb-24 grain-overlay">
      {/* Confetti on form submit */}
      <Confetti active={showConfetti} />

      {/* Floating particles */}
      <FloatingParticles count={15} className="z-[1]" />

      {/* Parallax background blurs */}
      <motion.div
        style={{ y: parallax1, scale: parallax3 }}
        className="deck-blur-circle w-[700px] h-[700px] bg-gradient-to-br from-primary/10 to-gold/12 top-[-200px] right-[-150px]"
      />
      <motion.div
        style={{ y: parallax2 }}
        className="deck-blur-circle w-[400px] h-[400px] bg-gradient-to-tr from-gold/18 to-primary/6 bottom-[-120px] left-[-100px]"
      />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* ── LEFT: Content ── */}
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">

            {/* Badge */}
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-green/10 border border-accent-green/20 text-accent-green text-xs font-semibold">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green" />
                </span>
                350+ restaurants nous font confiance
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              className="text-[46px] md:text-[58px] lg:text-[68px] font-heading font-bold text-dark leading-[1.02] tracking-[-0.03em]"
            >
              {HERO.title}
              <br />
              <span className="bg-gradient-to-r from-primary via-primary-dark to-primary bg-clip-text text-transparent">
                {HERO.titleHighlight}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={fadeUp} className="mt-5 text-lg text-deck-gray-600 leading-relaxed max-w-[520px]">
              {HERO.subtitle}
            </motion.p>

            {/* CTA row */}
            <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <MagneticButton strength={0.35} radius={120}>
                <Button
                  size="lg"
                  className="text-base px-8 shadow-deck-glow"
                  onClick={() => {
                    document.getElementById("hero-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                >
                  Obtenir mon devis gratuit
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Button>
              </MagneticButton>
              <button
                onClick={() => document.getElementById("tarifs")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 text-base font-medium text-deck-gray-700 hover:text-primary transition-colors"
              >
                Voir les tarifs
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                </svg>
              </button>
            </motion.div>

            {/* Reassurance */}
            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {HERO.reassurance.map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-accent-green shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-deck-gray-600">{item}</span>
                </div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="mt-10 pt-8 border-t border-deck-gray-200/60">
              <div className="grid grid-cols-3 gap-4">
                {HERO.stats.map((s, i) => (
                  <Stat key={s.label} value={s.value} label={s.label} delay={0.8 + i * 0.15} />
                ))}
              </div>
            </motion.div>

            {/* Portfolio preview */}
            <motion.div variants={fadeUp} className="mt-10">
              <p className="text-xs font-semibold text-deck-gray-500 uppercase tracking-widest mb-4">
                Exemples de sites créés par RestoBoost
              </p>
              <div className="grid grid-cols-3 gap-3">
                {HERO.portfolioSites.map((site, i) => (
                  <PortfolioCard key={site.name} site={site} index={i} />
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Form ── */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="lg:sticky lg:top-28"
          >
            <div
              id="hero-form"
              className="relative bg-white rounded-3xl shadow-deck-3d border border-deck-gray-200/80 p-8 overflow-hidden"
            >
              {/* Top gradient line */}
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-primary via-gold to-primary-dark rounded-t-3xl" />

              {/* Decorative blur */}
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

              {!submitted ? (
                <>
                  <div className="mb-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
                      Devis gratuit & sans engagement
                    </span>
                    <h2 className="text-2xl font-heading font-bold text-dark leading-tight">
                      Créez votre site<br />dès maintenant
                    </h2>
                    <p className="text-deck-gray-600 text-sm mt-2">
                      Remplissez ce formulaire, on vous recontacte sous 24h.
                    </p>
                  </div>

                  <form
                    className="space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (honeypot) return;
                      const newErrors: { phone?: string; restaurant?: string } = {};
                      if (!restaurant.trim()) newErrors.restaurant = "Indiquez le nom de votre restaurant";
                      if (!phone.trim()) newErrors.phone = "Votre numéro est requis";
                      else if (!validatePhone(phone)) newErrors.phone = "Numéro invalide (ex: 06 12 34 56 78)";
                      if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
                      setErrors({});
                      setSubmitted(true);
                      setShowConfetti(true);
                      setTimeout(() => setShowConfetti(false), 3000);
                    }}
                  >
                    {/* Honeypot anti-spam */}
                    <div className="absolute opacity-0 -z-10 h-0 overflow-hidden" aria-hidden="true">
                      <input
                        type="text"
                        name="website_url"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>
                    <div>
                      <FormField
                        label="Nom du restaurant"
                        name="restaurant"
                        placeholder="Ex : Le Petit Bistrot"
                        value={restaurant}
                        onChange={(e) => { setRestaurant(e.target.value); setErrors(prev => ({ ...prev, restaurant: undefined })); }}
                      />
                      {errors.restaurant && (
                        <p className="mt-1 text-xs text-accent-red flex items-center gap-1">
                          <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                          {errors.restaurant}
                        </p>
                      )}
                    </div>
                    <div>
                      <FormField
                        label="Votre numéro de téléphone"
                        name="phone"
                        type="tel"
                        placeholder="06 12 34 56 78"
                        value={phone}
                        onChange={(e) => { setPhone(e.target.value); setErrors(prev => ({ ...prev, phone: undefined })); }}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-accent-red flex items-center gap-1">
                          <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <Button type="submit" size="lg" className="w-full text-base mt-2">
                      Recevoir mon devis gratuit
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Button>
                  </form>

                  {/* Trust signals */}
                  <div className="mt-5 pt-5 border-t border-deck-gray-100 flex items-center justify-between text-xs text-deck-gray-400">
                    <span>🔒 Données sécurisées</span>
                    <span>Pas de spam, jamais</span>
                    <span>Réponse sous 24h</span>
                  </div>

                  {/* Or call */}
                  <div className="mt-4 text-center">
                    <p className="text-xs text-deck-gray-400 mb-2">— ou réservez un appel de 15 min avec un expert —</p>
                    <a
                      href="tel:+33123456789"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                      01 23 45 67 89
                    </a>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-accent-green/15 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-dark mb-2">Demande reçue !</h3>
                  <p className="text-deck-gray-600 text-sm">
                    Notre équipe vous contacte dans les <strong>24h</strong> pour discuter de votre projet.
                  </p>
                </motion.div>
              )}
            </div>

            {/* Social proof under form */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-4 flex items-center justify-center gap-3 text-sm text-deck-gray-500"
            >
              <div className="flex -space-x-2">
                {["bg-amber-400", "bg-emerald-500", "bg-blue-500", "bg-rose-500"].map((c, i) => (
                  <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-[10px] font-bold`}>
                    {["M", "J", "S", "A"][i]}
                  </div>
                ))}
              </div>
              <span><strong className="text-dark">27 restaurants</strong> ont rejoint RestoBoost ce mois-ci</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
