import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de confidentialité — RestoBoost",
  description: "Politique de confidentialité et traitement des données personnelles de RestoBoost.",
};

export default function Confidentialite() {
  return (
    <div className="min-h-screen bg-deck-hero">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-deck-gray-500 hover:text-primary transition-colors mb-10">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Retour à l&apos;accueil
        </Link>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-2">Politique de confidentialité</h1>
        <p className="text-sm text-deck-gray-500 mb-10">Dernière mise à jour : mars 2026</p>

        <div className="prose prose-sm max-w-none space-y-8 text-deck-gray-700">

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">1. Responsable du traitement</h2>
            <p>
              Le responsable du traitement de vos données personnelles est <strong>RestoBoost SAS</strong>,
              dont le siège est situé au 1 rue de la Paix, 75001 Paris.
              Contact DPO : <a href="mailto:privacy@restoboost.fr" className="text-primary hover:underline">privacy@restoboost.fr</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">2. Données collectées</h2>
            <p>Lors de l&apos;utilisation de notre site, nous collectons les données suivantes :</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li><strong>Données de contact :</strong> nom du restaurant, numéro de téléphone (via notre formulaire de contact)</li>
              <li><strong>Données de navigation :</strong> pages visitées, durée de visite, type d&apos;appareil (données anonymisées via Plausible Analytics)</li>
              <li><strong>Cookies essentiels :</strong> préférences de consentement</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">3. Finalités du traitement</h2>
            <p>Vos données sont utilisées pour :</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>Vous recontacter suite à votre demande de devis</li>
              <li>Améliorer notre service et notre site web</li>
              <li>Mesurer l&apos;audience de notre site (de manière anonyme)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">4. Base légale</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Formulaire de contact :</strong> Exécution d&apos;un contrat / consentement</li>
              <li><strong>Analytics :</strong> Intérêt légitime (données 100% anonymes, sans cookie de suivi)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">5. Durée de conservation</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Données de contact :</strong> 3 ans à compter du dernier contact</li>
              <li><strong>Données analytiques :</strong> 12 mois (données agrégées et anonymes)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">6. Partage des données</h2>
            <p>
              Vos données ne sont <strong>jamais vendues</strong> à des tiers.
              Elles peuvent être partagées uniquement avec nos prestataires techniques (hébergeur Vercel)
              dans le strict cadre de la fourniture du service, et sous accord de confidentialité.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">7. Vos droits (RGPD)</h2>
            <p>Conformément au RGPD, vous disposez des droits suivants :</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li><strong>Droit d&apos;accès</strong> : obtenir une copie de vos données</li>
              <li><strong>Droit de rectification</strong> : corriger des données inexactes</li>
              <li><strong>Droit à l&apos;effacement</strong> : supprimer vos données (&laquo; droit à l&apos;oubli &raquo;)</li>
              <li><strong>Droit d&apos;opposition</strong> : vous opposer au traitement</li>
              <li><strong>Droit à la portabilité</strong> : recevoir vos données dans un format lisible</li>
            </ul>
            <p className="mt-3">
              Pour exercer ces droits : <a href="mailto:privacy@restoboost.fr" className="text-primary hover:underline">privacy@restoboost.fr</a><br />
              En cas de réclamation non résolue, vous pouvez saisir la{" "}
              <a href="https://www.cnil.fr" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">CNIL</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">8. Cookies</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-deck-gray-200 rounded-xl overflow-hidden">
                <thead className="bg-cream-dark">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Cookie</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Type</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Durée</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Finalité</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-deck-gray-200">
                  <tr>
                    <td className="py-3 px-4 text-deck-gray-700">cookie-consent</td>
                    <td className="py-3 px-4 text-deck-gray-700">Essentiel</td>
                    <td className="py-3 px-4 text-deck-gray-700">1 an</td>
                    <td className="py-3 px-4 text-deck-gray-700">Mémoriser vos choix de cookies</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-deck-gray-700">_plausible</td>
                    <td className="py-3 px-4 text-deck-gray-700">Analytics</td>
                    <td className="py-3 px-4 text-deck-gray-700">Session</td>
                    <td className="py-3 px-4 text-deck-gray-700">Mesure d&apos;audience anonyme (sans identifiant personnel)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

        </div>

        <div className="mt-12 pt-8 border-t border-deck-gray-200 flex flex-wrap gap-4 text-sm">
          <Link href="/mentions-legales" className="text-primary hover:underline">Mentions légales</Link>
          <Link href="/cgv" className="text-primary hover:underline">CGV</Link>
          <Link href="/" className="text-deck-gray-500 hover:text-primary transition-colors">← Accueil</Link>
        </div>
      </div>
    </div>
  );
}
