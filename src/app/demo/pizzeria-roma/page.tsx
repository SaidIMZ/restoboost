"use client";

import { useState } from "react";

const pizzas = [
  {
    name: "Margherita",
    price: "10€",
    ingredients: "Tomate, mozzarella, basilic",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
  },
  {
    name: "Quattro Formaggi",
    price: "14€",
    ingredients: "Mozzarella, gorgonzola, parmesan, chèvre",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80",
  },
  {
    name: "Diavola",
    price: "13€",
    ingredients: "Tomate, mozzarella, salami piquant, piments",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80",
  },
  {
    name: "Calzone",
    price: "15€",
    ingredients: "Farci : ricotta, jambon, champignons, mozzarella",
    image:
      "https://images.unsplash.com/photo-1536964549204-cce9eab227bd?w=500&q=80",
  },
  {
    name: "Truffle",
    price: "18€",
    ingredients: "Crème de truffe, mozzarella, roquette, parmesan",
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500&q=80",
  },
  {
    name: "Regina",
    price: "13€",
    ingredients: "Tomate, mozzarella, jambon, champignons, olives",
    image:
      "https://images.unsplash.com/photo-1600028068383-ea11a7a101f3?w=500&q=80",
  },
];

const reviews = [
  {
    name: "Sophie M.",
    stars: 5,
    text: "La meilleure pizza de Marseille, sans exagérer ! La pâte est parfaite, fine et croustillante. On se croirait à Naples. J'y retourne chaque semaine.",
  },
  {
    name: "Karim B.",
    stars: 5,
    text: "Le calzone est une tuerie. Livraison en 25 min, encore chaud, bien garni. Le livreur était super sympa en plus. Je recommande à 100% !",
  },
  {
    name: "Marie-Claire D.",
    stars: 4,
    text: "Cadre chaleureux, personnel adorable et pizzas généreuses. La Quattro Formaggi est un régal. Seul petit bémol : l'attente le samedi soir, mais ça vaut le coup.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < count ? "text-yellow-400" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function PizzaIcon() {
  return (
    <svg
      className="w-8 h-8 text-[#C41E3A]"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm2.5-4c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-5-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm7-3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
    </svg>
  );
}

export default function PizzeriaRomaPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen"
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#FAFAFA",
        color: "#1A1A1A",
      }}
    >
      {/* Google Fonts */}
      <style dangerouslySetInnerHTML={{ __html: `@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');.font-heading{font-family:'Poppins',sans-serif}.font-body{font-family:'Inter',sans-serif}` }} />

      {/* ─── NAVBAR ─── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <PizzaIcon />
              <span className="font-heading text-xl font-bold text-[#1A1A1A]">
                Pizzeria Roma
              </span>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { label: "Nos Pizzas", href: "#pizzas" },
                { label: "Commander", href: "#commander" },
                { label: "Livraison", href: "#livraison" },
                { label: "Contact", href: "#footer" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm font-medium text-gray-600 hover:text-[#C41E3A] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#commander"
                className="font-body text-sm font-semibold text-white bg-[#C41E3A] hover:bg-[#a3182f] px-5 py-2.5 rounded-full transition-colors"
              >
                Commander
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-gray-100 mt-2">
              {[
                { label: "Nos Pizzas", href: "#pizzas" },
                { label: "Commander", href: "#commander" },
                { label: "Livraison", href: "#livraison" },
                { label: "Contact", href: "#footer" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 font-body text-sm text-gray-600 hover:text-[#C41E3A]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#commander"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-block mt-2 font-body text-sm font-semibold text-white bg-[#C41E3A] px-5 py-2.5 rounded-full"
              >
                Commander
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400&q=80"
            alt="Pizza napolitaine"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-44">
          <div className="max-w-2xl">
            <span className="inline-block font-body text-sm font-semibold text-[#E53E3E] bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full mb-6 border border-white/20">
              Four à bois traditionnel
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              La vraie pizza napolitaine,{" "}
              <span className="text-[#E53E3E]">à Marseille</span>
            </h1>
            <p className="font-body text-lg sm:text-xl text-gray-200 mb-10 max-w-xl leading-relaxed">
              Des recettes italiennes authentiques, un four à bois chauffé à
              450°C et des ingrédients frais sélectionnés chaque matin. Goûtez
              la différence.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#commander"
                className="font-body font-semibold text-white bg-[#C41E3A] hover:bg-[#a3182f] px-8 py-3.5 rounded-full transition-all hover:shadow-lg hover:shadow-red-500/25 text-base"
              >
                Commander en ligne
              </a>
              <a
                href="#pizzas"
                className="font-body font-semibold text-white border-2 border-white/60 hover:border-white hover:bg-white/10 px-8 py-3.5 rounded-full transition-all text-base"
              >
                Voir le menu
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── NOS PIZZAS ─── */}
      <section id="pizzas" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="font-body text-sm font-semibold text-[#C41E3A] uppercase tracking-wider">
              Notre carte
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2 text-[#1A1A1A]">
              Nos Pizzas
            </h2>
            <p className="font-body text-gray-500 mt-3 max-w-lg mx-auto">
              Chaque pizza est préparée à la commande avec des produits
              italiens importés et une pâte fermentée 48h.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {pizzas.map((pizza) => (
              <div
                key={pizza.name}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group border border-gray-100"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 right-4 bg-[#C41E3A] text-white font-heading font-bold text-sm px-3 py-1 rounded-full">
                    {pizza.price}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-xl font-bold text-[#1A1A1A]">
                    {pizza.name}
                  </h3>
                  <p className="font-body text-gray-500 text-sm mt-1.5">
                    {pizza.ingredients}
                  </p>
                  <a
                    href="#commander"
                    className="inline-block mt-4 font-body text-sm font-semibold text-[#C41E3A] hover:text-[#a3182f] transition-colors"
                  >
                    Ajouter au panier &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LIVRAISON ─── */}
      <section
        id="livraison"
        className="py-20 sm:py-28"
        style={{ backgroundColor: "#F4E8D1" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="font-body text-sm font-semibold text-[#C41E3A] uppercase tracking-wider">
              À votre service
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2 text-[#1A1A1A]">
              Livraison &amp; Retrait
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Livraison rapide */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-8 h-8 text-[#C41E3A]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-2">
                Livraison rapide
              </h3>
              <p className="font-body text-gray-500 text-sm leading-relaxed">
                Recevez votre pizza en{" "}
                <span className="font-semibold text-[#C41E3A]">30 minutes</span>{" "}
                maximum, chaude et croustillante, directement chez vous.
              </p>
            </div>

            {/* Click & Collect */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-8 h-8 text-[#2D7D46]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-2">
                Click &amp; Collect
              </h3>
              <p className="font-body text-gray-500 text-sm leading-relaxed">
                Commandez en ligne et récupérez votre commande en{" "}
                <span className="font-semibold text-[#2D7D46]">15 minutes</span>.
                Pas d&apos;attente, c&apos;est prêt à votre arrivée.
              </p>
            </div>

            {/* Sur place */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-8 h-8 text-yellow-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-2">
                Sur place
              </h3>
              <p className="font-body text-gray-500 text-sm leading-relaxed">
                Profitez d&apos;une{" "}
                <span className="font-semibold text-yellow-600">
                  ambiance conviviale
                </span>{" "}
                dans notre restaurant, avec vue sur notre four à bois.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── COMMANDER ─── */}
      <section id="commander" className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-body text-sm font-semibold text-[#C41E3A] uppercase tracking-wider">
            Passez commande
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2 mb-4 text-[#1A1A1A]">
            Envie d&apos;une pizza ?
          </h2>
          <p className="font-body text-gray-500 mb-10 max-w-lg mx-auto">
            Commandez directement par téléphone ou via nos partenaires de
            livraison. Simple, rapide, délicieux.
          </p>

          {/* Phone CTA */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10 mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <svg
                className="w-7 h-7 text-[#C41E3A]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="font-heading text-xl font-bold text-[#1A1A1A]">
                Commandez par téléphone
              </span>
            </div>
            <a
              href="tel:0491234567"
              className="font-heading text-3xl sm:text-4xl font-extrabold text-[#C41E3A] hover:text-[#a3182f] transition-colors"
            >
              04 91 23 45 67
            </a>
          </div>

          {/* Partners */}
          <p className="font-body text-gray-400 text-sm uppercase tracking-wider mb-5">
            Ou via nos partenaires
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 font-body font-semibold text-white bg-[#06C167] hover:bg-[#05a357] px-7 py-3.5 rounded-full transition-colors text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 14.5h-9v-1h9v1zm0-3h-9v-1h9v1zm0-3h-9v-1h9v1z" />
              </svg>
              Uber Eats
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-body font-semibold text-white bg-[#00CCBC] hover:bg-[#00b3a5] px-7 py-3.5 rounded-full transition-colors text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3 13H9l1.5-4H9l4-6-1.5 4H14l-4 6h5z" />
              </svg>
              Deliveroo
            </a>
          </div>
        </div>
      </section>

      {/* ─── AVIS CLIENTS ─── */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="font-body text-sm font-semibold text-[#C41E3A] uppercase tracking-wider">
              Ils nous adorent
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2 text-[#1A1A1A]">
              Avis clients
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-[#FAFAFA] rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <StarRating count={review.stars} />
                <p className="font-body text-gray-600 text-sm leading-relaxed mt-4 mb-5">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C41E3A] flex items-center justify-center text-white font-heading font-bold text-sm">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-body font-semibold text-sm text-[#1A1A1A]">
                    {review.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer
        id="footer"
        className="py-16"
        style={{ backgroundColor: "#1A1A1A" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <svg
                  className="w-7 h-7 text-[#C41E3A]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm2.5-4c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-5-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm7-3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                </svg>
                <span className="font-heading text-xl font-bold text-white">
                  Pizzeria Roma
                </span>
              </div>
              <p className="font-body text-gray-400 text-sm italic">
                Notre four à bois chauffe depuis 2018
              </p>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-bold text-white mb-4">
                Contact
              </h4>
              <ul className="space-y-2 font-body text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <svg
                    className="w-4 h-4 mt-0.5 text-gray-500 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  88 Cours Julien, 13006 Marseille
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-500 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  04 91 23 45 67
                </li>
              </ul>
            </div>

            {/* Hours + Social */}
            <div>
              <h4 className="font-heading font-bold text-white mb-4">
                Horaires
              </h4>
              <ul className="space-y-1 font-body text-sm text-gray-400 mb-6">
                <li>Lun - Dim : 11h30 - 14h00</li>
                <li>Lun - Dim : 18h00 - 23h00</li>
              </ul>
              <div className="flex gap-3">
                {/* Instagram */}
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C41E3A] flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                {/* Facebook */}
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C41E3A] flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="font-body text-xs text-gray-500">
              &copy; 2024 Pizzeria Roma — Tous droits réservés
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
