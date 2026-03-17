import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales — RestoBoost",
  description: "Mentions légales de RestoBoost, service de création de sites web pour restaurants.",
};

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-deck-hero">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-deck-gray-500 hover:text-primary transition-colors mb-10">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Retour à l&apos;accueil
        </Link>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-2">Mentions légales</h1>
        <p className="text-sm text-deck-gray-500 mb-10">Dernière mise à jour : mars 2026</p>

        <div className="prose prose-sm max-w-none space-y-8 text-deck-gray-700">

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">1. Éditeur du site</h2>
            <p>Le site <strong>restoboost.fr</strong> est édité par :</p>
            <ul className="list-none space-y-1 mt-3 pl-0">
              <li><strong>Raison sociale :</strong> RestoBoost SAS</li>
              <li><strong>Forme juridique :</strong> Société par Actions Simplifiée</li>
              <li><strong>Capital social :</strong> 1 000 €</li>
              <li><strong>SIRET :</strong> 000 000 000 00000</li>
              <li><strong>RCS :</strong> Paris</li>
              <li><strong>Siège social :</strong> 1 rue de la Paix, 75001 Paris</li>
              <li><strong>Email :</strong> contact.restoboost@gmail.com</li>
              <li><strong>Téléphone :</strong> 07 67 85 71 05</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">2. Directeur de la publication</h2>
            <p>Le directeur de la publication est le représentant légal de RestoBoost SAS.</p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">3. Hébergement</h2>
            <p>Le site est hébergé par :</p>
            <ul className="list-none space-y-1 mt-3 pl-0">
              <li><strong>Société :</strong> Vercel Inc.</li>
              <li><strong>Adresse :</strong> 340 Pine Street, Suite 701, San Francisco, CA 94104, États-Unis</li>
              <li><strong>Site :</strong> <a href="https://vercel.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">vercel.com</a></li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">4. Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus présents sur le site restoboost.fr (textes, images, logos, graphismes, etc.)
              sont la propriété exclusive de RestoBoost SAS ou de ses partenaires et sont protégés par les lois
              françaises et internationales relatives à la propriété intellectuelle.
            </p>
            <p className="mt-3">
              Toute reproduction, représentation, modification, publication ou transmission, totale ou partielle,
              du site ou de son contenu, par quelque moyen que ce soit, est interdite sans autorisation préalable écrite de RestoBoost SAS.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">5. Données personnelles</h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés,
              vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement et d&apos;opposition
              concernant vos données personnelles.
            </p>
            <p className="mt-3">
              Pour exercer ces droits, contactez-nous à : <a href="mailto:privacy@restoboost.fr" className="text-primary hover:underline">privacy@restoboost.fr</a>
            </p>
            <p className="mt-3">
              Pour plus d&apos;informations, consultez notre{" "}
              <Link href="/confidentialite" className="text-primary hover:underline">politique de confidentialité</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">6. Cookies</h2>
            <p>
              Le site utilise des cookies à des fins analytiques (mesure d&apos;audience anonyme).
              Vous pouvez gérer vos préférences de cookies à tout moment depuis la bannière de consentement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">7. Limitation de responsabilité</h2>
            <p>
              RestoBoost SAS s&apos;efforce d&apos;assurer l&apos;exactitude et la mise à jour des informations
              présentes sur le site. Toutefois, RestoBoost SAS ne peut garantir l&apos;exactitude, la précision
              ou l&apos;exhaustivité des informations mises à la disposition sur ce site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">8. Droit applicable</h2>
            <p>
              Les présentes mentions légales sont régies par le droit français.
              En cas de litige, les tribunaux français sont seuls compétents.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-deck-gray-200 flex flex-wrap gap-4 text-sm">
          <Link href="/confidentialite" className="text-primary hover:underline">Politique de confidentialité</Link>
          <Link href="/cgv" className="text-primary hover:underline">Conditions générales de vente</Link>
          <Link href="/" className="text-deck-gray-500 hover:text-primary transition-colors">← Accueil</Link>
        </div>
      </div>
    </div>
  );
}
