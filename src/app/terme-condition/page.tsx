"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@radix-ui/react-separator";
import { Badge } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("introduction");

  const sections = useMemo(
    () => [
      { id: "introduction", title: "1. Introduction" },
      { id: "definitions", title: "2. Définitions" },
      { id: "acceptance", title: "3. Acceptation des Conditions" },
      { id: "services", title: "4. Description des Services" },
      { id: "reservations", title: "5. Réservations" },
      { id: "paiements", title: "6. Paiements" },
      { id: "annulations", title: "7. Annulations et Remboursements" },
      { id: "utilisateur", title: "8. Obligations de l'Utilisateur" },
      { id: "responsabilites", title: "9. Responsabilités et Limitations" },
      { id: "donnees", title: "10. Protection des Données Personnelles" },
      { id: "propriete", title: "11. Propriété Intellectuelle" },
      { id: "modification", title: "12. Modification des Conditions" },
      { id: "droit", title: "13. Droit Applicable et Juridiction" },
      { id: "contact", title: "14. Contact" },
    ],
    []
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset pour tenir compte du header

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id);
        if (element) {
          const offsetTop = element.offsetTop;
          if (scrollPosition >= offsetTop) {
            setActiveSection(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Call once to set initial active section

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sections]);

  return (
    <div id="terme-condition" className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="mb-4 flex flex-row items-center justify-center gap-4">
            <Link href="/">
              <Image
                src="/assets/logo/logo_subito.png"
                alt="Logo"
                className="w-12 h-12 object-contain"
                width={100}
                height={100}
              />
            </Link>
            <h1 className="mb-2 text-2xl">
              Conditions Générales d&apos;Utilisation
            </h1>
          </div>
          <Badge fontVariant="secondary" className="mb-2">
            Version 1.0 - Mise à jour : 19 août 2025
          </Badge>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Les présentes Conditions Générales d&apos;Utilisation régissent
            l&apos;utilisation de la plateforme de réservation My Subito pour
            les services de transport.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Table des matières */}
          <Card className="lg:col-span-1 h-fit sticky top-6">
            <CardContent className="p-6">
              <h3 className="mb-4">Table des matières</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`block w-full text-left text-sm transition-colors py-1 px-2 rounded ${
                      activeSection === section.id
                        ? "text-pink-700 bg-pink-50 border-l-2 border-pink-700"
                        : "text-muted-foreground hover:text-pink-700"
                    }`}
                  >
                    {section.title}
                  </button>
                ))}
              </nav>
            </CardContent>
          </Card>

          {/* Contenu principal */}
          <div className="lg:col-span-3 space-y-8">
            {/* Introduction */}
            <Card>
              <CardContent className="p-8" id="introduction">
                <h2 className="mb-4">1. Introduction</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Bienvenue sur la plateforme de réservation My Subito. Les
                    présentes Conditions Générales d&apos;Utilisation (ci-après
                    &quot;CGU&quot;) régissent votre accès et votre utilisation
                    de nos services de transport et de réservation.
                  </p>
                  <p>
                    My Subito est une société Sénégalaise spécialisée dans les
                    services de transport de personnes, proposant une plateforme
                    permettant aux utilisateurs de réserver facilement nos
                    services de navette aéroport, transferts inter-villes et
                    location de véhicules avec chauffeur.
                  </p>
                  <p>
                    En accédant à notre site web et en utilisant nos services,
                    vous acceptez d&apos;être lié par ces conditions. Si vous
                    n&apos;acceptez pas ces conditions, veuillez ne pas utiliser
                    notre plateforme.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Définitions */}
            <Card>
              <CardContent className="p-8" id="definitions">
                <h2 className="mb-4">2. Définitions</h2>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <p>
                      <strong>&quot;Plateforme&quot;</strong> : désigne le site
                      web et l&apos;application mobile My Subito.
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>
                        &quot;Utilisateur&quot; ou &quot;Client&quot;
                      </strong>{" "}
                      : toute personne physique ou morale utilisant la
                      Plateforme pour réserver nos services.
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>&quot;My Subito&quot;</strong> : la société
                      prestataire de services de transport.
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>&quot;Réservation&quot;</strong> : commande
                      confirmée d&apos;un service de transport via la
                      Plateforme.
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>&quot;Services&quot;</strong> : les prestations de
                      transport proposées par My Subito (navette aéroport,
                      transferts inter-villes, réservation de véhicules).
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>&quot;Chauffeur&quot;</strong> : conducteur
                      professionnel employé ou mandaté par My Subito.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Acceptation des conditions */}
            <Card>
              <CardContent className="p-8" id="acceptance">
                <h2 className="mb-4">3. Acceptation des Conditions</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    L&apos;utilisation de notre Plateforme implique
                    l&apos;acceptation pleine et entière des présentes CGU. Ces
                    conditions s&apos;appliquent à tous les visiteurs,
                    utilisateurs et autres personnes qui accèdent ou utilisent
                    nos services.
                  </p>
                  <p>
                    Vous devez avoir au moins 18 ans pour utiliser nos services.
                    En utilisant la Plateforme, vous déclarez et garantissez que
                    vous avez au moins 18 ans et que vous avez la capacité
                    juridique de contracter.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Description des services */}
            <Card>
              <CardContent className="p-8" id="services">
                <h2 className="mb-4">4. Description des Services</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    My Subito propose trois types de services de transport via
                    sa plateforme de réservation :
                  </p>
                  <div className="space-y-4">
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <div className="flex gap-2">
                        <Image
                          src="/assets/icons/airplane.png"
                          alt="airplane"
                          width={18}
                          height={18}
                        />
                        <h4 className="mb-2">Navette Aéroport</h4>
                      </div>
                      <p>
                        Service de transport collectif ou privé entre votre
                        domicile/hôtel et les aéroports. Horaires flexibles et
                        véhicules adaptés aux bagages.
                      </p>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <div className="flex gap-2">
                        <Image
                          src="/assets/icons/car.png"
                          alt="car"
                          width={18}
                          height={18}
                        />
                        <h4 className="mb-2">Transfert Inter-ville</h4>
                      </div>
                      <p>
                        Transport de personnes entre différentes villes avec
                        chauffeur professionnel. Trajets longue distance dans le
                        confort et la sécurité.
                      </p>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-lg">
                      <h4 className="mb-2">🚙 Réservation de Véhicule</h4>
                      <p>
                        Mise à disposition de véhicules avec chauffeur pour vos
                        déplacements professionnels ou personnels selon vos
                        besoins.
                      </p>
                    </div>
                  </div>
                  <p>
                    Tous nos services sont assurés par des chauffeurs
                    professionnels qualifiés et nos véhicules respectent les
                    normes de sécurité en vigueur.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Réservations */}
            <Card>
              <CardContent className="p-8" id="reservations">
                <h2 className="mb-4">5. Réservations</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    <strong>5.1 Processus de réservation :</strong> Les
                    réservations s&apos;effectuent en ligne via notre
                    Plateforme. L&apos;Utilisateur sélectionne le service
                    souhaité, indique les lieux de prise en charge et de
                    destination, choisit la date et l&apos;heure, puis procède
                    au paiement.
                  </p>
                  <p>
                    <strong>5.2 Confirmation :</strong> Une confirmation de
                    réservation sera envoyée par SMS et email à
                    l&apos;Utilisateur dans les plus brefs délais. Cette
                    confirmation contient tous les détails du trajet et les
                    coordonnées du chauffeur.
                  </p>
                  <p>
                    <strong>5.3 Délais de réservation :</strong> Les
                    réservations doivent être effectuées au minimum 2 heures
                    avant l&apos;heure de prise en charge souhaitée pour les
                    services standard, et 24 heures pour les trajets longue
                    distance.
                  </p>
                  <p>
                    <strong>5.4 Informations requises :</strong>{" "}
                    L&apos;Utilisateur doit fournir des informations exactes
                    concernant les lieux de prise en charge et de destination,
                    ses coordonnées, et le nombre de passagers.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Paiements */}
            <Card>
              <CardContent className="p-8" id="paiements">
                <h2 className="mb-4">6. Paiements</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    <strong>6.1 Prix :</strong> Les prix affichés incluent la
                    TVA au taux en vigueur. Les tarifs peuvent varier selon la
                    distance, l&apos;heure de la journée, et la demande.
                  </p>
                  <p>
                    <strong>6.2 Modes de paiement :</strong> Nous acceptons les
                    paiements par carte bancaire (Visa, Mastercard), PayPal, et
                    virement bancaire pour les comptes professionnels.
                  </p>
                  <p>
                    <strong>6.3 Facturation :</strong> Le paiement est débité au
                    moment de la confirmation de réservation. Une facture est
                    envoyée par email dans les 24 heures suivant la prestation.
                  </p>
                  <p>
                    <strong>6.4 Suppléments :</strong> Des suppléments peuvent
                    s&apos;appliquer pour les bagages volumineux, les animaux de
                    compagnie, ou les arrêts multiples non prévus initialement.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Annulations */}
            <Card>
              <CardContent className="p-8" id="annulations">
                <h2 className="mb-4">7. Annulations et Remboursements</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    <strong>7.1 Annulation gratuite :</strong>{" "}
                    L&apos;Utilisateur peut annuler sa réservation gratuitement
                    jusqu&apos;à 24 heures avant l&apos;heure de prise en charge
                    prévue.
                  </p>
                  <p>
                    <strong>7.2 Annulation tardive :</strong> Les annulations
                    effectuées moins de 24 heures avant le départ entraînent une
                    retenue de 50% du montant total. Les annulations moins de 2
                    heures avant ne donnent droit à aucun remboursement.
                  </p>
                  <p>
                    <strong>7.3 Remboursements :</strong> Les remboursements
                    sont effectués sur le même moyen de paiement utilisé lors de
                    la réservation sous 5 à 10 jours ouvrables.
                  </p>
                  <p>
                    <strong>7.4 Annulation par My Subito :</strong> En cas
                    d&apos;annulation de notre fait (conditions météorologiques,
                    panne véhicule), un remboursement intégral ou un report
                    gratuit vous sera proposé.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Obligations de l'utilisateur */}
            <Card>
              <CardContent className="p-8" id="utilisateur">
                <h2 className="mb-4">8. Obligations de l&apos;Utilisateur</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>L&apos;Utilisateur s&apos;engage à :</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>
                      Se présenter à l&apos;heure et au lieu de rendez-vous
                      convenu
                    </li>
                    <li>
                      Respecter les véhicules et avoir un comportement courtois
                      envers les chauffeurs
                    </li>
                    <li>
                      Informer de tout bagage volumineux ou demande spéciale
                      lors de la réservation
                    </li>
                    <li>Respecter la capacité maximale du véhicule réservé</li>
                    <li>
                      Ne pas consommer d&apos;alcool ou de substances illicites
                      dans les véhicules
                    </li>
                    <li>Ne pas fumer dans les véhicules</li>
                    <li>
                      Signaler tout retard ou modification dans les plus brefs
                      délais
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Responsabilités */}
            <Card>
              <CardContent className="p-8" id="responsabilites">
                <h2 className="mb-4">9. Responsabilités et Limitations</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    <strong>9.1 Assurance :</strong> Tous nos véhicules sont
                    couverts par une assurance responsabilité civile
                    professionnelle et nos chauffeurs possèdent les licences
                    requises.
                  </p>
                  <p>
                    <strong>9.2 Retards :</strong> My Subito s&apos;efforce de
                    respecter les horaires mais ne peut être tenu responsable
                    des retards dus à la circulation, aux conditions
                    météorologiques, ou à des circonstances exceptionnelles.
                  </p>
                  <p>
                    <strong>9.3 Objets perdus :</strong> My Subito n&apos;est
                    pas responsable des objets oubliés dans les véhicules. Nous
                    nous efforçons de retrouver et restituer les objets mais
                    sans garantie.
                  </p>
                  <p>
                    <strong>9.4 Limitation de responsabilité :</strong> Notre
                    responsabilité est limitée au montant de la prestation
                    facturée, sauf en cas de faute lourde ou intentionnelle de
                    notre part.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Protection des données */}
            <Card>
              <CardContent className="p-8" id="donnees">
                <h2 className="mb-4">
                  10. Protection des Données Personnelles
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    <strong>10.1 Collecte :</strong> Nous collectons uniquement
                    les données nécessaires à la réalisation de nos services :
                    nom, prénom, téléphone, email, adresses de prise en charge
                    et destination.
                  </p>
                  <p>
                    <strong>10.2 Utilisation :</strong> Vos données sont
                    utilisées pour traiter vos réservations, vous contacter en
                    cas de besoin, et améliorer nos services.
                  </p>
                  <p>
                    <strong>10.3 Partage :</strong> Vos données peuvent être
                    partagées avec nos chauffeurs uniquement dans le cadre de la
                    prestation de service.
                  </p>
                  <p>
                    <strong>10.4 Droits RGPD :</strong> Vous disposez des droits
                    d&apos;accès, de rectification, d&apos;effacement, de
                    portabilité et d&apos;opposition sur vos données
                    personnelles. Contactez-nous pour exercer ces droits.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Propriété intellectuelle */}
            <Card>
              <CardContent className="p-8" id="propriete">
                <h2 className="mb-4">11. Propriété Intellectuelle</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Tous les éléments de la Plateforme My Subito (logo, design,
                    textes, images, algorithmes) sont protégés par les droits de
                    propriété intellectuelle. Toute reproduction ou utilisation
                    non autorisée est strictement interdite.
                  </p>
                  <p>
                    La marque &quot;My Subito&quot; et tous les éléments
                    associés sont la propriété exclusive de notre société.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Modification des conditions */}
            <Card>
              <CardContent className="p-8" id="modification">
                <h2 className="mb-4">12. Modification des Conditions</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    My Subito se réserve le droit de modifier les présentes CGU
                    à tout moment. Les modifications prendront effet dès leur
                    publication sur la Plateforme.
                  </p>
                  <p>
                    Les utilisateurs seront informés des modifications
                    importantes par email. Il est recommandé de consulter
                    régulièrement cette page pour prendre connaissance des
                    éventuelles mises à jour.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Droit applicable */}
            <Card>
              <CardContent className="p-8" id="droit">
                <h2 className="mb-4">13. Droit Applicable et Juridiction</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Les présentes CGU sont régies par le droit français. Tout
                    litige relatif à l&apos;interprétation ou à l&apos;exécution
                    des présentes sera soumis aux tribunaux français compétents.
                  </p>
                  <p>
                    Conformément aux dispositions du Code de la consommation, le
                    consommateur dispose d&apos;un délai de trois ans pour agir
                    en cas de litige.
                  </p>
                  <p>
                    En cas de litige, une solution amiable sera recherchée avant
                    tout recours contentieux.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card>
              <CardContent className="p-8" id="contact">
                <h2 className="mb-4">14. Contact</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Pour toute question concernant ces Conditions Générales
                    d&apos;Utilisation ou nos services, vous pouvez nous
                    contacter :
                  </p>
                  <div className="bg-gradient-to-r from-[rgba(243,192,204,0.5)] to-[rgba(246,119,115,0.5)] p-4 rounded-lg">
                    <p>
                      <strong>My Subito</strong>
                    </p>
                    <p>Service Client</p>
                    <p>Email : contact@mysubito.net</p>
                    <p>Téléphone : +221 78 136 36 35</p>
                    <p>Horaires : 24h/7j</p>
                    <p>Adresse : Scat Urbam, Immeuble prestige deco</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Pied de page */}
        <div className="text-center text-sm text-muted-foreground">
          <p>© 2025 My Subito. Tous droits réservés.</p>
          <p className="mt-2">Dernière mise à jour : 25 août 2025</p>
        </div>
      </div>
    </div>
  );
}
