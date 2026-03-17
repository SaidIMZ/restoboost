import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente — RestoBoost",
  description: "Conditions générales de vente des services RestoBoost.",
};

export default function CGV() {
  return (
    <div className="min-h-screen bg-deck-hero">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-deck-gray-500 hover:text-primary transition-colors mb-10">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Retour à l&apos;accueil
        </Link>

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-2">Conditions Générales de Vente</h1>
        <p className="text-sm text-deck-gray-500 mb-10">Dernière mise à jour : mars 2026</p>

        <div className="prose prose-sm max-w-none space-y-8 text-deck-gray-700">

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">1. Objet</h2>
            <p>
              Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre
              <strong> RestoBoost SAS</strong> (ci-après &laquo; le Prestataire &raquo;) et tout professionnel
              (ci-après &laquo; le Client &raquo;) souhaitant bénéficier de ses services de création et maintenance de sites web.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">2. Services proposés</h2>
            <p>RestoBoost propose deux types de services :</p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>
                <strong>Création de site web</strong> : conception et livraison d&apos;un site web professionnel
                pour restaurant, en paiement unique. Formules Vitrine, Confort et VIP selon le bon de commande.
              </li>
              <li>
                <strong>Maintenance mensuelle</strong> : service optionnel d&apos;hébergement, mises à jour et
                support technique, sans engagement de durée minimale.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">3. Tarifs</h2>
            <p>
              Les prix sont indiqués en euros TTC sur le site restoboost.fr.
              RestoBoost se réserve le droit de modifier ses tarifs à tout moment ;
              les commandes en cours sont facturées au tarif en vigueur au moment de la commande.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">4. Commande et paiement</h2>
            <p>
              La commande est validée à réception du paiement intégral (création) ou du premier prélèvement (maintenance).
              Le paiement s&apos;effectue par carte bancaire ou virement bancaire.
              Toute commande vaut acceptation des présentes CGV.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">5. Délai de livraison</h2>
            <p>
              Le site web est livré dans un délai de <strong>48 heures</strong> à compter de la validation
              de la commande et de la réception des éléments nécessaires (logo, photos, textes) fournis par le Client.
              Ce délai est indicatif et peut être prolongé en cas de retard de fourniture des éléments.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">6. Droit de rétractation</h2>
            <p>
              Conformément à l&apos;article L221-28 du Code de la consommation, le droit de rétractation
              ne s&apos;applique pas aux contrats de prestations de services entièrement exécutés.
            </p>
            <p className="mt-3">
              Cependant, RestoBoost offre une <strong>garantie satisfait ou remboursé de 30 jours</strong>
              à compter de la livraison. Si le Client n&apos;est pas satisfait, il peut demander un remboursement
              intégral sans justification, à condition que le site n&apos;ait pas été mis en ligne.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">7. Propriété intellectuelle</h2>
            <p>
              À compter du paiement intégral, le Client dispose d&apos;une licence d&apos;utilisation
              complète sur le site livré. Les codes sources restent la propriété de RestoBoost.
              Les contenus fournis par le Client (photos, textes, logo) restent sa propriété exclusive.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">8. Résiliation du service de maintenance</h2>
            <p>
              Le service de maintenance est sans engagement. Le Client peut résilier à tout moment
              avec un préavis de 30 jours par email à <a href="mailto:contact.restoboost@gmail.com" className="text-primary hover:underline">contact.restoboost@gmail.com</a>.
              Aucun remboursement de la période en cours n&apos;est effectué.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">9. Responsabilité</h2>
            <p>
              RestoBoost s&apos;engage à livrer un site conforme à la formule choisie.
              La responsabilité de RestoBoost est limitée au montant payé par le Client.
              RestoBoost ne saurait être tenu responsable des dommages indirects (perte de chiffre d&apos;affaires, etc.).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-heading font-bold text-dark mb-3">10. Litiges</h2>
            <p>
              En cas de litige, une solution amiable sera recherchée en priorité.
              À défaut, les tribunaux du ressort de Paris sont seuls compétents.
              Le droit applicable est le droit français.
            </p>
            <p className="mt-3">
              Médiation : en cas de litige non résolu, le Client peut recourir au médiateur de la consommation
              compétent conformément à l&apos;article L612-1 du Code de la consommation.
            </p>
          </section>

        </div>

        <div className="mt-12 pt-8 border-t border-deck-gray-200 flex flex-wrap gap-4 text-sm">
          <Link href="/mentions-legales" className="text-primary hover:underline">Mentions légales</Link>
          <Link href="/confidentialite" className="text-primary hover:underline">Politique de confidentialité</Link>
          <Link href="/" className="text-deck-gray-500 hover:text-primary transition-colors">← Accueil</Link>
        </div>
      </div>
    </div>
  );
}
