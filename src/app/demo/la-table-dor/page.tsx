"use client";

import { useState, useEffect, FormEvent } from "react";

/* ───────────────────────────── data ───────────────────────────── */

const MENU = {
  entrées: [
    { name: "Tartare de Saint-Jacques", desc: "Agrumes, caviar d'Aquitaine, huile de noisette torréfiée", price: "24€" },
    { name: "Velouté de Topinambour", desc: "Truffe noire du Périgord, crème de parmesan 36 mois", price: "21€" },
    { name: "Foie Gras Mi-Cuit", desc: "Chutney de figues, pain brioché maison, fleur de sel", price: "18€" },
  ],
  plats: [
    { name: "Filet de Bœuf Rossini", desc: "Escalope de foie gras poêlée, jus truffé, pommes grenaille", price: "42€" },
    { name: "Bar de Ligne Rôti", desc: "Beurre blanc au yuzu, légumes croquants de saison", price: "38€" },
    { name: "Suprême de Volaille Fermière", desc: "Morilles, vin jaune du Jura, purée de céleri", price: "32€" },
  ],
  desserts: [
    { name: "Soufflé au Grand Marnier", desc: "Crème anglaise à la vanille de Madagascar", price: "18€" },
    { name: "Sphère Chocolat Valrhona", desc: "Cœur coulant praliné, glace caramel beurre salé", price: "16€" },
    { name: "Tarte Tatin Revisitée", desc: "Pommes caramélisées, crème fraîche d'Isigny, sablé breton", price: "14€" },
  ],
};

const TESTIMONIALS = [
  { name: "Marie-Claire D.", quote: "Une expérience gastronomique inoubliable. Chaque plat est une œuvre d'art, le service est irréprochable. Nous avons déjà réservé pour notre prochain anniversaire." },
  { name: "Jean-Philippe R.", quote: "Le Chef Lefèvre maîtrise parfaitement l'art de sublimer les produits de saison. Le filet de bœuf Rossini est tout simplement divin. Une adresse incontournable à Lyon." },
  { name: "Sophie & Laurent M.", quote: "Cadre intimiste et raffiné, cuisine d'une finesse remarquable. Le menu dégustation avec accord mets-vins nous a transportés. Merci pour ce moment d'exception." },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80", alt: "Plat gastronomique" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80", alt: "Pizza artisanale" },
  { src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80", alt: "Dessert raffiné" },
  { src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80", alt: "Entrée du chef" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80", alt: "Salle du restaurant" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80", alt: "Ambiance tamisée" },
];

const NAV_LINKS = [
  { label: "Le Menu", href: "#menu" },
  { label: "Notre Histoire", href: "#histoire" },
  { label: "Galerie", href: "#galerie" },
  { label: "Réservation", href: "#reservation" },
  { label: "Contact", href: "#contact" },
];

/* ───────────────────────────── helpers ─────────────────────────── */

const gold = "#D4A574";
const goldHover = "#C9A96E";
const cream = "#F5EDE4";
const dark = "#1a1a1a";
const darker = "#0d0d0d";

/* ───────────────────────────── component ──────────────────────── */

export default function LaTableDorPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
  };

  /* ── category label helper ── */
  const categoryLabel = (key: string) => {
    const map: Record<string, string> = { entrées: "Entrées", plats: "Plats Principaux", desserts: "Desserts" };
    return map[key] ?? key;
  };

  return (
    <>
      {/* ── fonts + global overrides ── */}
      <style dangerouslySetInnerHTML={{ __html: `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Lato:wght@300;400;700&display=swap');.tdo-heading{font-family:'Cormorant Garamond',serif}.tdo-body{font-family:'Lato',sans-serif}html{scroll-behavior:smooth}.tdo-page *,.tdo-page *::before,.tdo-page *::after{box-sizing:border-box}.tdo-page img{display:block;max-width:100%}.tdo-gold-line{height:1px;background:linear-gradient(90deg,transparent 0%,${gold} 50%,transparent 100%)}@keyframes tdo-fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}.tdo-fade-up{animation:tdo-fadeUp .8s ease forwards}.tdo-menu-item{transition:background .3s}.tdo-menu-item:hover{background:rgba(212,165,116,.06)}.tdo-gallery-img{transition:transform .6s cubic-bezier(.25,.46,.45,.94),filter .6s}.tdo-gallery-img:hover{transform:scale(1.05);filter:brightness(1.15)}.tdo-btn{transition:all .3s ease}.tdo-btn:hover{filter:brightness(1.15);transform:translateY(-1px);box-shadow:0 6px 24px rgba(212,165,116,.25)}.tdo-input{transition:border-color .3s}.tdo-input:focus{border-color:${gold};outline:none}.tdo-nav-link{position:relative}.tdo-nav-link::after{content:'';position:absolute;bottom:-2px;left:50%;width:0;height:1px;background:${gold};transition:all .3s;transform:translateX(-50%)}.tdo-nav-link:hover::after{width:100%}` }} />

      <div className="tdo-page tdo-body" style={{ background: darker, color: cream, minHeight: "100vh" }}>

        {/* ═══════════════════════ NAVBAR ═══════════════════════ */}
        <nav
          style={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
            background: scrolled ? "rgba(13,13,13,.95)" : "transparent",
            backdropFilter: scrolled ? "blur(12px)" : "none",
            borderBottom: scrolled ? `1px solid rgba(212,165,116,.15)` : "1px solid transparent",
            transition: "all .4s ease",
          }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: scrolled ? 64 : 80, transition: "height .4s" }}>
            <a href="#" className="tdo-heading" style={{ fontSize: 26, fontWeight: 600, color: gold, textDecoration: "none", letterSpacing: 1 }}>
              La Table d&apos;Or
            </a>

            {/* desktop links */}
            <div className="hidden md:flex" style={{ gap: 32, alignItems: "center" }}>
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="tdo-nav-link" style={{ color: cream, textDecoration: "none", fontSize: 14, letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 300 }}>
                  {l.label}
                </a>
              ))}
            </div>

            {/* mobile burger */}
            <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu" style={{ background: "none", border: "none", color: gold, fontSize: 28, cursor: "pointer" }}>
              {mobileOpen ? "\u2715" : "\u2630"}
            </button>
          </div>

          {/* mobile dropdown */}
          {mobileOpen && (
            <div className="md:hidden" style={{ background: "rgba(13,13,13,.98)", borderTop: `1px solid rgba(212,165,116,.15)`, padding: "16px 24px" }}>
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} style={{ display: "block", padding: "12px 0", color: cream, textDecoration: "none", fontSize: 15, letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 300, borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* ═══════════════════════ HERO ═══════════════════════ */}
        <section style={{ position: "relative", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80"
            alt="Restaurant ambiance"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,.55) 0%, rgba(0,0,0,.7) 100%)" }} />
          <div style={{ position: "relative", textAlign: "center", padding: "0 24px", maxWidth: 800 }}>
            <div style={{ width: 60, height: 1, background: gold, margin: "0 auto 24px" }} />
            <p className="tdo-body" style={{ fontSize: 14, letterSpacing: 4, textTransform: "uppercase", color: gold, marginBottom: 20, fontWeight: 300 }}>
              Restaurant Gastronomique &mdash; Lyon
            </p>
            <h1 className="tdo-heading" style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 400, lineHeight: 1.15, marginBottom: 24, color: cream }}>
              Une expérience culinaire d&apos;exception
            </h1>
            <p className="tdo-body" style={{ fontSize: "clamp(16px, 2vw, 20px)", fontWeight: 300, lineHeight: 1.7, color: "rgba(245,237,228,.75)", marginBottom: 40, maxWidth: 560, margin: "0 auto 40px" }}>
              Cuisine française de saison, produits d&apos;exception et savoir-faire artisanal au cœur du Vieux Lyon.
            </p>
            <a
              href="#reservation"
              className="tdo-btn"
              style={{
                display: "inline-block", padding: "16px 48px", background: gold, color: darker,
                textDecoration: "none", fontSize: 13, letterSpacing: 3, textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              Réserver une table
            </a>
          </div>
          {/* scroll indicator */}
          <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: .5 }}>
            <span style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>Découvrir</span>
            <span style={{ fontSize: 20 }}>&#8595;</span>
          </div>
        </section>

        {/* ═══════════════════════ LE MENU ═══════════════════════ */}
        <section id="menu" style={{ padding: "100px 24px", maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: gold, marginBottom: 12, fontWeight: 300 }}>Nos Créations</p>
            <h2 className="tdo-heading" style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 400, marginBottom: 16 }}>Le Menu</h2>
            <div className="tdo-gold-line" style={{ maxWidth: 120, margin: "0 auto" }} />
          </div>

          {Object.entries(MENU).map(([cat, items]) => (
            <div key={cat} style={{ marginBottom: 56 }}>
              <h3 className="tdo-heading" style={{ fontSize: 28, fontWeight: 500, color: gold, textAlign: "center", marginBottom: 28, fontStyle: "italic" }}>
                — {categoryLabel(cat)} —
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {items.map((item) => (
                  <div key={item.name} className="tdo-menu-item" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "18px 16px", borderBottom: "1px solid rgba(212,165,116,.12)", gap: 16, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 200 }}>
                      <span className="tdo-heading" style={{ fontSize: 20, fontWeight: 500, display: "block", marginBottom: 4 }}>{item.name}</span>
                      <span style={{ fontSize: 14, color: "rgba(245,237,228,.5)", fontWeight: 300, lineHeight: 1.5 }}>{item.desc}</span>
                    </div>
                    <span className="tdo-heading" style={{ fontSize: 20, fontWeight: 600, color: gold, whiteSpace: "nowrap" }}>{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <p style={{ textAlign: "center", fontSize: 13, color: "rgba(245,237,228,.4)", fontStyle: "italic", marginTop: 16 }}>
            Menu susceptible de changer selon la disponibilité des produits de saison
          </p>
        </section>

        <div className="tdo-gold-line" style={{ maxWidth: 300, margin: "0 auto" }} />

        {/* ═══════════════════════ NOTRE HISTOIRE ═══════════════════════ */}
        <section id="histoire" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48, alignItems: "center" }} className="md:!grid-cols-2">
            <style>{`@media(min-width:768px){#histoire .md\\:!grid-cols-2{grid-template-columns:1fr 1fr !important;}}`}</style>
            <div>
              <p style={{ fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: gold, marginBottom: 12, fontWeight: 300 }}>Notre Histoire</p>
              <h2 className="tdo-heading" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 400, marginBottom: 24, lineHeight: 1.2 }}>
                L&apos;art de la cuisine française, réinventé
              </h2>
              <div className="tdo-gold-line" style={{ maxWidth: 80, marginBottom: 28 }} />
              <p style={{ fontSize: 16, lineHeight: 1.85, color: "rgba(245,237,228,.7)", fontWeight: 300, marginBottom: 20 }}>
                Depuis plus de 20 ans, le <strong style={{ color: cream, fontWeight: 400 }}>Chef Antoine Lefèvre</strong> perpétue la tradition gastronomique française tout en y apportant sa touche contemporaine. Formé dans les plus grandes maisons étoilées, il a perfectionné son art auprès de chefs reconnus par le Guide Michelin.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: "rgba(245,237,228,.7)", fontWeight: 300, marginBottom: 20 }}>
                Sa philosophie : sublimer les produits du terroir lyonnais et les trésors de nos producteurs locaux grâce à des techniques précises et une créativité sans cesse renouvelée. Chaque assiette raconte une histoire, celle d&apos;un territoire et d&apos;un savoir-faire d&apos;exception.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: "rgba(245,237,228,.7)", fontWeight: 300 }}>
                La Table d&apos;Or, nichée au cœur de Lyon, vous invite à vivre un moment hors du temps dans un cadre intimiste et chaleureux.
              </p>
            </div>
            <div style={{ position: "relative" }}>
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
                alt="Chef Antoine Lefèvre en cuisine"
                style={{ width: "100%", height: "auto", aspectRatio: "4/5", objectFit: "cover" }}
              />
              <div style={{ position: "absolute", inset: 0, border: `1px solid rgba(212,165,116,.25)`, pointerEvents: "none", margin: -12 }} />
            </div>
          </div>
        </section>

        <div className="tdo-gold-line" style={{ maxWidth: 300, margin: "0 auto" }} />

        {/* ═══════════════════════ GALERIE ═══════════════════════ */}
        <section id="galerie" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: gold, marginBottom: 12, fontWeight: 300 }}>Nos Inspirations</p>
            <h2 className="tdo-heading" style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 400, marginBottom: 16 }}>Galerie</h2>
            <div className="tdo-gold-line" style={{ maxWidth: 120, margin: "0 auto" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {GALLERY.map((img, i) => (
              <div key={i} style={{ overflow: "hidden", aspectRatio: i === 4 ? "16/10" : "1/1", gridColumn: i === 4 ? "span 1" : undefined }}>
                <img src={img.src} alt={img.alt} className="tdo-gallery-img" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </section>

        <div className="tdo-gold-line" style={{ maxWidth: 300, margin: "0 auto" }} />

        {/* ═══════════════════════ RESERVATION ═══════════════════════ */}
        <section id="reservation" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: gold, marginBottom: 12, fontWeight: 300 }}>Votre Table</p>
            <h2 className="tdo-heading" style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 400, marginBottom: 16 }}>Réservation</h2>
            <div className="tdo-gold-line" style={{ maxWidth: 120, margin: "0 auto" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48 }} className="md:!grid-cols-resa">
            <style>{`@media(min-width:768px){.md\\:!grid-cols-resa{grid-template-columns:1.4fr 1fr !important;}}`}</style>

            {/* form */}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,237,228,.5)", marginBottom: 8 }}>Nom</label>
                  <input required className="tdo-input" style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(212,165,116,.2)", color: cream, fontSize: 15 }} placeholder="Votre nom" />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,237,228,.5)", marginBottom: 8 }}>Téléphone</label>
                  <input required className="tdo-input" type="tel" style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(212,165,116,.2)", color: cream, fontSize: 15 }} placeholder="06 12 34 56 78" />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,237,228,.5)", marginBottom: 8 }}>Date</label>
                  <input required className="tdo-input" type="date" style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(212,165,116,.2)", color: cream, fontSize: 15, colorScheme: "dark" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,237,228,.5)", marginBottom: 8 }}>Heure</label>
                  <select required className="tdo-input" style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(212,165,116,.2)", color: cream, fontSize: 15, appearance: "none" }}>
                    <option value="">Choisir</option>
                    {["12:00","12:15","12:30","12:45","13:00","13:15","13:30","19:00","19:15","19:30","19:45","20:00","20:15","20:30","20:45","21:00","21:15","21:30"].map(h => (
                      <option key={h} value={h} style={{ background: dark, color: cream }}>{h}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,237,228,.5)", marginBottom: 8 }}>Nombre de convives</label>
                <select required className="tdo-input" style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(212,165,116,.2)", color: cream, fontSize: 15, appearance: "none" }}>
                  <option value="">Choisir</option>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
                    <option key={n} value={n} style={{ background: dark, color: cream }}>{n} {n === 1 ? "personne" : "personnes"}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,237,228,.5)", marginBottom: 8 }}>Message <span style={{ opacity: .4 }}>(optionnel)</span></label>
                <textarea className="tdo-input" rows={4} style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(212,165,116,.2)", color: cream, fontSize: 15, resize: "vertical" }} placeholder="Allergies, occasion spéciale, demandes particulières..." />
              </div>

              <button type="submit" className="tdo-btn" style={{ padding: "16px 40px", background: gold, color: darker, border: "none", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, cursor: "pointer", marginTop: 4 }}>
                {formSent ? "✓  Demande envoyée !" : "Réserver ma table"}
              </button>
            </form>

            {/* opening hours sidebar */}
            <div style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(212,165,116,.12)", padding: "40px 32px" }}>
              <h3 className="tdo-heading" style={{ fontSize: 24, fontWeight: 500, color: gold, marginBottom: 28 }}>Horaires d&apos;ouverture</h3>
              {[
                { day: "Lundi", hours: "Fermé" },
                { day: "Mardi — Vendredi", hours: "12h00 — 14h00 / 19h00 — 22h00" },
                { day: "Samedi", hours: "19h00 — 22h30" },
                { day: "Dimanche", hours: "12h00 — 14h30" },
              ].map((row) => (
                <div key={row.day} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.06)", fontSize: 14, fontWeight: 300, gap: 12, flexWrap: "wrap" }}>
                  <span style={{ color: cream }}>{row.day}</span>
                  <span style={{ color: row.hours === "Fermé" ? "rgba(245,237,228,.35)" : "rgba(245,237,228,.6)" }}>{row.hours}</span>
                </div>
              ))}
              <div style={{ marginTop: 32 }}>
                <p style={{ fontSize: 13, color: "rgba(245,237,228,.4)", lineHeight: 1.7 }}>
                  Pour les groupes de plus de 8 personnes, merci de nous contacter directement par téléphone.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="tdo-gold-line" style={{ maxWidth: 300, margin: "0 auto" }} />

        {/* ═══════════════════════ AVIS CLIENTS ═══════════════════════ */}
        <section style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: gold, marginBottom: 12, fontWeight: 300 }}>Ce que disent nos hôtes</p>
            <h2 className="tdo-heading" style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 400, marginBottom: 16 }}>Avis Clients</h2>
            <div className="tdo-gold-line" style={{ maxWidth: 120, margin: "0 auto" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(212,165,116,.1)", padding: "36px 28px", display: "flex", flexDirection: "column", gap: 16 }}>
                {/* stars */}
                <div style={{ color: gold, fontSize: 18, letterSpacing: 4 }}>★★★★★</div>
                <p className="tdo-heading" style={{ fontSize: 17, lineHeight: 1.75, fontStyle: "italic", fontWeight: 400, color: "rgba(245,237,228,.75)", flex: 1 }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${gold}, ${goldHover})`, display: "flex", alignItems: "center", justifyContent: "center", color: darker, fontWeight: 700, fontSize: 16 }}>
                    {t.name.charAt(0)}
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 400, letterSpacing: 1 }}>{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════ FOOTER / CONTACT ═══════════════════════ */}
        <footer id="contact" style={{ borderTop: `1px solid rgba(212,165,116,.15)`, background: darker }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 40px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 48 }}>
            {/* brand */}
            <div>
              <h3 className="tdo-heading" style={{ fontSize: 28, fontWeight: 600, color: gold, marginBottom: 16 }}>La Table d&apos;Or</h3>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: "rgba(245,237,228,.5)", fontWeight: 300 }}>
                Restaurant gastronomique au cœur de Lyon. Une cuisine de saison sublimée par le Chef Antoine Lefèvre.
              </p>
            </div>

            {/* contact */}
            <div>
              <h4 className="tdo-heading" style={{ fontSize: 18, fontWeight: 500, color: cream, marginBottom: 16 }}>Contact</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 14, color: "rgba(245,237,228,.6)", fontWeight: 300 }}>
                <span>42 Rue de la République</span>
                <span>69002 Lyon, France</span>
                <a href="tel:0478123456" style={{ color: gold, textDecoration: "none" }}>04 78 12 34 56</a>
                <a href="mailto:contact@latabledorcom" style={{ color: gold, textDecoration: "none" }}>contact@latabledorcom</a>
              </div>
            </div>

            {/* hours */}
            <div>
              <h4 className="tdo-heading" style={{ fontSize: 18, fontWeight: 500, color: cream, marginBottom: 16 }}>Horaires</h4>
              <div style={{ fontSize: 14, color: "rgba(245,237,228,.6)", fontWeight: 300, lineHeight: 2 }}>
                <p>Mar — Ven : 12h — 14h / 19h — 22h</p>
                <p>Samedi : 19h — 22h30</p>
                <p>Dimanche : 12h — 14h30</p>
                <p style={{ color: "rgba(245,237,228,.35)" }}>Lundi : Fermé</p>
              </div>
            </div>

            {/* social */}
            <div>
              <h4 className="tdo-heading" style={{ fontSize: 18, fontWeight: 500, color: cream, marginBottom: 16 }}>Suivez-nous</h4>
              <div style={{ display: "flex", gap: 16 }}>
                {[
                  { label: "Instagram", icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill={gold} stroke="none"/></svg>
                  )},
                  { label: "Facebook", icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  )},
                  { label: "TripAdvisor", icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="6.5" cy="13.5" r="3"/><circle cx="17.5" cy="13.5" r="3"/><path d="M3 13.5a9 9 0 0 1 18 0"/><circle cx="6.5" cy="13.5" r="1" fill={gold} stroke="none"/><circle cx="17.5" cy="13.5" r="1" fill={gold} stroke="none"/><path d="M12 4v3"/></svg>
                  )},
                ].map((s) => (
                  <a key={s.label} href="#" aria-label={s.label} style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid rgba(212,165,116,.25)`, transition: "all .3s" }}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* bottom bar */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,.06)", padding: "20px 24px", textAlign: "center" }}>
            <p style={{ fontSize: 12, color: "rgba(245,237,228,.3)", fontWeight: 300 }}>
              &copy; {new Date().getFullYear()} La Table d&apos;Or &mdash; Tous droits réservés &mdash; Site vitrine propulsé par <span style={{ color: gold }}>RestoBoost</span>
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
