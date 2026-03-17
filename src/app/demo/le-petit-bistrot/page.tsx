"use client";

import { useState } from "react";

/* ───────────────────────────── data ───────────────────────────── */

const menuArdoise = [
  { name: "Velouté de butternut aux noisettes torréfiées", price: "10" },
  { name: "Soupe à l\u2019oignon gratinée", price: "12" },
  { name: "Œuf cocotte aux cèpes et crème de truffe", price: "14" },
];

const menuClassiques = [
  { name: "Steak-frites sauce béarnaise", desc: "Bavette d\u2019Aubrac, frites maison", price: "22" },
  { name: "Blanquette de veau à l\u2019ancienne", desc: "Riz basmati, légumes de saison", price: "24" },
  { name: "Confit de canard, pommes sarladaises", desc: "Salade de roquette au vinaigre de noix", price: "23" },
  { name: "Filet de bar rôti, beurre blanc", desc: "Purée de céleri, légumes croquants", price: "26" },
];

const menuDesserts = [
  { name: "Crème brûlée à la vanille de Madagascar", price: "9" },
  { name: "Tarte tatin, crème fraîche d\u2019Isigny", price: "11" },
  { name: "Mousse au chocolat grand cru", price: "10" },
];

const vins = {
  Rouges: [
    { name: "Côtes du Rhône, Domaine de la Janasse", region: "Vallée du Rhône", glass: "7", bottle: "32" },
    { name: "Saint-Émilion, Château Bernateau", region: "Bordeaux", glass: "9", bottle: "42" },
    { name: "Bourgogne Pinot Noir, Louis Latour", region: "Bourgogne", glass: "8", bottle: "38" },
  ],
  Blancs: [
    { name: "Chablis, Domaine William Fèvre", region: "Bourgogne", glass: "9", bottle: "44" },
    { name: "Sancerre, Domaine Vacheron", region: "Loire", glass: "8", bottle: "40" },
  ],
  Champagnes: [
    { name: "Laurent-Perrier, La Cuvée", region: "Champagne", glass: "14", bottle: "65" },
    { name: "Ruinart, Blanc de Blancs", region: "Champagne", glass: "18", bottle: "85" },
  ],
};

const reviews = [
  {
    name: "Marie-Claire D.",
    date: "Il y a 2 semaines",
    stars: 5,
    text: "Un vrai bijou de quartier ! La blanquette de veau est une merveille, et le service est aux petits soins. On se sent comme à la maison. Nous reviendrons sans hésiter.",
  },
  {
    name: "Thomas L.",
    date: "Il y a 1 mois",
    stars: 5,
    text: "Cadre chaleureux, carte bien pensée et produits frais. Le confit de canard est exceptionnel. Belle carte des vins avec des prix raisonnables. Une très belle adresse.",
  },
  {
    name: "Sophie & Julien R.",
    date: "Il y a 3 semaines",
    stars: 4,
    text: "Dîner en amoureux parfait. L\u2019ambiance est intime sans être guindée. Les desserts sont faits maison et ça se sent. Seul petit bémol : pensez à réserver, c\u2019est souvent complet !",
  },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600&q=80", alt: "Intérieur du bistrot" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", alt: "Plat gastronomique" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", alt: "Cuisine française" },
  { src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80", alt: "Table dressée" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80", alt: "Ambiance du restaurant" },
  { src: "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=600&q=80", alt: "Terrasse parisienne" },
];

/* ────────────────────────── helpers ────────────────────────── */

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-5 h-5 ${i < count ? "text-yellow-500" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

/* ────────────────────────── page ────────────────────────────── */

export default function LePetitBistrotPage() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      {/* Google Fonts */}
      <style dangerouslySetInnerHTML={{ __html: `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');` }} />

      <div style={{ fontFamily: "'Source Sans 3', sans-serif", color: "#2C2C2C", background: "#FDF8F0" }}>

        {/* ─── NAVBAR ─── */}
        <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 sm:h-20">
            <a href="#" className="flex items-center gap-2">
              <span className="text-2xl" style={{ color: "#2D5A3D" }}>✦</span>
              <span className="text-xl sm:text-2xl font-semibold tracking-tight" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D" }}>
                Le Petit Bistrot
              </span>
            </a>
            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: "#2C2C2C" }}>
              <a href="#carte" className="hover:opacity-70 transition">La Carte</a>
              <a href="#vins" className="hover:opacity-70 transition">Nos Vins</a>
              <a href="#reservation" className="hover:opacity-70 transition">Réserver</a>
              <a href="#contact" className="hover:opacity-70 transition">Contact</a>
            </div>
            {/* Mobile toggle */}
            <button className="md:hidden p-2" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {mobileMenu ? <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
          {/* Mobile menu */}
          {mobileMenu && (
            <div className="md:hidden border-t bg-white px-6 py-4 flex flex-col gap-4 text-sm font-medium">
              <a href="#carte" onClick={() => setMobileMenu(false)}>La Carte</a>
              <a href="#vins" onClick={() => setMobileMenu(false)}>Nos Vins</a>
              <a href="#reservation" onClick={() => setMobileMenu(false)}>Réserver</a>
              <a href="#contact" onClick={() => setMobileMenu(false)}>Contact</a>
            </div>
          )}
        </nav>

        {/* ─── HERO ─── */}
        <section className="relative h-[75vh] sm:h-[85vh] flex items-center justify-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=80"
            alt="Intérieur chaleureux du Petit Bistrot"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
          <div className="relative z-10 text-center text-white px-4 max-w-3xl">
            <p className="text-sm sm:text-base uppercase tracking-[0.25em] mb-4 opacity-90" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Bistrot parisien depuis 2011
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Le goût de la tradition parisienne
            </h1>
            <p className="text-base sm:text-lg md:text-xl opacity-90 mb-8 max-w-xl mx-auto leading-relaxed">
              Une cuisine authentique, généreuse et de saison, préparée avec les plus beaux produits du marché.
            </p>
            <a
              href="#carte"
              className="inline-block px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 hover:scale-105"
              style={{ background: "#2D5A3D", color: "#fff" }}
            >
              Découvrir la carte
            </a>
          </div>
        </section>

        {/* ─── INTRO STRIP ─── */}
        <div className="py-10 sm:py-14 text-center px-4" style={{ background: "#2D5A3D", color: "#FDF8F0" }}>
          <p className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed italic" style={{ fontFamily: "'Playfair Display', serif" }}>
            &laquo;&nbsp;Ici, on cuisine comme à la maison — en mieux. Chaque plat raconte une histoire, celle de nos producteurs, de nos saisons et de notre amour pour la bonne table.&nbsp;&raquo;
          </p>
          <p className="mt-4 text-sm opacity-80">— Chef Antoine Mercier</p>
        </div>

        {/* ─── LA CARTE ─── */}
        <section id="carte" className="py-16 sm:py-24 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.2em] mb-2" style={{ color: "#C4704E" }}>Notre carte</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D" }}>
                La Carte
              </h2>
              <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: "#C4704E" }} />
            </div>

            {/* Ardoise du jour */}
            <div className="mb-14">
              <h3 className="text-xl sm:text-2xl font-semibold mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D" }}>
                <span className="text-lg" style={{ color: "#C4704E" }}>◆</span>
                Ardoise du jour
              </h3>
              <div className="space-y-4">
                {menuArdoise.map((item) => (
                  <div key={item.name} className="flex justify-between items-baseline gap-4 border-b border-dashed pb-3" style={{ borderColor: "#e2d9cc" }}>
                    <span className="text-base sm:text-lg">{item.name}</span>
                    <span className="font-semibold whitespace-nowrap" style={{ color: "#C4704E" }}>{item.price}&nbsp;€</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Classiques */}
            <div className="mb-14">
              <h3 className="text-xl sm:text-2xl font-semibold mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D" }}>
                <span className="text-lg" style={{ color: "#C4704E" }}>◆</span>
                Classiques de la Maison
              </h3>
              <div className="space-y-5">
                {menuClassiques.map((item) => (
                  <div key={item.name} className="border-b border-dashed pb-4" style={{ borderColor: "#e2d9cc" }}>
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="text-base sm:text-lg font-medium">{item.name}</span>
                      <span className="font-semibold whitespace-nowrap" style={{ color: "#C4704E" }}>{item.price}&nbsp;€</span>
                    </div>
                    <p className="text-sm mt-1 opacity-60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Desserts */}
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-6 flex items-center gap-3" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D" }}>
                <span className="text-lg" style={{ color: "#C4704E" }}>◆</span>
                Desserts
              </h3>
              <div className="space-y-4">
                {menuDesserts.map((item) => (
                  <div key={item.name} className="flex justify-between items-baseline gap-4 border-b border-dashed pb-3" style={{ borderColor: "#e2d9cc" }}>
                    <span className="text-base sm:text-lg">{item.name}</span>
                    <span className="font-semibold whitespace-nowrap" style={{ color: "#C4704E" }}>{item.price}&nbsp;€</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-center text-sm mt-10 opacity-50">Tous nos plats sont faits maison. Prix nets, service compris.</p>
          </div>
        </section>

        {/* ─── NOS VINS ─── */}
        <section id="vins" className="py-16 sm:py-24 px-4" style={{ background: "#f5efe5" }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.2em] mb-2" style={{ color: "#C4704E" }}>Cave & sélection</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D" }}>
                Nos Vins
              </h2>
              <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: "#C4704E" }} />
            </div>

            <div className="grid md:grid-cols-3 gap-8 sm:gap-10">
              {Object.entries(vins).map(([category, wines]) => (
                <div key={category} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
                  <h3 className="text-xl font-semibold mb-5 pb-3 border-b" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D", borderColor: "#e2d9cc" }}>
                    {category === "Rouges" && "🍷 "}
                    {category === "Blancs" && "🥂 "}
                    {category === "Champagnes" && "🍾 "}
                    {category}
                  </h3>
                  <div className="space-y-5">
                    {wines.map((w) => (
                      <div key={w.name}>
                        <p className="font-medium text-sm sm:text-base">{w.name}</p>
                        <p className="text-xs opacity-50 mt-0.5">{w.region}</p>
                        <p className="text-sm mt-1" style={{ color: "#C4704E" }}>
                          Verre {w.glass}&nbsp;€ · Bouteille {w.bottle}&nbsp;€
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── GALERIE ─── */}
        <section className="py-16 sm:py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.2em] mb-2" style={{ color: "#C4704E" }}>En images</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D" }}>
                Galerie
              </h2>
              <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: "#C4704E" }} />
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {galleryImages.map((img, i) => (
                <div key={i} className="break-inside-avoid rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── RESERVATION ─── */}
        <section id="reservation" className="py-16 sm:py-24 px-4" style={{ background: "#2D5A3D" }}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12" style={{ color: "#FDF8F0" }}>
              <p className="text-xs uppercase tracking-[0.2em] mb-2" style={{ color: "#C4704E" }}>Votre table vous attend</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Réservation
              </h2>
              <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: "#C4704E" }} />
              <p className="mt-6 opacity-80 text-sm sm:text-base">
                Ouvert du mardi au samedi &middot; 12h–14h30 / 19h–22h30
              </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="bg-white rounded-2xl p-6 sm:p-10 shadow-lg max-w-2xl mx-auto"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5 opacity-70">Nom</label>
                  <input
                    type="text"
                    placeholder="Votre nom"
                    className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#e2d9cc", focusRingColor: "#2D5A3D" } as React.CSSProperties}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 opacity-70">Email</label>
                  <input
                    type="email"
                    placeholder="votre@email.com"
                    className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#e2d9cc" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 opacity-70">Téléphone</label>
                  <input
                    type="tel"
                    placeholder="06 12 34 56 78"
                    className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#e2d9cc" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 opacity-70">Date</label>
                  <input
                    type="date"
                    className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition"
                    style={{ borderColor: "#e2d9cc" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 opacity-70">Heure</label>
                  <select
                    className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition bg-white"
                    style={{ borderColor: "#e2d9cc" }}
                  >
                    <option value="">Choisir une heure</option>
                    <option>12h00</option>
                    <option>12h30</option>
                    <option>13h00</option>
                    <option>13h30</option>
                    <option>19h00</option>
                    <option>19h30</option>
                    <option>20h00</option>
                    <option>20h30</option>
                    <option>21h00</option>
                    <option>21h30</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 opacity-70">Nombre de personnes</label>
                  <select
                    className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition bg-white"
                    style={{ borderColor: "#e2d9cc" }}
                  >
                    <option value="">Personnes</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n}>{n} {n === 1 ? "personne" : "personnes"}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-8 py-3.5 rounded-lg text-white font-semibold text-sm sm:text-base tracking-wide hover:opacity-90 transition"
                style={{ background: "#2D5A3D" }}
              >
                Réserver ma table
              </button>
            </form>
          </div>
        </section>

        {/* ─── AVIS ─── */}
        <section className="py-16 sm:py-24 px-4" style={{ background: "#FDF8F0" }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.2em] mb-2" style={{ color: "#C4704E" }}>Ce qu&apos;ils en disent</p>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#2D5A3D" }}>
                Avis de nos clients
              </h2>
              <div className="w-16 h-0.5 mx-auto mt-4" style={{ background: "#C4704E" }} />
              <div className="flex items-center justify-center gap-2 mt-5">
                <span className="text-sm font-medium">4,8/5 sur</span>
                <span className="font-semibold text-sm" style={{ color: "#2D5A3D" }}>Google</span>
                <span className="text-sm opacity-50">(127 avis)</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
                  <Stars count={r.stars} />
                  <p className="mt-4 text-sm sm:text-base leading-relaxed opacity-80">{r.text}</p>
                  <div className="mt-5 pt-4 border-t flex items-center gap-3" style={{ borderColor: "#f0e9dd" }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white" style={{ background: "#3A7D4E" }}>
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{r.name}</p>
                      <p className="text-xs opacity-50">{r.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FOOTER ─── */}
        <footer id="contact" className="py-14 sm:py-20 px-4" style={{ background: "#2C2C2C", color: "#FDF8F0" }}>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 sm:gap-14">
            {/* Col 1 */}
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                <span style={{ color: "#3A7D4E" }}>✦</span> Le Petit Bistrot
              </h3>
              <p className="text-sm leading-relaxed opacity-70">
                Cuisine française traditionnelle dans un cadre chaleureux au cœur du 11e arrondissement. Produits frais, plats faits maison, accueil sincère.
              </p>
            </div>

            {/* Col 2 */}
            <div>
              <h4 className="font-semibold mb-4 uppercase text-xs tracking-widest" style={{ color: "#C4704E" }}>
                Informations
              </h4>
              <ul className="space-y-2.5 text-sm opacity-80">
                <li>📍 15 Rue Oberkampf, 75011 Paris</li>
                <li>🚇 Métro Oberkampf (lignes 5, 9)</li>
                <li>📞 01 43 57 12 34</li>
                <li>📸 <a href="https://instagram.com" className="underline underline-offset-2 hover:opacity-70 transition">@lepetitbistrot</a></li>
              </ul>
              <div className="mt-5">
                <p className="text-xs uppercase tracking-wider mb-1 font-medium" style={{ color: "#C4704E" }}>Horaires</p>
                <p className="text-sm opacity-70">Mar – Sam : 12h–14h30 / 19h–22h30</p>
                <p className="text-sm opacity-50">Dim & Lun : Fermé</p>
              </div>
            </div>

            {/* Col 3 — map placeholder */}
            <div>
              <h4 className="font-semibold mb-4 uppercase text-xs tracking-widest" style={{ color: "#C4704E" }}>
                Nous trouver
              </h4>
              <div
                className="rounded-xl h-44 flex items-center justify-center text-center text-sm"
                style={{ background: "#3a3a3a", color: "#aaa" }}
              >
                <div>
                  <p className="mb-1 opacity-60">📍</p>
                  <p>15 Rue Oberkampf</p>
                  <p>75011 Paris</p>
                  <a href="https://maps.google.com" className="text-xs underline mt-2 inline-block opacity-50 hover:opacity-80 transition">
                    Voir sur Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs opacity-40">
            <p>&copy; 2026 Le Petit Bistrot. Tous droits réservés.</p>
            <p>Site créé par <span className="font-medium" style={{ color: "#3A7D4E" }}>RestoBoost</span></p>
          </div>
        </footer>
      </div>
    </>
  );
}
